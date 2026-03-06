import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { projectsAPI } from '../utils/api';
import './Dashboard.css';

function Dashboard({ user }) {
    const navigate = useNavigate();
    const [projects, setProjects] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const [showCreateProject, setShowCreateProject] = React.useState(false);
    const [newProject, setNewProject] = React.useState({
        name: '',
        description: '',
        package: 'professional',
        projectType: 'web',
        requirements: ''
    });

    React.useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchProjects = async () => {
            try {
                const response = await projectsAPI.getAll();
                // Check if response is array or wrapped in data
                const projectList = Array.isArray(response) ? response : (response.data || []);
                setProjects(projectList);
            } catch (err) {
                console.error("Failed to fetch projects", err);
                setError("Could not load projects. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, [user, navigate]);

    const handleCreateProject = async (e) => {
        e.preventDefault();
        try {
            const projectData = {
                ...newProject,
                requirements: newProject.requirements.split('\n').filter(r => r.trim())
            };
            await projectsAPI.create(projectData);
            setShowCreateProject(false);
            setNewProject({ name: '', description: '', package: 'professional', projectType: 'web', requirements: '' });
            // Refresh projects list
            const response = await projectsAPI.getAll();
            const projectList = Array.isArray(response) ? response : (response.data || []);
            setProjects(projectList);
        } catch (err) {
            console.error('Failed to create project:', err);
            alert('Failed to create project. Please try again.');
        }
    };

    const handleQuickAction = (action) => {
        if (action === 'message') {
            navigate('/messages');
        } else if (action === 'billing') {
            navigate('/payments');
        } else if (action === 'support') {
            alert('Support chat will open here');
        }
    };

    if (!user) {
        return null;
    }

    if (loading) {
        return (
            <div className="dashboard-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div className="spinner" style={{ width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid #FFDE59', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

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

    return (
        <div className="dashboard-page">
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1>Welcome back, {user.name}!</h1>
                        <p>Manage your projects and track progress</p>
                    </div>
                    <button className="btn btn-primary" onClick={() => setShowCreateProject(true)}>
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M12 4v16m8-8H4" />
                        </svg>
                        New Project
                    </button>
                </div>

                <div className="dashboard-stats">
                    <div className="stat-card card">
                        <div className="stat-icon stat-icon-primary">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">{projects.length}</div>
                            <div className="stat-label">Total Projects</div>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon stat-icon-success">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">{projects.filter(p => p.status === 'in_progress').length}</div>
                            <div className="stat-label">In Progress</div>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon stat-icon-accent">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">{projects.filter(p => p.status === 'completed').length}</div>
                            <div className="stat-label">Completed</div>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon stat-icon-warning">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">12</div>
                            <div className="stat-label">Days to Launch</div>
                        </div>
                    </div>
                </div>

                {/* Create Project Modal */}
                {showCreateProject && (
                    <div className="modal-overlay" onClick={() => setShowCreateProject(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>Create New Project</h2>
                                <button className="modal-close" onClick={() => setShowCreateProject(false)}>
                                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            <form onSubmit={handleCreateProject} className="modal-body">
                                <div className="form-group">
                                    <label>Project Name</label>
                                    <input
                                        type="text"
                                        value={newProject.name}
                                        onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                                        placeholder="Enter project name"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea
                                        value={newProject.description}
                                        onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                                        placeholder="Describe your project"
                                        rows="3"
                                        required
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Package</label>
                                        <select
                                            value={newProject.package}
                                            onChange={(e) => setNewProject({ ...newProject, package: e.target.value })}
                                        >
                                            <option value="starter">Starter MVP ($2,999)</option>
                                            <option value="professional">Professional MVP ($4,999)</option>
                                            <option value="enterprise">Enterprise Solution ($9,999)</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Project Type</label>
                                        <select
                                            value={newProject.projectType}
                                            onChange={(e) => setNewProject({ ...newProject, projectType: e.target.value })}
                                        >
                                            <option value="web">Web Application</option>
                                            <option value="mobile">Mobile App</option>
                                            <option value="saas">SaaS Platform</option>
                                            <option value="ecommerce">E-commerce</option>
                                            <option value="marketplace">Marketplace</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Requirements (one per line)</label>
                                    <textarea
                                        value={newProject.requirements}
                                        onChange={(e) => setNewProject({ ...newProject, requirements: e.target.value })}
                                        placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                                        rows="5"
                                    />
                                </div>
                                <div className="modal-actions">
                                    <button type="submit" className="btn btn-primary">Create Project</button>
                                    <button type="button" className="btn btn-ghost" onClick={() => setShowCreateProject(false)}>Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className="dashboard-content">
                    <div className="projects-section">
                        <div className="section-header-inline">
                            <h2>Your Projects</h2>
                            <button className="btn btn-ghost">View All</button>
                        </div>

                        <div className="projects-grid">
                            {projects.length === 0 ? (
                                <div className="empty-state-card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px 20px', background: '#f9f9f9', borderRadius: '16px', border: '2px dashed #e0e0e0' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🚀</div>
                                    <h3 style={{ marginBottom: '8px' }}>No Projects Yet</h3>
                                    <p style={{ color: '#666', marginBottom: '24px' }}>Ready to turn your idea into reality? Start your first MVP today.</p>
                                    <button className="btn btn-primary" onClick={() => setShowCreateProject(true)}>Start New Project</button>
                                </div>
                            ) : (
                                projects.map(project => (
                                    <div key={project._id || project.id} className="project-card card">
                                        <div className="project-header">
                                            <h3>{project.name}</h3>
                                            {getStatusBadge(project.status)}
                                        </div>
                                        <div className="project-meta">
                                            <div className="meta-item">
                                                <span className="meta-label">Package:</span>
                                                <span className="meta-value">{project.package}</span>
                                            </div>
                                            <div className="meta-item">
                                                <span className="meta-label">Started:</span>
                                                <span className="meta-value">{new Date(project.startDate || project.createdAt).toLocaleDateString()}</span>
                                            </div>
                                            <div className="meta-item">
                                                <span className="meta-label">Est. Completion:</span>
                                                <span className="meta-value">{new Date(project.estimatedCompletion || Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                        <div className="project-progress">
                                            <div className="progress-header">
                                                <span>Progress</span>
                                                <span className="progress-percent">{project.progress || 0}%</span>
                                            </div>
                                            <div className="progress-bar">
                                                <div
                                                    className="progress-fill"
                                                    style={{ width: `${project.progress || 0}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                        <div className="project-actions">
                                            <Link to={`/projects/${project._id || project.id}`}>
                                                <button className="btn btn-secondary btn-sm">View Details</button>
                                            </Link>
                                            <button className="btn btn-ghost btn-sm" onClick={() => handleQuickAction('message')}>Message Team</button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="sidebar">
                        <div className="card sidebar-card">
                            <h3>Quick Actions</h3>
                            <div className="quick-actions">
                                <button className="quick-action-btn" onClick={() => handleQuickAction('message')}>
                                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                    </svg>
                                    <span>Send Message</span>
                                </button>
                                <button className="quick-action-btn" onClick={() => alert('File upload coming soon!')}>
                                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <span>Upload Files</span>
                                </button>
                                <button className="quick-action-btn" onClick={() => alert('Meeting scheduler coming soon!')}>
                                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <span>Schedule Meeting</span>
                                </button>
                                <Link to="/payments">
                                    <button className="quick-action-btn">
                                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                        </svg>
                                        <span>Billing</span>
                                    </button>
                                </Link>
                            </div>
                        </div>

                        <div className="card sidebar-card">
                            <h3>Recent Updates</h3>
                            <div className="updates-list">
                                <div className="update-item">
                                    <div className="update-dot"></div>
                                    <div className="update-content">
                                        <p className="update-title">Design mockups approved</p>
                                        <p className="update-time">2 hours ago</p>
                                    </div>
                                </div>
                                <div className="update-item">
                                    <div className="update-dot"></div>
                                    <div className="update-content">
                                        <p className="update-title">Backend API completed</p>
                                        <p className="update-time">1 day ago</p>
                                    </div>
                                </div>
                                <div className="update-item">
                                    <div className="update-dot"></div>
                                    <div className="update-content">
                                        <p className="update-title">Project kickoff meeting</p>
                                        <p className="update-time">3 days ago</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="card sidebar-card support-card">
                            <h3>Need Help?</h3>
                            <p>Our team is here to support you</p>
                            <button className="btn btn-primary" onClick={() => handleQuickAction('support')}>Contact Support</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
