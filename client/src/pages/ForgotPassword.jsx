import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import HeroSection from '../components/HeroSection';
import heroImage from '../assets/images/hero_home.png';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        setLoading(true);

        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/reset-password`,
            });

            if (error) throw error;

            setMessage('Check your email for the password reset link.');
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <HeroSection
                title="Reset Password"
                subtitle="Enter your email to receive a reset link."
                backgroundImage={heroImage}
                height="40vh"
            />
            <div className="container" style={{ marginTop: '-4rem', position: 'relative', zIndex: 10, marginBottom: '4rem' }}>
                <div className="form-container" style={{ maxWidth: '400px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Forgot Password</h2>
                    {message && <div style={{ background: '#d1fae5', color: '#065f46', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>{message}</div>}
                    {error && <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="Enter your registered email"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                            {loading ? 'Sending Link...' : 'Send Reset Link'}
                        </button>
                    </form>
                    <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                        Remembered your password? <Link to="/login" style={{ color: 'var(--primary-color)' }}>Log In</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
