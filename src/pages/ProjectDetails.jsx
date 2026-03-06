import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { projectsAPI, messagesAPI } from '../utils/api';
import './ProjectDetails.css';

function ProjectDetails({ user }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');
    const [newMessage, setNewMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const [showAddMilestone, setShowAddMilestone] = useState(false);
    const [newMilestone, setNewMilestone] = useState({ title: '', description: '', dueDate: '' });

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchProject();
        fetchMessages();
    }, [id, user, navigate]);

    const fetchProject = async () => {
        try {
            const response = await projectsAPI.getById(id);
            setProject(response.data || response);
            setLoading(false);
        } catch (err) {
            console.error('Failed to fetch project:', err);
            setError('Failed to load project details');
            setLoading(false);
        }
    };

    const fetchMessages = async () => {
        try {
            const response = await messagesAPI.getByProject(id);
            setMessages(response.data || response);
        } catch (err) {
            console.error('Failed to fetch messages:', err);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        try {
            await messagesAPI.send({
                projectId: id,
                content: newMessage,
                sender: user._id || user.id
            });
            setNewMessage('');
            fetchMessages();
        } catch (err) {
            console.error('Failed to send message:', err);
            alert('Failed to send message');
        }
    };

    const handleAddMilestone = async (e) => {
        e.preventDefault();
        try {
            await projectsAPI.addMilestone(id, newMilestone);
            setShowAddMilestone(false);
            setNewMilestone({ title: '', description: '', dueDate: '' });
            fetchProject();
        } catch (err) {
            console.error('Failed to add milestone:', err);
            alert('Failed to add milestone');
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'badge-warning',
            in_progress: 'badge',
            completed: 'badge-success',
            on_hold: 'badge-danger'
        };
        const labels = {
            pending: 'Pending',
            in_progress: 'In Progress',
            completed: 'Completed',
            on_hold: 'On Hold'
        };
        return <span className={`badge ${badges[status]}`}>{labels[status]}</span>;
    };

    if (loading) {
        return (
            <div className="project-details-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    if (error || !project) {
        return (
            <div className="project-details-page">
                <div className="container">
                    <div className="error-message">
                        <h2>Error</h2>
                        <p>{error || 'Project not found'}</p>
                        <Link to="/dashboard">
                            <button className="btn btn-primary">Back to Dashboard</button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="project-details-page">
            <div className="container">
                {/* Header */}
                <div className="project-details-header">
                    <Link to="/dashboard" className="back-link">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Dashboard
                    </Link>
                    <div className="project-title-section">
                        <div>
                            <h1>{project.name}</h1>
                            <p className="project-description">{project.description}</p>
                        </div>
                        {getStatusBadge(project.status)}
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="project-stats-grid">
                    <div className="stat-card card">
                        <div className="stat-label">Progress</div>
                        <div className="stat-value">{project.progress}%</div>
                        <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                        </div>
                    </div>
                    <div className="stat-card card">
                        <div className="stat-label">Package</div>
                        <div className="stat-value">{project.package}</div>
                    </div>
                    <div className="stat-card card">
                        <div className="stat-label">Start Date</div>
                        <div className="stat-value">{new Date(project.startDate).toLocaleDateString()}</div>
                    </div>
                    <div className="stat-card card">
                        <div className="stat-label">Est. Completion</div>
                        <div className="stat-value">{new Date(project.estimatedCompletion).toLocaleDateString()}</div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="tabs">
                    <button
                        className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}
                    >
                        Overview
                    </button>
                    <button
                        className={`tab ${activeTab === 'milestones' ? 'active' : ''}`}
                        onClick={() => setActiveTab('milestones')}
                    >
                        Milestones
                    </button>
                    <button
                        className={`tab ${activeTab === 'files' ? 'active' : ''}`}
                        onClick={() => setActiveTab('files')}
                    >
                        Files
                    </button>
                    <button
                        className={`tab ${activeTab === 'messages' ? 'active' : ''}`}
                        onClick={() => setActiveTab('messages')}
                    >
                        Messages
                        {messages.filter(m => !m.isRead && m.sender !== user._id).length > 0 && (
                            <span className="badge-notification">{messages.filter(m => !m.isRead && m.sender !== user._id).length}</span>
                        )}
                    </button>
                </div>

                {/* Tab Content */}
                <div className="tab-content">
                    {activeTab === 'overview' && (
                        <div className="overview-content">
                            <div className="card">
                                <h3>Project Details</h3>
                                <div className="details-grid">
                                    <div className="detail-item">
                                        <span className="detail-label">Project Type:</span>
                                        <span className="detail-value">{project.projectType || 'Web Application'}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Technology Stack:</span>
                                        <span className="detail-value">{project.techStack || 'React, Node.js, MongoDB'}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Team Size:</span>
                                        <span className="detail-value">{project.teamSize || '3-5 developers'}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Current Phase:</span>
                                        <span className="detail-value">{project.currentPhase || 'Development'}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="card">
                                <h3>Requirements</h3>
                                <div className="requirements-list">
                                    {project.requirements?.length > 0 ? (
                                        project.requirements.map((req, index) => (
                                            <div key={index} className="requirement-item">
                                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                <span>{req}</span>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-muted">No requirements specified</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'milestones' && (
                        <div className="milestones-content">
                            <div className="section-header-inline">
                                <h3>Project Milestones</h3>
                                <button className="btn btn-primary btn-sm" onClick={() => setShowAddMilestone(true)}>
                                    Add Milestone
                                </button>
                            </div>

                            {showAddMilestone && (
                                <div className="card milestone-form">
                                    <h4>Add New Milestone</h4>
                                    <form onSubmit={handleAddMilestone}>
                                        <div className="form-group">
                                            <label>Title</label>
                                            <input
                                                type="text"
                                                value={newMilestone.title}
                                                onChange={(e) => setNewMilestone({ ...newMilestone, title: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Description</label>
                                            <textarea
                                                value={newMilestone.description}
                                                onChange={(e) => setNewMilestone({ ...newMilestone, description: e.target.value })}
                                                rows="3"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Due Date</label>
                                            <input
                                                type="date"
                                                value={newMilestone.dueDate}
                                                onChange={(e) => setNewMilestone({ ...newMilestone, dueDate: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-actions">
                                            <button type="submit" className="btn btn-primary">Add Milestone</button>
                                            <button type="button" className="btn btn-ghost" onClick={() => setShowAddMilestone(false)}>Cancel</button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            <div className="milestones-list">
                                {project.milestones?.length > 0 ? (
                                    project.milestones.map((milestone, index) => (
                                        <div key={index} className={`milestone-card card ${milestone.completed ? 'completed' : ''}`}>
                                            <div className="milestone-header">
                                                <div className="milestone-icon">
                                                    {milestone.completed ? (
                                                        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                    ) : (
                                                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                            <circle cx="12" cy="12" r="10" />
                                                        </svg>
                                                    )}
                                                </div>
                                                <div className="milestone-info">
                                                    <h4>{milestone.title}</h4>
                                                    <p>{milestone.description}</p>
                                                    {milestone.dueDate && (
                                                        <span className="milestone-date">Due: {new Date(milestone.dueDate).toLocaleDateString()}</span>
                                                    )}
                                                </div>
                                                {milestone.completed && <span className="badge badge-success">Completed</span>}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="empty-state">
                                        <p>No milestones yet. Add your first milestone to track progress!</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'files' && (
                        <div className="files-content">
                            <div className="card">
                                <h3>Project Files</h3>
                                <div className="files-list">
                                    {project.files?.length > 0 ? (
                                        project.files.map((file, index) => (
                                            <div key={index} className="file-item">
                                                <div className="file-icon">
                                                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                    </svg>
                                                </div>
                                                <div className="file-info">
                                                    <div className="file-name">{file.name}</div>
                                                    <div className="file-meta">
                                                        {file.size} • Uploaded {new Date(file.uploadDate).toLocaleDateString()}
                                                    </div>
                                                </div>
                                                <a href={file.url} download className="btn btn-ghost btn-sm">
                                                    Download
                                                </a>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="empty-state">
                                            <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                                                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                            <p>No files uploaded yet</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'messages' && (
                        <div className="messages-content">
                            <div className="card messages-card">
                                <div className="messages-list">
                                    {messages.length > 0 ? (
                                        messages.map((message, index) => (
                                            <div key={index} className={`message ${message.sender === user._id ? 'sent' : 'received'}`}>
                                                <div className="message-bubble">
                                                    <p>{message.content}</p>
                                                    <span className="message-time">{new Date(message.createdAt).toLocaleString()}</span>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="empty-state">
                                            <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                                                <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                            </svg>
                                            <p>No messages yet. Start a conversation with your team!</p>
                                        </div>
                                    )}
                                </div>
                                <form onSubmit={handleSendMessage} className="message-input-form">
                                    <input
                                        type="text"
                                        placeholder="Type your message..."
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                    />
                                    <button type="submit" className="btn btn-primary">
                                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                        </svg>
                                        Send
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProjectDetails;
