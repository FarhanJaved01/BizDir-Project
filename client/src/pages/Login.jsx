import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import HeroSection from '../components/HeroSection';
import heroImage from '../assets/images/hero_home.png'; // Reusing home hero for now

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signIn } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { error } = await signIn(email, password);
            if (error) throw error;
            navigate('/');
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <HeroSection
                title="Welcome Back"
                subtitle="Log in to access your account."
                backgroundImage={heroImage}
                height="40vh"
            />
            <div className="container" style={{ marginTop: '-4rem', position: 'relative', zIndex: 10, marginBottom: '4rem' }}>
                <div className="form-container" style={{ maxWidth: '400px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Log In</h2>
                    {error && <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <div style={{ textAlign: 'right', marginTop: '0.5rem' }}>
                                <Link to="/forgot-password" style={{ fontSize: '0.875rem', color: 'var(--primary-color)' }}>
                                    Forgot Password?
                                </Link>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                            {loading ? 'Logging in...' : 'Log In'}
                        </button>
                    </form>
                    <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                        Don't have an account? <Link to="/signup" style={{ color: 'var(--primary-color)' }}>Sign Up</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
