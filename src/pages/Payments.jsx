import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { paymentsAPI } from '../utils/api';
import './Payments.css';

function Payments({ user }) {
    const navigate = useNavigate();
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showNewPayment, setShowNewPayment] = useState(false);
    const [selectedPackage, setSelectedPackage] = useState(null);

    const packages = [
        {
            id: 'starter',
            name: 'Starter MVP',
            price: 2999,
            features: [
                'Basic MVP Development',
                '2-3 Core Features',
                'Responsive Design',
                'Basic Authentication',
                '2 Week Delivery',
                '1 Month Support'
            ],
            popular: false
        },
        {
            id: 'professional',
            name: 'Professional MVP',
            price: 4999,
            features: [
                'Full MVP Development',
                '5-7 Core Features',
                'Premium UI/UX Design',
                'User Authentication & Roles',
                'Payment Integration',
                'Admin Dashboard',
                '3 Week Delivery',
                '3 Months Support'
            ],
            popular: true
        },
        {
            id: 'enterprise',
            name: 'Enterprise Solution',
            price: 9999,
            features: [
                'Complete Platform Development',
                '10+ Advanced Features',
                'Custom Design System',
                'Advanced Authentication',
                'Multiple Payment Gateways',
                'Analytics Dashboard',
                'API Integration',
                'Mobile Responsive',
                '5 Week Delivery',
                '6 Months Premium Support',
                'Deployment Assistance'
            ],
            popular: false
        }
    ];

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchPayments();
    }, [user, navigate]);

    const fetchPayments = async () => {
        try {
            const response = await paymentsAPI.getAll();
            setPayments(response.data || response);
            setLoading(false);
        } catch (err) {
            console.error('Failed to fetch payments:', err);
            setError('Failed to load payment history');
            setLoading(false);
        }
    };

    const handlePackageSelect = (pkg) => {
        setSelectedPackage(pkg);
        setShowNewPayment(true);
    };

    const handleCheckout = async () => {
        try {
            const response = await paymentsAPI.createCheckoutSession({
                packageName: selectedPackage.name,
                amount: selectedPackage.price,
                packageId: selectedPackage.id
            });

            // Redirect to Stripe checkout
            if (response.url) {
                window.location.href = response.url;
            } else {
                alert('Payment session created successfully');
            }
        } catch (err) {
            console.error('Failed to create checkout session:', err);
            alert('Failed to process payment. Please try again.');
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'badge-warning',
            completed: 'badge-success',
            failed: 'badge-danger',
            refunded: 'badge-secondary'
        };
        return <span className={`badge ${badges[status] || 'badge'}`}>{status}</span>;
    };

    if (loading) {
        return (
            <div className="payments-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="payments-page">
            <div className="container">
                <div className="payments-header">
                    <div>
                        <h1>Payments & Billing</h1>
                        <p>Manage your payments and subscriptions</p>
                    </div>
                    <button className="btn btn-primary" onClick={() => setShowNewPayment(true)}>
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                        New Project
                    </button>
                </div>

                {/* Payment Stats */}
                <div className="payment-stats-grid">
                    <div className="stat-card card">
                        <div className="stat-icon stat-icon-primary">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">${payments.reduce((sum, p) => sum + (p.amount || 0), 0).toLocaleString()}</div>
                            <div className="stat-label">Total Spent</div>
                        </div>
                    </div>
                    <div className="stat-card card">
                        <div className="stat-icon stat-icon-success">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">{payments.filter(p => p.status === 'completed').length}</div>
                            <div className="stat-label">Completed Payments</div>
                        </div>
                    </div>
                    <div className="stat-card card">
                        <div className="stat-icon stat-icon-warning">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">{payments.filter(p => p.status === 'pending').length}</div>
                            <div className="stat-label">Pending Payments</div>
                        </div>
                    </div>
                </div>

                {/* Choose Package Modal */}
                {showNewPayment && (
                    <div className="modal-overlay" onClick={() => setShowNewPayment(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>Choose Your Package</h2>
                                <button className="modal-close" onClick={() => setShowNewPayment(false)}>
                                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            <div className="packages-grid">
                                {packages.map(pkg => (
                                    <div key={pkg.id} className={`package-card ${pkg.popular ? 'popular' : ''} ${selectedPackage?.id === pkg.id ? 'selected' : ''}`}>
                                        {pkg.popular && <div className="popular-badge">Most Popular</div>}
                                        <h3>{pkg.name}</h3>
                                        <div className="package-price">
                                            <span className="currency">$</span>
                                            <span className="amount">{pkg.price.toLocaleString()}</span>
                                        </div>
                                        <ul className="features-list">
                                            {pkg.features.map((feature, idx) => (
                                                <li key={idx}>
                                                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                        <path d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                        <button
                                            className={`btn ${selectedPackage?.id === pkg.id ? 'btn-primary' : 'btn-secondary'} btn-block`}
                                            onClick={() => setSelectedPackage(pkg)}
                                        >
                                            {selectedPackage?.id === pkg.id ? 'Selected' : 'Select Package'}
                                        </button>
                                    </div>
                                ))}
                            </div>
                            {selectedPackage && (
                                <div className="modal-actions">
                                    <button className="btn btn-primary btn-lg" onClick={handleCheckout}>
                                        Proceed to Checkout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Payment History */}
                <div className="payment-history-section">
                    <h2>Payment History</h2>
                    {error ? (
                        <div className="error-message">{error}</div>
                    ) : payments.length > 0 ? (
                        <div className="payments-list">
                            {payments.map(payment => (
                                <div key={payment._id || payment.id} className="payment-card card">
                                    <div className="payment-header">
                                        <div className="payment-icon">
                                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                            </svg>
                                        </div>
                                        <div className="payment-info">
                                            <h3>{payment.packageName || 'Project Payment'}</h3>
                                            <p className="payment-date">{new Date(payment.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <div className="payment-status">
                                            {getStatusBadge(payment.status)}
                                        </div>
                                        <div className="payment-amount">${payment.amount?.toLocaleString()}</div>
                                    </div>
                                    {payment.transactionId && (
                                        <div className="payment-details">
                                            <span className="detail-label">Transaction ID:</span>
                                            <span className="detail-value">{payment.transactionId}</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <svg width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                                <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                            </svg>
                            <h3>No Payments Yet</h3>
                            <p>Start your first project to see payment history</p>
                            <button className="btn btn-primary" onClick={() => setShowNewPayment(true)}>
                                Start New Project
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Payments;
