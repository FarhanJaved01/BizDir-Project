import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Search, MapPin } from 'lucide-react';
import LocationPicker from './LocationPicker';

const Layout = () => {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [drawerSearch, setDrawerSearch] = useState('');
    const [drawerLocation, setDrawerLocation] = useState('');
    const [stickySearch, setStickySearch] = useState('');
    const [showStickyLocationPicker, setShowStickyLocationPicker] = useState(false);
    const [stickyLocation, setStickyLocation] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = async () => {
        await signOut();
        navigate('/');
        setIsMenuOpen(false);
    };

    const handleDrawerSearch = () => {
        const params = new URLSearchParams();
        if (drawerSearch) params.append('search', drawerSearch);
        navigate(`/?search=${encodeURIComponent(drawerSearch)}`);
        setIsMenuOpen(false);
    };

    const handleStickySearch = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (stickySearch.trim()) params.append('search', stickySearch);
        if (stickyLocation) {
            params.append('lat', stickyLocation.lat);
            params.append('lng', stickyLocation.lng);
        }
        navigate(`/?${params.toString()}`);
        setShowStickyLocationPicker(false);
    };

    const handleStickyLocationSelect = (latlng) => {
        setStickyLocation(latlng);
        // Optional: Auto-close picker or keep open? Home.jsx keeps it open until search or close.
        // But here we might want to close it? Let's keep it open for consistency or close it?
        // Home.jsx doesn't close it on select.
    };

    return (
        <div className="app-layout">
            <header className={`main-header ${isScrolled ? 'scrolled' : ''}`}>
                <div className="container header-content">
                    <Link to="/" className="logo">BizDir</Link>

                    {isScrolled && (
                        <form className="sticky-search-bar" onSubmit={handleStickySearch} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <input
                                type="text"
                                className="sticky-search-input"
                                placeholder="What are you looking for?"
                                value={stickySearch}
                                onChange={(e) => setStickySearch(e.target.value)}
                            />

                            <div style={{ position: 'relative' }}>
                                <button
                                    type="button"
                                    onClick={() => setShowStickyLocationPicker(!showStickyLocationPicker)}
                                    className="sticky-location-btn"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem',
                                        padding: '0.5rem',
                                        border: '1px solid #ddd',
                                        borderRadius: '0.25rem',
                                        background: 'white',
                                        cursor: 'pointer',
                                        fontSize: '0.9rem',
                                        whiteSpace: 'nowrap'
                                    }}
                                >
                                    <MapPin size={16} />
                                    {stickyLocation ? 'Set' : 'Loc'}
                                </button>
                                {showStickyLocationPicker && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '100%',
                                        right: 0,
                                        marginTop: '0.5rem',
                                        background: 'white',
                                        padding: '1rem',
                                        borderRadius: '0.5rem',
                                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                        width: '300px',
                                        zIndex: 1000
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                            <h4 style={{ margin: 0, fontSize: '1rem' }}>Select Location</h4>
                                            <button type="button" onClick={() => setShowStickyLocationPicker(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
                                        </div>
                                        <LocationPicker onLocationSelect={handleStickyLocationSelect} />
                                    </div>
                                )}
                            </div>

                            <button type="submit" className="sticky-search-btn">
                                <Search size={16} />
                            </button>
                        </form>
                    )}

                    {!isScrolled ? (
                        <>
                            <nav className="main-nav">
                                <Link to="/" className="nav-link">Home</Link>
                                <Link to="/about" className="nav-link">About Us</Link>
                                <Link to="/contact" className="nav-link">Contact Us</Link>
                                <Link to="/register" className="nav-link">Register Business</Link>
                            </nav>
                            <div className="auth-buttons">
                                {user ? (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <span style={{ fontSize: '0.9rem', color: 'var(--text-color)' }}>
                                            Hi, {user.user_metadata.full_name || user.email.split('@')[0]}
                                        </span>
                                        <button onClick={handleLogout} className="btn btn-outline">Log Out</button>
                                    </div>
                                ) : (
                                    <>
                                        <Link to="/login" className="btn btn-outline">Log In</Link>
                                        <Link to="/signup" className="btn btn-primary">Sign Up</Link>
                                    </>
                                )}
                            </div>
                        </>
                    ) : (
                        <button className="hamburger-btn" onClick={() => setIsMenuOpen(true)}>
                            <Menu size={28} />
                        </button>
                    )}
                </div>
            </header>

            {/* Mobile/Sticky Drawer */}
            {isMenuOpen && (
                <div className="mobile-drawer-overlay" onClick={() => setIsMenuOpen(false)}></div>
            )}
            <div className={`mobile-drawer ${isMenuOpen ? 'open' : ''}`}>
                <div className="drawer-header">
                    <span className="logo">Menu</span>
                    <button className="hamburger-btn" onClick={() => setIsMenuOpen(false)}>
                        <X size={28} />
                    </button>
                </div>

                <div className="drawer-search">
                    <div style={{ position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
                        <input
                            type="text"
                            placeholder="What are you looking for?"
                            value={drawerSearch}
                            onChange={(e) => setDrawerSearch(e.target.value)}
                            style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #ddd' }}
                        />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <MapPin size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
                        <input
                            type="text"
                            placeholder="Location"
                            value={drawerLocation}
                            onChange={(e) => setDrawerLocation(e.target.value)}
                            style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #ddd' }}
                        />
                    </div>
                    <button className="btn btn-primary" onClick={handleDrawerSearch} style={{ width: '100%' }}>
                        Search
                    </button>
                </div>

                <nav className="drawer-nav">
                    <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
                    <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About Us</Link>
                    <Link to="/contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact Us</Link>
                    <Link to="/register" className="nav-link" onClick={() => setIsMenuOpen(false)}>Register Business</Link>
                </nav>

                <div className="drawer-auth">
                    {user ? (
                        <>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-color)', marginBottom: '0.5rem' }}>
                                Signed in as {user.user_metadata.full_name || user.email.split('@')[0]}
                            </div>
                            <button onClick={handleLogout} className="btn btn-outline" style={{ width: '100%' }}>Log Out</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-outline" style={{ width: '100%', textAlign: 'center' }} onClick={() => setIsMenuOpen(false)}>Log In</Link>
                            <Link to="/signup" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }} onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
                        </>
                    )}
                </div>
            </div>

            <main className="main-content">
                <Outlet />
            </main>
            <footer className="main-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h3>BizDir</h3>
                            <p>Connecting you with the best local businesses. Find what you need, when you need it.</p>
                        </div>
                        <div className="footer-section">
                            <h3>Quick Links</h3>
                            <ul className="footer-links">
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/about">About Us</Link></li>
                                <li><Link to="/contact">Contact Us</Link></li>
                                <li><Link to="/register">Register Business</Link></li>
                            </ul>
                        </div>
                        <div className="footer-section">
                            <h3>Contact</h3>
                            <ul className="footer-links">
                                <li><a href="mailto:info@bizdir.com">info@bizdir.com</a></li>
                                <li><a href="tel:+1234567890">+1 (234) 567-890</a></li>
                                <li>123 Business Ave, Tech City</li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        &copy; {new Date().getFullYear()} Small Business Directory. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
