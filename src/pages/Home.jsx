import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
    return (
        <div className="home-page">
            {/* HERO SECTION */}
            <section className="hero-section" id="hero">
                <div className="container">
                    <h1 className="hero-headline">
                        Most founders waste <span className="boxed-highlight">6 months</span> on MVPs.
                    </h1>
                    <h1 className="hero-headline">
                        <span className="yellow-underline">You won't.</span>
                    </h1>

                    <p className="hero-subheadline">
                        Professional MVP development in <span className="hero-highlight">3 weeks</span>.<br />
                        Fixed pricing, guaranteed delivery, no technical headaches.
                    </p>

                    <div className="hero-cta-group">
                        <Link to="/signup" className="btn btn-primary">Book Free Discovery Call</Link>
                        <Link to="/#process" className="btn btn-secondary">View Our Process</Link>
                    </div>

                    <div className="marquee-container">
                        <div className="marquee-content">
                            <div className="trust-item">
                                <svg width="20" height="20" fill="#00C851" viewBox="0 0 20 20"><path d="M0 11l2-2 5 5L18 3l2 2L7 18z" /></svg>
                                <span>6 MVPs launched</span>
                            </div>
                            <div className="trust-item">
                                <svg width="20" height="20" fill="#FFB800" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" /></svg>
                                <span>100% success rate</span>
                            </div>
                            <div className="trust-item">
                                <svg width="20" height="20" fill="#00C851" viewBox="0 0 20 20"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                <span>Fast 3-Week Delivery</span>
                            </div>
                            <div className="trust-item">
                                <svg width="20" height="20" fill="#2196F3" viewBox="0 0 20 20"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <span>Fixed Pricing Model</span>
                            </div>
                            {/* Duplicates for smooth loop */}
                            <div className="trust-item">
                                <svg width="20" height="20" fill="#00C851" viewBox="0 0 20 20"><path d="M0 11l2-2 5 5L18 3l2 2L7 18z" /></svg>
                                <span>6 MVPs launched</span>
                            </div>
                            <div className="trust-item">
                                <svg width="20" height="20" fill="#FFB800" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" /></svg>
                                <span>100% success rate</span>
                            </div>
                            <div className="trust-item">
                                <svg width="20" height="20" fill="#00C851" viewBox="0 0 20 20"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                <span>Fast 3-Week Delivery</span>
                            </div>
                            <div className="trust-item">
                                <svg width="20" height="20" fill="#2196F3" viewBox="0 0 20 20"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <span>Fixed Pricing Model</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TRACK RECORD SECTION */}
            <section className="track-record-section" id="why">
                <div className="container">
                    <h2 className="section-headline">Proven Track Record</h2>
                    <p className="section-subheadline">Numbers don't lie. Here's our proven success building MVPs that actually work.</p>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon-wrapper">
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <div className="stat-number">6</div>
                            <div className="stat-label">MVPs Launched</div>
                            <div className="stat-sub">Perfect track record</div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon-wrapper">
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <div className="stat-number">100%</div>
                            <div className="stat-label">Success Rate</div>
                            <div className="stat-sub">Zero failed projects</div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon-wrapper">
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            </div>
                            <div className="stat-number">2,812</div>
                            <div className="stat-label">Active Users</div>
                            <div className="stat-sub">Updated 11th June, 2025</div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon-wrapper">
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <div className="stat-number">3-Week</div>
                            <div className="stat-label">Average Delivery</div>
                            <div className="stat-sub">Lightning fast results</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PAIN POINTS SECTION */}
            <section className="pain-section" id="process">
                <div className="container">
                    <h2 className="section-headline">You're not alone. Here's the <span style={{ color: '#B91C1C', textDecoration: 'line-through' }}>PAINFUL</span> reality most founders face:</h2>

                    <div className="pain-grid">
                        <div className="pain-card">
                            <div className="stat-icon-wrapper" style={{ color: '#B91C1C', background: '#FEF2F2' }}>
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <div className="stat-label">Endless Delays</div>
                            <div className="stat-sub">'3 months' becomes 8+ months</div>
                        </div>

                        <div className="pain-card">
                            <div className="stat-icon-wrapper" style={{ color: '#B91C1C', background: '#FEF2F2' }}>
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <div className="stat-label">Budget Explosions</div>
                            <div className="stat-sub">$50k quotes become $150k+ bills</div>
                        </div>

                        <div className="pain-card">
                            <div className="stat-icon-wrapper" style={{ color: '#B91C1C', background: '#FEF2F2' }}>
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                            </div>
                            <div className="stat-label">Feature Creep</div>
                            <div className="stat-sub">Simple ideas become bloated monsters</div>
                        </div>

                        <div className="pain-card">
                            <div className="stat-icon-wrapper" style={{ color: '#B91C1C', background: '#FEF2F2' }}>
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                            </div>
                            <div className="stat-label">Communication Blackouts</div>
                            <div className="stat-sub">Weekly updates become monthly silence</div>
                        </div>

                        <div className="pain-card">
                            <div className="stat-icon-wrapper" style={{ color: '#B91C1C', background: '#FEF2F2' }}>
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <div className="stat-label">Projects Never Launch</div>
                            <div className="stat-sub">Perfect becomes the enemy of done</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SPECIALIZATION / COMPARISON SECTION */}
            <section className="comparison-section">
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
                            Finally, An Agency That only does <span className="word-art-mvp">MVPs</span>
                        </h2>
                        <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#444' }}>
                            See why <span className="word-art-specialization">specialization</span> beats generalization every time
                        </div>
                    </div>

                    <div className="comparison-grid">
                        {/* Traditional Agencies */}
                        <div className="comparison-col bad">
                            <div className="col-header">
                                <div className="col-icon gray">🏢</div>
                                <div className="col-title">
                                    <h3>Traditional Agencies</h3>
                                    <span>Full-service development shops</span>
                                </div>
                            </div>

                            <div className="feature-item">
                                <div className="feature-icon cross">✕</div>
                                <span>6-12 month development cycles</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon cross">✕</div>
                                <span>$75,000-$200,000 typical budgets</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon cross">✕</div>
                                <span>Enterprise-grade complex architectures</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon cross">✕</div>
                                <span>Extensive planning and approval phases</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon cross">✕</div>
                                <span>Multiple stakeholders and decision layers</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon cross">✕</div>
                                <span>Comprehensive long-term maintenance</span>
                            </div>

                            <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '12px', marginTop: 'auto', textAlign: 'center' }}>
                                <strong>Comprehensive but time and budget intensive.</strong>
                            </div>
                        </div>

                        {/* Solo AI Developers */}
                        <div className="comparison-col bad">
                            <div className="col-header">
                                <div className="col-icon blue">⚡</div>
                                <div className="col-title">
                                    <h3>Solo AI Developers</h3>
                                    <span>Individual developers using AI tools</span>
                                </div>
                            </div>

                            <div className="feature-item">
                                <div className="feature-icon dot">●</div>
                                <span>1-4 week rapid development cycles</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon dot">●</div>
                                <span>$3,000-$15,000 individual contractor rates</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon dot">●</div>
                                <span>AI-generated code that fails in production</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon dot">●</div>
                                <span>Template-based solutions with limited customization</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon dot">●</div>
                                <span>Good looking UI but poor user experience</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon dot">●</div>
                                <span>Debugging and scaling issues post launch</span>
                            </div>

                            <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '12px', marginTop: 'auto', textAlign: 'center' }}>
                                <strong>Fast and affordable with production limitations.</strong>
                            </div>
                        </div>

                        {/* Vishvakarma Tech */}
                        <div className="comparison-col winner">
                            <div className="col-header">
                                <div className="col-icon green" style={{ background: '#dcfce7', color: '#16a34a' }}>🚀</div>
                                <div className="col-title">
                                    <h3>Vishvakarma Tech</h3>
                                    <span>MVP-specialized development team</span>
                                </div>
                            </div>

                            <div className="feature-item">
                                <div className="feature-icon check">✓</div>
                                <span>21-day guaranteed delivery timeline</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon check">✓</div>
                                <span>$2,500 fixed transparent pricing</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon check">✓</div>
                                <span>Production-ready code built for scaling</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon check">✓</div>
                                <span>Battle-tested MERN stack architecture</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon check">✓</div>
                                <span>Optimized UX designed for user retention</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon check">✓</div>
                                <span>30-day post-launch technical support</span>
                            </div>

                            <div className="winner-cta-box">
                                <h4>The perfect balance of speed, quality, and reliability.</h4>
                                <Link to="/signup">
                                    <button className="btn btn-primary" style={{ width: '100%' }}>Get Started Now</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 21 DAY JOURNEY SECTION */}
            <section className="journey-section">
                <div className="container">
                    <h2 className="section-headline">Your 21 Day Journey from Idea to Launch</h2>
                    <p className="section-subheadline">See exactly what happens each day</p>

                    <div className="journey-calendar">
                        <div className="calendar-header">
                            <button style={{ border: 'none', background: 'none' }}>‹</button>
                            <div style={{ fontWeight: '700', fontSize: '1.2rem' }}>February 2026 <span style={{ fontSize: '0.8rem', fontWeight: '400', display: 'block', textAlign: 'center', color: '#888' }}>Journey Complete!</span></div>
                            <button style={{ border: '1px solid #ddd', background: '#fff', borderRadius: '4px', padding: '4px 8px' }}>📅 Feb 1</button>
                            <button style={{ border: 'none', background: 'none' }}>›</button>
                        </div>

                        <div className="calendar-grid">
                            {/* Labels */}
                            <div className="calendar-day-label">Mon</div><div className="calendar-day-label">Tue</div><div className="calendar-day-label">Wed</div><div className="calendar-day-label">Thu</div><div className="calendar-day-label">Fri</div><div className="calendar-day-label">Sat</div><div className="calendar-day-label">Sun</div>
                            {/* Empty Days */}
                            <div className="calendar-card empty"><span className="card-date">26</span></div><div className="calendar-card empty"><span className="card-date">27</span></div><div className="calendar-card empty"><span className="card-date">28</span></div><div className="calendar-card empty"><span className="card-date">29</span></div><div className="calendar-card empty"><span className="card-date">30</span></div><div className="calendar-card empty"><span className="card-date">31</span></div>
                            {/* Days */}
                            <div className="calendar-card week1" style={{ background: '#e3f2fd', border: '2px solid #2196f3' }}><span className="card-date">1</span><span className="card-task">Project Kickoff</span><span className="card-week">Week 1</span></div>
                            <div className="calendar-card week1"><span className="card-date">2</span><span className="card-task">Design System</span><span className="card-week">Week 1</span></div>
                            <div className="calendar-card week1"><span className="card-date">3</span><span className="card-task">User Research</span><span className="card-week">Week 1</span></div>
                            <div className="calendar-card week1"><span className="card-date">4</span><span className="card-task">Architecture Planning</span><span className="card-week">Week 1</span></div>
                            <div className="calendar-card week1"><span className="card-date">5</span><span className="card-task">UI/UX Design</span><span className="card-week">Week 1</span></div>
                            <div className="calendar-card week1"><span className="card-date">6</span><span className="card-task">Development Setup</span><span className="card-week">Week 1</span></div>
                            <div className="calendar-card week1"><span className="card-date">7</span><span className="card-task">Sprint Planning</span><span className="card-week">Week 1</span></div>

                            <div className="calendar-card week2"><span className="card-date">8</span><span className="card-task">Core Backend</span><span className="card-week">Week 2</span></div>
                            <div className="calendar-card week2"><span className="card-date">9</span><span className="card-task">Frontend Foundation</span><span className="card-week">Week 2</span></div>
                            <div className="calendar-card week2"><span className="card-date">10</span><span className="card-task">Feature Development</span><span className="card-week">Week 2</span></div>
                            <div className="calendar-card week2"><span className="card-date">11</span><span className="card-task">Integration</span><span className="card-week">Week 2</span></div>
                            <div className="calendar-card week2"><span className="card-date">12</span><span className="card-task">Advanced Features</span><span className="card-week">Week 2</span></div>
                            <div className="calendar-card week2"><span className="card-date">13</span><span className="card-task">Testing & QA</span><span className="card-week">Week 2</span></div>
                            <div className="calendar-card week2"><span className="card-date">14</span><span className="card-task">Code Review</span><span className="card-week">Week 2</span></div>

                            <div className="calendar-card week3"><span className="card-date">15</span><span className="card-task">UI Polish</span><span className="card-week">Week 3</span></div>
                            <div className="calendar-card week3"><span className="card-date">16</span><span className="card-task">Performance Optimization</span><span className="card-week">Week 3</span></div>
                            <div className="calendar-card week3"><span className="card-date">17</span><span className="card-task">Security Hardening</span><span className="card-week">Week 3</span></div>
                            <div className="calendar-card week3"><span className="card-date">18</span><span className="card-task">Deployment Prep</span><span className="card-week">Week 3</span></div>
                            <div className="calendar-card week3"><span className="card-date">19</span><span className="card-task">Beta Testing</span><span className="card-week">Week 3</span></div>
                            <div className="calendar-card week3"><span className="card-date">20</span><span className="card-task">Go-Live & Support</span><span className="card-week">Week 3</span></div>
                            <div className="calendar-card week3" style={{ background: '#fff9c4', border: '2px solid #fbc02d' }}><span className="card-date">21</span><span className="card-task">Success & Handover</span><span className="card-week">Week 3</span></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PRICING SECTION */}
            <section className="pricing-section" id="pricing">
                <div className="container">
                    <h2 className="section-headline">Professional MVP Development at Freelancer Prices</h2>
                    <div className="text-center">
                        <div className="launch-pill">LIMITED TIME LAUNCH PRICING - Last Chance</div>
                    </div>

                    <div className="pricing-grid">
                        {/* Starter MVP */}
                        <div className="pricing-card">
                            <h3>Starter MVP</h3>
                            <p className="feature-list-intro">Perfect for validating your business idea</p>
                            <div className="price-box"><div className="price">$850 <span className="old-price">$1,000</span></div><span className="save-badge">Save $150</span></div>
                            <div className="features-list">
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Core MVP functionality</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Basic UI/UX design</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Essential integrations</div>
                                <div className="feature-list-item"><span className="feature-icon cross">✕</span> Performance optimization</div>
                                <div className="feature-list-item"><span className="feature-icon cross">✕</span> Priority support</div>
                                <div className="feature-list-item"><span className="feature-icon cross">✕</span> Advanced analytics</div>
                                <div className="feature-list-item"><span className="feature-icon cross">✕</span> 24/7 support</div>
                            </div>
                            <Link to="/signup"><button className="btn btn-secondary" style={{ width: '100%' }}>Choose Starter</button></Link>
                        </div>

                        {/* Professional MVP */}
                        <div className="pricing-card featured">
                            <div className="popular-tag">MOST POPULAR</div>
                            <h3>Professional MVP</h3>
                            <p className="feature-list-intro">Complete solution for serious entrepreneurs</p>
                            <div className="price-box"><div className="price">$1,350 <span className="old-price">$1,600</span></div><span className="save-badge">Save $250</span></div>
                            <div className="features-list">
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Advanced MVP features</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Professional UI/UX</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Multiple integrations</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Performance optimization</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Priority support</div>
                                <div className="feature-list-item"><span className="feature-icon cross">✕</span> Advanced analytics</div>
                                <div className="feature-list-item"><span className="feature-icon cross">✕</span> 24/7 support</div>
                            </div>
                            <Link to="/signup"><button className="btn btn-primary" style={{ width: '100%' }}>Choose Professional</button></Link>
                        </div>

                        {/* Business MVP */}
                        <div className="pricing-card">
                            <h3>Business MVP</h3>
                            <p className="feature-list-intro">Enterprise solution for scaling businesses</p>
                            <div className="price-box"><div className="price">$1,700 <span className="old-price">$2,000</span></div><span className="save-badge">Save $300</span></div>
                            <div className="features-list">
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Enterprise-grade MVP</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Custom UI/UX design</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Full API integrations</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Performance optimization</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Priority support</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> Advanced analytics</div>
                                <div className="feature-list-item"><span className="feature-icon dot">●</span> 24/7 support</div>
                            </div>
                            <Link to="/signup"><button className="btn btn-secondary" style={{ width: '100%' }}>Choose Business</button></Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* TRIPLE GUARANTEE SECTION */}
            <section className="guarantee-section">
                <div className="container">
                    <div className="guarantee-container">
                        <h2 className="guarantee-headline">Triple Guarantee</h2>
                        <div className="guarantee-grid">
                            <div className="guarantee-item">
                                <svg className="guarantee-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                <div className="guarantee-title">Launch Guarantee</div>
                                <div className="guarantee-desc">Your MVP launches on time, every time. No delays, no excuses. Guaranteed delivery or full refund.</div>
                            </div>
                            <div className="guarantee-item">
                                <svg className="guarantee-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                <div className="guarantee-title">Quality Guarantee</div>
                                <div className="guarantee-desc">Enterprise-grade code with industry best practices. Clean, scalable, and performance-optimized development.</div>
                            </div>
                            <div className="guarantee-item">
                                <svg className="guarantee-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                                <div className="guarantee-title">Communication Guarantee</div>
                                <div className="guarantee-desc">Daily progress updates and transparent communication. Always know exactly where your project stands.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PORTFOLIO SECTION */}
            <section className="portfolio-section">
                <div className="container">
                    <h2 className="section-headline">5 Real Client MVPs: See What We Built</h2>
                    <p className="section-subheadline">Every project delivered on time, on budget, and successfully launched. Click any project for full case study.</p>

                    <div className="portfolio-stats">
                        <div className="p-stat-box">
                            <span className="p-stat-num">6</span>
                            <span className="p-stat-label">MVPs</span>
                        </div>
                        <div className="p-stat-box">
                            <span className="p-stat-num">100%</span>
                            <span className="p-stat-label">Success</span>
                        </div>
                        <div className="p-stat-box">
                            <span className="p-stat-num">18</span>
                            <span className="p-stat-label">Avg Days</span>
                        </div>
                    </div>

                    <div className="phones-showcase">
                        <div className="phone-mockup">
                            <div className="phone-screen" style={{ background: '#1a1a1a' }}></div>
                            <div className="phone-overlay"></div>
                        </div>
                        <div className="phone-mockup">
                            <div className="phone-screen" style={{ background: '#f0f9ff' }}></div>
                            <div className="phone-overlay"></div>
                        </div>
                        <div className="phone-mockup">
                            <div className="phone-screen" style={{ background: '#111' }}></div>
                            <div className="phone-overlay"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS SECTION */}
            <section className="testimonials-section">
                <div className="container">
                    <h2 className="section-headline">Why Solopreneurs Choose Us for Their MVPs</h2>
                    <p className="section-subheadline">Every client rates us on 7 key areas. Here are the results from our last 5 MVP projects.</p>

                    <div className="testimonial-container">
                        <div className="testimonial-image-wrapper">
                            <div className="testimonial-photo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ccc' }}>
                                <span style={{ fontSize: '5rem' }}>👨‍💼</span>
                            </div>
                            <div className="testimonial-rating-box">
                                <div className="star-row">★★★★★ <span>4.5/5</span></div>
                                <div style={{ fontSize: '0.7rem', color: '#888' }}>Click for detailed ratings</div>
                            </div>
                        </div>

                        <div className="testimonial-content">
                            <h3>Jay Pearce</h3>
                            <p className="testimonial-title">Founder, PMBC</p>
                            <div className="testimonial-quote">
                                "Our property management platform was delivered on time and under budget. The team's technical expertise in real estate software development was evident throughout the project."
                            </div>
                            <div className="star-row">★★★★★ 4.5/5</div>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid #000', cursor: 'pointer', background: '#fff' }}>‹</button>
                                <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid #000', cursor: 'pointer', background: '#fff' }}>›</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ SECTION */}
            <section className="faq-section" id="faq">
                <div className="container">
                    <div className="faq-header">
                        <h2 className="section-headline">Frequently Asked Questions</h2>
                        <p className="section-subheadline">(The Honest Answers)</p>
                    </div>

                    <div className="faq-container">
                        <details className="faq-item">
                            <summary className="faq-question">How can you deliver in 3 weeks when traditional agencies take 6+ months?</summary>
                            <div className="faq-answer">
                                We specialize exclusively in MVPs. We have a battle-tested boilerplate, pre-built modules for common features (auth, payments, profiles), and a highly optimized workflow. We don't reinvent the wheel; we assemble proven components to build your unique idea fast.
                            </div>
                        </details>
                        <details className="faq-item">
                            <summary className="faq-question">What if the project takes longer than 21 days?</summary>
                            <div className="faq-answer">
                                We offer a money-back delivery guarantee. If we miss the deadline due to our fault, we continue working for free until it's done, or refund you. However, our scope-first approach prevents creep, ensuring we hit the target.
                            </div>
                        </details>
                        <details className="faq-item">
                            <summary className="faq-question">How do I know you won't disappear mid-project like freelancers?</summary>
                            <div className="faq-answer">
                                We are a registered agency with a verified track record. You get daily updates, a dedicated project manager, and legal contracts. We are building a long-term brand, not looking for a quick gig.
                            </div>
                        </details>
                        <details className="faq-item">
                            <summary className="faq-question">What technology stack do you use?</summary>
                            <div className="faq-answer">
                                We use the MERN stack (MongoDB, Express, React, Node.js) because it's scalable, widely supported, and perfect for modern web apps. We also use Vite, Tailwind (or custom CSS), and reliable cloud infrastructure.
                            </div>
                        </details>
                        <details className="faq-item">
                            <summary className="faq-question">What happens after the 21 days?</summary>
                            <div className="faq-answer">
                                You get full ownership of the code. We offer a 30-day support period for bug fixes. After that, you can hire us for a maintenance retainer, or we can hand off the code to your own team with full documentation.
                            </div>
                        </details>
                        <details className="faq-item">
                            <summary className="faq-question">Are there any hidden costs or additional fees?</summary>
                            <div className="faq-answer">
                                No. Our pricing is fixed. The only additional costs you might have are 3rd party services like hosting (Vercel/Heroku ~ $20/mo), database (MongoDB Atlas ~ free tier), or domain name (~$12/yr).
                            </div>
                        </details>
                        <details className="faq-item">
                            <summary className="faq-question">Do you provide support after the MVP launches?</summary>
                            <div className="faq-answer">
                                Yes! Every package comes with 30 days of post-launch bug support. We also offer optional monthly maintenance packages if you want us to handle updates and server monitoring.
                            </div>
                        </details>
                    </div>
                </div>
            </section>

            {/* STILL HAVE QUESTIONS SECTION */}
            <section className="still-questions-section">
                <div className="container">
                    <div className="questions-cta-box">
                        <h3 className="questions-headline">Still Have Questions?</h3>
                        <p className="questions-sub">Get all your concerns addressed in a free 15-minute consultation call. No commitments, just honest answers.</p>
                        <Link to="/signup">
                            <button className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                Schedule Free Call →
                            </button>
                        </Link>
                        <div className="response-time-text">
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ccc' }}></div>
                            Usually respond within 2 hours
                        </div>
                    </div>
                </div>
            </section>

            {/* SCARCITY SECTION */}
            <section className="scarcity-section">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <div style={{ background: '#ff5722', color: '#fff', display: 'inline-block', padding: '10px 30px', borderRadius: '50px', fontWeight: 'bold' }}>
                            <span style={{ marginRight: '10px' }}>🔥</span> Limited Availability - Act Fast!
                        </div>
                    </div>

                    <div className="scarcity-container">
                        {/* Left Card: Spots */}
                        <div className="scarcity-card">
                            <div>
                                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>⏰</div>
                                <h3 className="scarcity-title">ONLY 3 MVP SPOTS THIS MONTH</h3>
                                <p className="scarcity-sub">Limited capacity to maintain quality standards</p>

                                <div className="progress-item">
                                    <div className="progress-label"><span>Starter MVP</span> <span>2 of 2 left</span></div>
                                    <div className="progress-track"><div className="progress-fill" style={{ width: '0%', '--target-width': '0%', background: '#ddd' }}></div></div>
                                    <div className="progress-info" style={{ color: '#888' }}>Available</div>
                                </div>
                                <div className="progress-item">
                                    <div className="progress-label"><span>Professional MVP</span> <span>1 of 2 left</span></div>
                                    <div className="progress-track"><div className="progress-fill" style={{ width: '0%', '--target-width': '50%' }}></div></div>
                                    <div className="progress-info">50% Taken</div>
                                </div>
                                <div className="progress-item">
                                    <div className="progress-label"><span>Business MVP</span> <span>0 of 2 left</span></div>
                                    <div className="progress-track"><div className="progress-fill" style={{ width: '0%', '--target-width': '100%' }}></div></div>
                                    <div className="progress-info">100% Taken</div>
                                </div>
                            </div>
                            <div className="availability-box">
                                📅 Next availability: March 2026
                            </div>
                        </div>

                        {/* Right Card: Pricing Increase */}
                        <div className="scarcity-card">
                            <div>
                                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🚨</div>
                                <h3 className="scarcity-title">PRICING INCREASES NEXT WEEK</h3>
                                <p className="scarcity-sub">Lock in current week pricing before it increases</p>

                                <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '0.8rem', fontWeight: '600', color: '#666' }}>🕐 Time Remaining</div>
                                <div className="countdown-timer">
                                    <div className="timer-block"><span className="timer-val">01</span><span className="timer-label">Days</span></div>
                                    <div className="timer-block"><span className="timer-val">14</span><span className="timer-label">Hours</span></div>
                                    <div className="timer-block"><span className="timer-val">10</span><span className="timer-label">Mins</span></div>
                                    <div className="timer-block"><span className="timer-val">08</span><span className="timer-label">Secs</span></div>
                                </div>

                                <div className="pricing-increase-box">
                                    <div style={{ fontWeight: '700', marginBottom: '10px' }}>Professional MVP Pricing</div>
                                    <div className="price-row">
                                        <span>Current Week Price</span>
                                        <span className="price-val yellow">$1,350</span>
                                    </div>
                                    <div className="price-row">
                                        <span>Next Month Price</span>
                                        <span className="price-val striked">$1,600</span>
                                    </div>
                                    <div className="savings-box">
                                        📈 Save $250 vs Next Month!
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FINAL CTA SECTION */}
            <section className="final-cta-section">
                <div className="container">
                    <h2 className="final-cta-headline">
                        Ready to Launch Your MVP <br />
                        in <span className="yellow-highlight-box">3 Weeks</span> ?
                    </h2>
                    <p className="final-cta-sub">Start with a free discovery call. <strong>No commitment, just expert advice</strong> on your MVP strategy.</p>

                    <div className="checks-row">
                        <div className="check-item-box"><span className="check-icon-gold">✓</span> Honest assessment</div>
                        <div className="check-item-box"><span className="check-icon-gold">✓</span> Timeline guidance</div>
                        <div className="check-item-box"><span className="check-icon-gold">✓</span> Technology recommendations</div>
                    </div>

                    <Link to="/signup">
                        <button className="btn btn-primary" style={{ padding: '20px 40px', fontSize: '1.2rem' }}>Book Your Free Discovery Call</button>
                    </Link>

                    <div>
                        <div className="spots-pill">
                            <span>⏱</span> Only 3 MVP spots available this month
                        </div>
                    </div>

                    <p className="final-social-proof">7 MVPs launched • 7 entrepreneurs served • Your success story next</p>
                </div>
            </section>

        </div>
    );
}

export default Home;
