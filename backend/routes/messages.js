import express from 'express';
import Message from '../models/Message.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/messages
// @desc    Get all messages for logged in user
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const messages = await Message.find({
            $or: [
                { sender: req.user.id },
                { recipient: req.user.id }
            ]
        })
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

// @route   GET /api/messages/project/:projectId
// @desc    Get messages for a specific project
// @access  Private
router.get('/project/:projectId', protect, async (req, res) => {
    try {
        const messages = await Message.find({ project: req.params.projectId })
            .populate('sender', 'name email')
            .populate('recipient', 'name email')
            .sort('createdAt');

        res.json({
            success: true,
            count: messages.length,
            data: messages
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   GET /api/messages/:id
// @desc    Get single message
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        const message = await Message.findById(req.params.id)
            .populate('sender', 'name email')
            .populate('recipient', 'name email')
            .populate('project', 'name');

        if (!message) {
            return res.status(404).json({ success: false, message: 'Message not found' });
        }

        // Make sure user is sender or recipient
        if (message.sender._id.toString() !== req.user.id &&
            message.recipient._id.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        // Mark as read if user is recipient
        if (message.recipient._id.toString() === req.user.id && !message.isRead) {
            message.isRead = true;
            message.readAt = Date.now();
            await message.save();
        }

        res.json({
            success: true,
            data: message
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   POST /api/messages
// @desc    Create new message
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { project, recipient, subject, content } = req.body;

        const message = await Message.create({
            project,
            sender: req.user.id,
            recipient,
            subject,
            content
        });

        const populatedMessage = await Message.findById(message._id)
            .populate('sender', 'name email')
            .populate('recipient', 'name email')
            .populate('project', 'name');

        res.status(201).json({
            success: true,
            data: populatedMessage
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   PUT /api/messages/:id/read
// @desc    Mark message as read
// @access  Private
router.put('/:id/read', protect, async (req, res) => {
    try {
        const message = await Message.findById(req.params.id);

        if (!message) {
            return res.status(404).json({ success: false, message: 'Message not found' });
        }

        // Make sure user is recipient
        if (message.recipient.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        message.isRead = true;
        message.readAt = Date.now();
        await message.save();

        res.json({
            success: true,
            data: message
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   DELETE /api/messages/:id
// @desc    Delete message
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const message = await Message.findById(req.params.id);

        if (!message) {
            return res.status(404).json({ success: false, message: 'Message not found' });
        }

        // Make sure user is sender
        if (message.sender.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        await message.deleteOne();

        res.json({
            success: true,
            message: 'Message deleted successfully'
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

export default router;
