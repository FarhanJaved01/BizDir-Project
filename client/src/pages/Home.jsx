import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { fetchBusinesses } from '../services/api';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import LocationPicker from '../components/LocationPicker';
import LogoCarousel from '../components/LogoCarousel';
import PromoSection from '../components/PromoSection';
import Newsletter from '../components/Newsletter';
import RecentBusinesses from '../components/RecentBusinesses';
import heroImage from '../assets/images/hero_home.png';

const Home = () => {
    const [businesses, setBusinesses] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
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

    // Initial load and URL param sync
    useEffect(() => {
        const query = searchParams.get('search');
        const lat = searchParams.get('lat');
        const lng = searchParams.get('lng');

        const params = {};
        if (query) {
            setSearchQuery(query);
            params.search = query;
        } else {
            setSearchQuery('');
        }

        if (lat && lng) {
            const location = { lat: parseFloat(lat), lng: parseFloat(lng) };
            setSelectedLocation(location);
            params.lat = lat;
            params.lng = lng;
        } else {
            setSelectedLocation(null);
        }

        loadBusinesses(params);
    }, [searchParams]);

    const handleSearch = () => {
        const params = {};
        if (searchQuery) params.search = searchQuery;
        if (selectedLocation) {
            params.lat = selectedLocation.lat;
            params.lng = selectedLocation.lng;
        }

        // Update URL params to reflect search
        if (searchQuery) {
            setSearchParams({ search: searchQuery });
        } else {
            setSearchParams({});
        }

        loadBusinesses(params);
        setShowLocationPicker(false);
    };

    const handleLocationSelect = (latlng) => {
        if (typeof latlng === 'string') {
            const [lat, lng] = latlng.split(',').map(s => parseFloat(s.trim()));
            setSelectedLocation({ lat, lng });
        } else {
            setSelectedLocation(latlng);
        }
    };

    const handleCategoryClick = (category) => {
        const newQuery = searchQuery === category ? '' : category;
        setSearchQuery(newQuery);

        // Update URL
        if (newQuery) {
            setSearchParams({ search: newQuery });
        } else {
            setSearchParams({});
        }

        const params = {};
        if (newQuery) params.search = newQuery;
        if (selectedLocation) {
            params.lat = selectedLocation.lat;
            params.lng = selectedLocation.lng;
        }
        loadBusinesses(params);
    };

    return (
        <div className="home-page">
            {/* Hero Section */}
            <HeroSection
                title="Find Your Local Community"
                subtitle="Connect with trusted small businesses in your area. From salons to shoe stores, we have it all."
                backgroundImage={heroImage}
            >
                <div className="search-container" style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <div className="search-box" style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <input
                            type="text"
                            placeholder="What are you looking for?"
                            className="search-input"
                            style={{ padding: '0.75rem', borderRadius: '0.5rem', border: 'none', width: '300px' }}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button
                            className="btn btn-secondary"
                            onClick={() => setShowLocationPicker(!showLocationPicker)}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--white)', color: 'var(--text-color)' }}
                        >
                            <MapPin size={18} />
                            {selectedLocation ? 'Location Selected' : 'Select Location'}
                        </button>
                        <button className="btn btn-primary" onClick={handleSearch}>Search</button>
                    </div>

                    {showLocationPicker && (
                        <div style={{
                            background: 'white',
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            width: '100%',
                            maxWidth: '600px',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <h4 style={{ margin: 0 }}>Select Location</h4>
                                <button onClick={() => setShowLocationPicker(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
                            </div>
                            <LocationPicker onLocationSelect={handleLocationSelect} />
                            {selectedLocation && (
                                <p style={{ fontSize: '0.875rem', color: 'green', marginTop: '0.5rem' }}>
                                    Location selected! Click Search to find businesses nearby.
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </HeroSection>

            {/* Logo Carousel */}
            <LogoCarousel />

            {/* Promo Section (Manage Listing & Q&A) */}
            <PromoSection />

            {/* Main Content Area (Featured Businesses + Sidebar) */}
            <section className="section section-bg" style={{ paddingBottom: '4rem', paddingTop: '4rem' }}>
                <div className="container">
                    <div className="home-layout" style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>

                        {/* Main Column: Featured Businesses & Categories */}
                        <div className="main-content" style={{ flex: '3', minWidth: '300px' }}>

                            {/* Featured Categories */}
                            <div style={{ marginBottom: '3rem' }}>
                                <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Popular Categories</h2>
                                <div className="categories" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                    {['Saloon', 'Shoes', 'Restaurant', 'Services'].map((cat) => (
                                        <div
                                            key={cat}
                                            className="category-card"
                                            onClick={() => handleCategoryClick(cat)}
                                            style={{
                                                padding: '0.75rem 1.5rem',
                                                background: searchQuery === cat ? 'var(--primary-color)' : 'var(--white)',
                                                color: searchQuery === cat ? 'white' : 'var(--primary-color)',
                                                borderRadius: '2rem',
                                                boxShadow: 'var(--shadow-sm)',
                                                cursor: 'pointer',
                                                fontWeight: '500',
                                                transition: 'all 0.3s ease',
                                                fontSize: '0.9rem'
                                            }}
                                        >
                                            <span>{cat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Featured Businesses List */}
                            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>Featured Businesses</h2>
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
                                <div className="business-grid">
                                    {businesses.map((business) => (
                                        <div key={business.id} className="business-card">
                                            <div className="card-image" style={{
                                                height: '200px',
                                                backgroundImage: business.image_url
                                                    ? `url(${business.image_url})`
                                                    : 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
                                                backgroundSize: 'cover',
                                                backgroundPosition: 'center',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}>
                                                {!business.image_url && (
                                                    <div style={{
                                                        fontSize: '3rem',
                                                        color: 'white',
                                                        fontWeight: 'bold'
                                                    }}>
                                                        {business.name.charAt(0).toUpperCase()}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="business-card-content">
                                                <span className="business-category">{business.category}</span>
                                                <h3 className="card-title" style={{ fontSize: '1.25rem', margin: '0.5rem 0' }}>{business.name}</h3>
                                                <p className="card-desc" style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>{business.description}</p>
                                                <div className="card-meta" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-light)', marginBottom: '1rem' }}>
                                                    <div className="meta-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        <MapPin size={14} /> {business.location}
                                                    </div>
                                                    <div className="meta-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        <Clock size={14} /> {business.opening_time} - {business.closing_time}
                                                    </div>
                                                </div>
                                                <Link to={`/business/${business.id}`} className="btn btn-outline" style={{ width: '100%', textAlign: 'center' }}>
                                                    View Profile <ArrowRight size={16} style={{ verticalAlign: 'middle', marginLeft: '0.25rem' }} />
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Sidebar Column */}
                        <div className="sidebar" style={{ flex: '1.5', minWidth: '350px' }}>
                            <RecentBusinesses />
                        </div>

                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <Newsletter />
        </div>
    );
};

export default Home;
