import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchBusinesses } from '../services/api';
import { Grid, List, Search, MapPin } from 'lucide-react';
import LocationPicker from '../components/LocationPicker';

const HomeVariant3 = () => {
    const [businesses, setBusinesses] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showLocationPicker, setShowLocationPicker] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState(null);

    const loadBusinesses = async (params = {}) => {
        try {
            const data = await fetchBusinesses(params);
            setBusinesses(data);
        } catch (error) {
            console.error('Failed to load businesses');
        }
    };

    useEffect(() => {
        loadBusinesses();
    }, []);

    const handleSearch = () => {
        const params = {};
        if (searchQuery) params.search = searchQuery;
        if (selectedLocation) {
            params.lat = selectedLocation.lat;
            params.lng = selectedLocation.lng;
        }
        loadBusinesses(params);
        setShowLocationPicker(false);
    };

    const handleLocationSelect = (latlng) => {
        setSelectedLocation(latlng);
    };

    const handleCategoryClick = (category) => {
        const newQuery = searchQuery === category ? '' : category;
        setSearchQuery(newQuery);

        const params = {};
        if (newQuery) params.search = newQuery;
        if (selectedLocation) {
            params.lat = selectedLocation.lat;
            params.lng = selectedLocation.lng;
        }
        loadBusinesses(params);
    };

    return (
        <div className="variant-3-page">
            {/* Top Bar */}
            <div className="v3-top-bar">
                <div className="container flex justify-between items-center">
                    <span>Welcome to the Yellow Pages Community</span>
                    <div className="v3-auth-links">
                        <Link to="/register">Register Business</Link>
                    </div>
                </div>
            </div>

            {/* Search Header */}
            <header className="v3-header container">
                <div className="v3-logo">BizDirectory</div>
                <div className="v3-search-bar" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input
                        type="text"
                        placeholder="Keyword..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <div style={{ position: 'relative' }}>
                        <button
                            type="button"
                            onClick={() => setShowLocationPicker(!showLocationPicker)}
                            style={{
                                background: 'white',
                                border: '1px solid #ddd',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.25rem',
                                height: '100%'
                            }}
                        >
                            <MapPin size={16} />
                            {selectedLocation ? 'Location Set' : 'Location'}
                        </button>
                        {showLocationPicker && (
                            <div style={{
                                position: 'absolute',
                                top: '100%',
                                right: 0,
                                marginTop: '0.5rem',
                                background: 'white',
                                padding: '1rem',
                                borderRadius: '0.5rem',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                color: 'black',
                                width: '300px',
                                zIndex: 100
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h4 style={{ margin: 0, fontSize: '1rem' }}>Select Location</h4>
                                    <button onClick={() => setShowLocationPicker(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
                                </div>
                                <LocationPicker onLocationSelect={handleLocationSelect} />
                            </div>
                        )}
                    </div>
                    <button onClick={handleSearch}><Search size={18} /></button>
                </div>
            </header>

            {/* Main Grid */}
            <main className="container v3-main">
                <div className="v3-sidebar">
                    <h3>Categories</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {['Automotive', 'Beauty & Spa', 'Home Services', 'Restaurants', 'Shopping', 'Saloon', 'Shoes'].map((cat) => (
                            <li
                                key={cat}
                                onClick={() => handleCategoryClick(cat)}
                                style={{
                                    padding: '0.5rem 0',
                                    cursor: 'pointer',
                                    color: searchQuery === cat ? 'var(--primary-color)' : 'inherit',
                                    fontWeight: searchQuery === cat ? 'bold' : 'normal',
                                    borderBottom: '1px solid #eee'
                                }}
                            >
                                {cat}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="v3-content">
                    <h2 className="v3-section-head">Featured Listings</h2>

                    {businesses.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-light)' }}>
                            {selectedLocation ? (
                                <p style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>
                                    We are sorry to provide this service on that location.
                                </p>
                            ) : (
                                <p>No businesses found.</p>
                            )}
                        </div>
                    ) : (
                        <div className="v3-grid">
                            {businesses.map((business) => (
                                <div key={business.id} className="v3-card">
                                    <div className="v3-card-header">
                                        <h4>{business.name}</h4>
                                        <span className="v3-badge">{business.category}</span>
                                    </div>
                                    <div className="v3-card-body">
                                        <p>{business.description}</p>
                                        <div className="v3-info-row">
                                            <strong>Open:</strong> {business.opening_time}
                                        </div>
                                        <div className="v3-info-row">
                                            <strong>Loc:</strong> {business.location}
                                        </div>
                                    </div>
                                    <div className="v3-card-footer">
                                        <Link to={`/business/${business.id}`}>View Details</Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default HomeVariant3;
