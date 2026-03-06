import express from 'express';
import Stripe from 'stripe';
import Payment from '../models/Payment.js';
import Project from '../models/Project.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// @route   POST /api/payments/create-checkout-session
// @desc    Create Stripe checkout session
// @access  Private
router.post('/create-checkout-session', protect, async (req, res) => {
    try {
        const { projectId, amount, packageName } = req.body;

        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        // Make sure user is project owner
        if (project.client.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: `${packageName} - ${project.name}`,
                            description: project.description
                        },
                        unit_amount: amount * 100 // Convert to cents
                    },
                    quantity: 1
                }
            ],
            mode: 'payment',
            success_url: `${process.env.FRONTEND_URL}/dashboard?payment=success`,
            cancel_url: `${process.env.FRONTEND_URL}/dashboard?payment=cancelled`,
            client_reference_id: projectId,
            customer_email: req.user.email,
            metadata: {
                projectId: projectId,
                userId: req.user.id
            }
        });

        // Create payment record
        await Payment.create({
            user: req.user.id,
            project: projectId,
            amount,
            stripeSessionId: session.id,
            status: 'pending'
        });

        res.json({
            success: true,
            data: {
                sessionId: session.id,
                url: session.url
            }
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   POST /api/payments/webhook
// @desc    Handle Stripe webhooks
// @access  Public (Stripe only)
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
    const sig = req.headers['stripe-signature'];

    let event;

    try {
        event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    if (event.type === 'checkout.session.completed') {
        const session = event.data.object;

        // Update payment status
        const payment = await Payment.findOne({ stripeSessionId: session.id });
        if (payment) {
            payment.status = 'succeeded';
            payment.stripePaymentId = session.payment_intent;
            await payment.save();

            // Update project as paid
            await Project.findByIdAndUpdate(session.metadata.projectId, { paid: true });
        }
    }

    res.json({ received: true });
});

// @route   GET /api/payments
// @desc    Get all payments for logged in user
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const payments = await Payment.find({ user: req.user.id })
            .populate('project', 'name package')
            .sort('-createdAt');

        res.json({
            success: true,
            count: payments.length,
            data: payments
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   GET /api/payments/:id
// @desc    Get single payment
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        const payment = await Payment.findById(req.params.id)
            .populate('project', 'name package')
            .populate('user', 'name email');

        if (!payment) {
            return res.status(404).json({ success: false, message: 'Payment not found' });
        }

        // Make sure user is payment owner or admin
        if (payment.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        res.json({
            success: true,
            data: payment
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

export default router;
