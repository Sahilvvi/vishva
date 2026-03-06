import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminPanel.css';

function AdminPanel({ user }) {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = React.useState('projects');

    React.useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/');
        }
    }, [user, navigate]);

    if (!user || user.role !== 'admin') {
        return null;
    }

    const mockProjects = [
        { id: 1, client: 'John Doe', project: 'E-commerce Platform', status: 'in_progress', value: '$9,999', progress: 65 },
        { id: 2, client: 'Jane Smith', project: 'Task Management App', status: 'completed', value: '$4,999', progress: 100 },
        { id: 3, client: 'Bob Johnson', project: 'Learning Platform', status: 'pending', value: '$19,999', progress: 0 },
    ];

    const mockClients = [
        { id: 1, name: 'John Doe', email: 'john@example.com', projects: 2, joined: '2026-01-01' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', projects: 1, joined: '2025-12-15' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', projects: 1, joined: '2026-01-20' },
    ];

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
        <div className="admin-page">
            <div className="container">
                <div className="admin-header">
                    <div>
                        <h1>Admin Panel</h1>
                        <p>Manage projects, clients, and platform settings</p>
                    </div>
                </div>

                <div className="admin-stats">
                    <div className="stat-card card">
                        <div className="stat-icon stat-icon-primary">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">47</div>
                            <div className="stat-label">Total Clients</div>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon stat-icon-success">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">23</div>
                            <div className="stat-label">Active Projects</div>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon stat-icon-accent">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">$328k</div>
                            <div className="stat-label">Total Revenue</div>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon stat-icon-warning">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">94%</div>
                            <div className="stat-label">Success Rate</div>
                        </div>
                    </div>
                </div>

                <div className="admin-tabs">
                    <button
                        className={`admin-tab ${activeTab === 'projects' ? 'admin-tab-active' : ''}`}
                        onClick={() => setActiveTab('projects')}
                    >
                        Projects
                    </button>
                    <button
                        className={`admin-tab ${activeTab === 'clients' ? 'admin-tab-active' : ''}`}
                        onClick={() => setActiveTab('clients')}
                    >
                        Clients
                    </button>
                    <button
                        className={`admin-tab ${activeTab === 'settings' ? 'admin-tab-active' : ''}`}
                        onClick={() => setActiveTab('settings')}
                    >
                        Settings
                    </button>
                </div>

                <div className="admin-content">
                    {activeTab === 'projects' && (
                        <div className="admin-table-wrapper card">
                            <div className="table-header">
                                <h3>All Projects</h3>
                                <button className="btn btn-primary btn-sm">
                                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path d="M12 4v16m8-8H4" />
                                    </svg>
                                    Add Project
                                </button>
                            </div>
                            <div className="table-responsive">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Client</th>
                                            <th>Project</th>
                                            <th>Status</th>
                                            <th>Progress</th>
                                            <th>Value</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {mockProjects.map(project => (
                                            <tr key={project.id}>
                                                <td>{project.client}</td>
                                                <td>{project.project}</td>
                                                <td>{getStatusBadge(project.status)}</td>
                                                <td>
                                                    <div className="table-progress">
                                                        <div className="progress-bar">
                                                            <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                                                        </div>
                                                        <span className="progress-percent">{project.progress}%</span>
                                                    </div>
                                                </td>
                                                <td className="table-value">{project.value}</td>
                                                <td>
                                                    <div className="table-actions">
                                                        <button className="btn-icon" title="Edit">
                                                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                                <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                            </svg>
                                                        </button>
                                                        <button className="btn-icon" title="Delete">
                                                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                                <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'clients' && (
                        <div className="admin-table-wrapper card">
                            <div className="table-header">
                                <h3>All Clients</h3>
                                <button className="btn btn-primary btn-sm">
                                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path d="M12 4v16m8-8H4" />
                                    </svg>
                                    Add Client
                                </button>
                            </div>
                            <div className="table-responsive">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Projects</th>
                                            <th>Joined</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {mockClients.map(client => (
                                            <tr key={client.id}>
                                                <td>{client.name}</td>
                                                <td>{client.email}</td>
                                                <td><span className="badge">{client.projects}</span></td>
                                                <td>{new Date(client.joined).toLocaleDateString()}</td>
                                                <td>
                                                    <div className="table-actions">
                                                        <button className="btn-icon" title="View">
                                                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                                <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                                <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                            </svg>
                                                        </button>
                                                        <button className="btn-icon" title="Edit">
                                                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                                <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="settings-grid">
                            <div className="card">
                                <h3>Platform Settings</h3>
                                <div className="settings-section">
                                    <div className="form-group">
                                        <label className="form-label">Site Name</label>
                                        <input type="text" className="form-input" defaultValue="Vishvakarma Tech" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Admin Email</label>
                                        <input type="email" className="form-input" defaultValue="admin@vishvakarmatech.com" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Default Package Price</label>
                                        <input type="number" className="form-input" defaultValue="9999" />
                                    </div>
                                    <button className="btn btn-primary">Save Settings</button>
                                </div>
                            </div>

                            <div className="card">
                                <h3>Notifications</h3>
                                <div className="settings-section">
                                    <div className="setting-toggle">
                                        <div>
                                            <div className="setting-label">Email Notifications</div>
                                            <div className="setting-description">Receive email alerts for new projects</div>
                                        </div>
                                        <label className="toggle">
                                            <input type="checkbox" defaultChecked />
                                            <span className="toggle-slider"></span>
                                        </label>
                                    </div>
                                    <div className="setting-toggle">
                                        <div>
                                            <div className="setting-label">Client Updates</div>
                                            <div className="setting-description">Notify when clients update projects</div>
                                        </div>
                                        <label className="toggle">
                                            <input type="checkbox" defaultChecked />
                                            <span className="toggle-slider"></span>
                                        </label>
                                    </div>
                                    <div className="setting-toggle">
                                        <div>
                                            <div className="setting-label">Weekly Reports</div>
                                            <div className="setting-description">Get weekly performance reports</div>
                                        </div>
                                        <label className="toggle">
                                            <input type="checkbox" />
                                            <span className="toggle-slider"></span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AdminPanel;
