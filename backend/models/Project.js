import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a project name'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please provide a project description']
    },
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    package: {
        type: String,
        enum: ['Starter MVP', 'Professional MVP', 'Enterprise'],
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'in_progress', 'completed', 'on_hold', 'cancelled'],
        default: 'pending'
    },
    progress: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    },
    budget: {
        type: Number,
        required: true
    },
    paid: {
        type: Boolean,
        default: false
    },
    projectType: {
        type: String,
        enum: ['web', 'mobile', 'both', 'other'],
        required: true
    },
    technologies: [{
        type: String
    }],
    startDate: {
        type: Date,
        default: Date.now
    },
    estimatedCompletion: {
        type: Date
    },
    actualCompletion: {
        type: Date
    },
    files: [{
        name: String,
        url: String,
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }],
    milestones: [{
        title: String,
        description: String,
        completed: {
            type: Boolean,
            default: false
        },
        completedAt: Date
    }],
    notes: {
        type: String
    }
}, {
    timestamps: true
});

const Project = mongoose.model('Project', projectSchema);

export default Project;
