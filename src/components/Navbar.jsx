import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, onLogout }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="navbar-container">
            <nav className="navbar">
                <Link to="/" className="logo">
                    <div className="logo-icon">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <span>Vishvakarma Tech</span>
                </Link>

                <div className="nav-links">
                    <a href="#blog" className="nav-item">Blog</a>
                    <a href="#why" className="nav-item">Time Wasting?</a>
                    <a href="#pricing" className="nav-item">Fixed Pricing</a>
                    <a href="#process" className="nav-item">Our Process</a>
                </div>

                <div className="nav-actions">
                    {user ? (
                        <div className="user-menu" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                            <Link to="/dashboard" className="nav-item">Dashboard</Link>
                            <Link to="/payments" className="nav-item">Payments</Link>
                            <Link to="/profile" className="nav-item">Profile</Link>
                            {user.role === 'admin' && <Link to="/admin" className="nav-item">Admin</Link>}
                            <button onClick={onLogout} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Logout</button>
                        </div>
                    ) : (
                        <Link to="/signup">
                            <button className="nav-cta">Free Consultation</button>
                        </Link>
                    )}
                </div>
            </nav>
        </div>
    );
}

export default Navbar;
