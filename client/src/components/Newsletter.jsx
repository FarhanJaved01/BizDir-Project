import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');

        try {
            const response = await fetch('http://localhost:5000/api/newsletter/subscribe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus('success');
                setMessage('Thank you for subscribing! Please check your email.');
                setEmail('');

                // Log preview URL for testing
                if (data.previewUrl) {
                    console.log('Email Preview URL:', data.previewUrl);
                }
            } else {
                setStatus('error');
                setMessage(data.error || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Subscription error:', error);
            setStatus('error');
            setMessage('Failed to connect to server. Please try again.');
        }

        // Reset status after 5 seconds
        setTimeout(() => {
            setStatus('idle');
            setMessage('');
        }, 5000);
    };

    return (
        <div className="newsletter-section" style={{
            background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
            padding: '5rem 1rem',
            textAlign: 'center',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Decorative circles */}
            <div style={{
                position: 'absolute',
                top: '-50px',
                left: '-50px',
                width: '150px',
                height: '150px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                zIndex: 0
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '-30px',
                right: '-30px',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                zIndex: 0
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <h2 style={{
                    fontSize: '2.5rem',
                    marginBottom: '1rem',
                    fontWeight: '800',
                    textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    Stay in the Loop
                </h2>
                <p style={{
                    fontSize: '1.1rem',
                    marginBottom: '2.5rem',
                    opacity: '0.9',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    Get the latest updates, exclusive offers, and business insights delivered directly to your inbox.
                </p>

                {status === 'success' ? (
                    <div style={{
                        background: 'rgba(255,255,255,0.2)',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        backdropFilter: 'blur(5px)',
                        animation: 'fadeIn 0.5s ease'
                    }}>
                        <CheckCircle size={24} color="white" />
                        <span style={{ fontWeight: '500' }}>{message}</span>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        maxWidth: '500px',
                        margin: '0 auto',
                        flexWrap: 'wrap'
                    }}>
                        <div style={{ flex: '1', minWidth: '250px', position: 'relative' }}>
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '1rem 1.5rem',
                                    borderRadius: '3rem',
                                    border: '2px solid rgba(255,255,255,0.3)',
                                    background: 'rgba(255,255,255,0.1)',
                                    color: 'white',
                                    fontSize: '1rem',
                                    outline: 'none',
                                    backdropFilter: 'blur(5px)',
                                    transition: 'all 0.3s ease'
                                }}
                                className="newsletter-input"
                                required
                                disabled={status === 'loading'}
                            />
                        </div>
                        <button
                            type="submit"
                            className="newsletter-btn"
                            disabled={status === 'loading'}
                        >
                            {status === 'loading' ? 'Sending...' : (
                                <>
                                    Subscribe <Send size={18} />
                                </>
                            )}
                        </button>
                    </form>
                )}

                {status === 'error' && (
                    <p style={{ color: '#ffcccc', marginTop: '1rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <AlertCircle size={16} /> {message}
                    </p>
                )}
            </div>
        </div>
    );
};

export default Newsletter;
