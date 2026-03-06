import express from 'express';
import User from '../models/User.js';
import Project from '../models/Project.js';
import Payment from '../models/Payment.js';
import Message from '../models/Message.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// All routes here require admin authentication
router.use(protect, admin);

// @route   GET /api/admin/dashboard
// @desc    Get admin dashboard stats
// @access  Private/Admin
router.get('/dashboard', async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'client' });
        const totalProjects = await Project.countDocuments();
        const activeProjects = await Project.countDocuments({ status: 'in_progress' });
        const completedProjects = await Project.countDocuments({ status: 'completed' });

        const payments = await Payment.find({ status: 'succeeded' });
        const totalRevenue = payments.reduce((sum, payment) => sum + payment.amount, 0);

        res.json({
            success: true,
            data: {
                totalUsers,
                totalProjects,
                activeProjects,
                completedProjects,
                totalRevenue,
                recentPayments: payments.slice(0, 5)
            }
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private/Admin
router.get('/users', async (req, res) => {
    try {
        const users = await User.find().select('-password').sort('-createdAt');

        res.json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   GET /api/admin/users/:id
// @desc    Get single user
// @access  Private/Admin
router.get('/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        // Get user's projects
        const projects = await Project.find({ client: user._id });

        res.json({
            success: true,
            data: {
                user,
                projects
            }
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   PUT /api/admin/users/:id
// @desc    Update user
// @access  Private/Admin
router.put('/users/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        }).select('-password');

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        res.json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   DELETE /api/admin/users/:id
// @desc    Delete user
// @access  Private/Admin
router.delete('/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        await user.deleteOne();

        res.json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   GET /api/admin/projects
// @desc    Get all projects
// @access  Private/Admin
router.get('/projects', async (req, res) => {
    try {
        const projects = await Project.find()
            .populate('client', 'name email')
            .sort('-createdAt');

        res.json({
            success: true,
            count: projects.length,
            data: projects
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   PUT /api/admin/projects/:id
// @desc    Update project (including status, progress)
// @access  Private/Admin
router.put('/projects/:id', async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        res.json({
            success: true,
            data: project
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   GET /api/admin/payments
// @desc    Get all payments
// @access  Private/Admin
router.get('/payments', async (req, res) => {
    try {
        const payments = await Payment.find()
            .populate('user', 'name email')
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

// @route   GET /api/admin/messages
// @desc    Get all messages
// @access  Private/Admin
router.get('/messages', async (req, res) => {
    try {
        const messages = await Message.find()
            .populate('sender', 'name email')
            .populate('recipient', 'name email')
            .populate('project', 'name')
            .sort('-createdAt');

        res.json({
            success: true,
            count: messages.length,
            data: messages
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

export default router;
