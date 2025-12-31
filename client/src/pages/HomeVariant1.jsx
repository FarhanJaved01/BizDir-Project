import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchBusinesses } from '../services/api';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import LocationPicker from '../components/LocationPicker';

const HomeVariant1 = () => {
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
        <div className="variant-1-page">
            {/* Hero Section */}
            <section className="v1-hero">
                <div className="container">
                    <div className="v1-hero-content">
                        <h1 className="v1-title">Find Your Local <span className="highlight">Community</span></h1>
                        <p className="v1-subtitle">Connect with trusted small businesses in your area. From salons to shoe stores, we have it all.</p>
                        <div className="v1-search-box" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: 'white', padding: '0.5rem', borderRadius: '0.5rem' }}>
                            <input
                                type="text"
                                placeholder="What are you looking for?"
                                className="v1-search-input"
                                style={{ border: 'none', outline: 'none', padding: '0.5rem', flex: 1 }}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button
                                type="button"
                                onClick={() => setShowLocationPicker(!showLocationPicker)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.25rem',
                                    color: selectedLocation ? 'var(--primary-color)' : 'gray',
                                    padding: '0.5rem'
                                }}
                            >
                                <MapPin size={18} />
                                {selectedLocation ? 'Location Set' : 'Location'}
                            </button>
                            <button className="v1-search-btn" onClick={handleSearch}>Search</button>
                        </div>
                        {showLocationPicker && (
                            <div style={{
                                marginTop: '1rem',
                                background: 'white',
                                padding: '1rem',
                                borderRadius: '0.5rem',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                color: 'black'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h4 style={{ margin: 0, fontSize: '1rem' }}>Select Location</h4>
                                    <button onClick={() => setShowLocationPicker(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
                                </div>
                                <LocationPicker onLocationSelect={handleLocationSelect} />
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="v1-section container">
                <h2 className="v1-section-title">Popular Categories</h2>
                <div className="v1-categories">
                    {['Saloon', 'Shoes', 'Restaurant', 'Services'].map((cat) => (
                        <div
                            key={cat}
                            className="v1-category-card"
                            onClick={() => handleCategoryClick(cat)}
                            style={{
                                cursor: 'pointer',
                                background: searchQuery === cat ? 'var(--primary-color)' : 'white',
                                color: searchQuery === cat ? 'white' : 'inherit',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <span>{cat}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Business List */}
            <section className="v1-section container bg-gray-50">
                <h2 className="v1-section-title">Featured Businesses</h2>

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
                    <div className="v1-grid">
                        {businesses.map((business) => (
                            <div key={business.id} className="v1-card">
                                <div className="v1-card-image"></div>
                                <div className="v1-card-body">
                                    <span className="v1-card-category">{business.category}</span>
                                    <h3 className="v1-card-title">{business.name}</h3>
                                    <p className="v1-card-desc">{business.description}</p>
                                    <div className="v1-card-meta">
                                        <div className="flex items-center gap-1">
                                            <MapPin size={14} /> {business.location}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock size={14} /> {business.opening_time}
                                        </div>
                                    </div>
                                    <Link to={`/business/${business.id}`} className="v1-card-link">
                                        View Profile <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default HomeVariant1;
