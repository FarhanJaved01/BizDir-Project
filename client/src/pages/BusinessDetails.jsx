import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchBusinessById } from '../services/api';
import { MapPin, Clock, Phone, Mail, Star, ArrowLeft, ExternalLink } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const BusinessDetails = () => {
    const { id } = useParams();
    const [business, setBusiness] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadBusiness = async () => {
            try {
                const data = await fetchBusinessById(id);
                setBusiness(data);
            } catch (error) {
                console.error('Failed to load business details');
            } finally {
                setLoading(false);
            }
        };
        loadBusiness();
    }, [id]);

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '60vh',
                fontSize: '1.2rem',
                color: 'var(--text-light)'
            }}>
                Loading...
            </div>
        );
    }

    if (!business) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <h2>Business not found</h2>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    <ArrowLeft size={16} /> Back to Home
                </Link>
            </div>
        );
    }

    // Parse location coordinates if available
    let coordinates = null;
    if (business.location && business.location.includes(',')) {
        const [lat, lng] = business.location.split(',').map(coord => parseFloat(coord.trim()));
        if (!isNaN(lat) && !isNaN(lng)) {
            coordinates = [lat, lng];
        }
    }

    return (
        <div className="business-details-page">
            {/* Hero Section with Business Image */}
            <div style={{
                position: 'relative',
                height: '400px',
                background: business.image_url
                    ? `url(${business.image_url})`
                    : 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'flex-end',
                marginBottom: '2rem'
            }}>
                {/* Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))'
                }}></div>

                {/* Content */}
                <div className="container" style={{ position: 'relative', zIndex: 1, paddingBottom: '2rem' }}>
                    <Link to="/" className="btn btn-outline" style={{
                        marginBottom: '1rem',
                        background: 'rgba(255,255,255,0.2)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.3)',
                        color: 'white'
                    }}>
                        <ArrowLeft size={16} /> Back to Home
                    </Link>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                        <span style={{
                            background: 'var(--primary-color)',
                            color: 'white',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '1rem',
                            fontSize: '0.85rem',
                            fontWeight: '500'
                        }}>
                            {business.category || 'Business'}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} size={18} fill="gold" color="gold" />
                            ))}
                            <span style={{ color: 'white', marginLeft: '0.5rem', fontSize: '0.9rem' }}>(5.0)</span>
                        </div>
                    </div>
                    <h1 style={{
                        fontSize: '2.5rem',
                        color: 'white',
                        marginBottom: '0.5rem',
                        textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                    }}>
                        {business.name}
                    </h1>
                    <p style={{
                        color: 'rgba(255,255,255,0.9)',
                        fontSize: '1.1rem',
                        maxWidth: '600px'
                    }}>
                        {business.description}
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="container" style={{ marginBottom: '4rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                    {/* Left Column - Details */}
                    <div>
                        {/* Quick Info Cards */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '1rem',
                            marginBottom: '2rem'
                        }}>
                            <div style={{
                                background: 'var(--white)',
                                padding: '1.5rem',
                                borderRadius: '0.75rem',
                                boxShadow: 'var(--shadow-sm)',
                                border: '1px solid var(--glass-border)'
                            }}>
                                <Clock size={24} color="var(--primary-color)" style={{ marginBottom: '0.5rem' }} />
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>Hours</div>
                                <div style={{ fontWeight: '600', color: 'var(--text-color)' }}>
                                    {business.opening_time} - {business.closing_time}
                                </div>
                                <div style={{ fontSize: '0.85rem', color: 'green', marginTop: '0.25rem' }}>● Open Now</div>
                            </div>

                            <div style={{
                                background: 'var(--white)',
                                padding: '1.5rem',
                                borderRadius: '0.75rem',
                                boxShadow: 'var(--shadow-sm)',
                                border: '1px solid var(--glass-border)'
                            }}>
                                <MapPin size={24} color="var(--primary-color)" style={{ marginBottom: '0.5rem' }} />
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>Location</div>
                                <div style={{ fontWeight: '600', color: 'var(--text-color)', fontSize: '0.9rem' }}>
                                    {business.location}
                                </div>
                            </div>

                            <div style={{
                                background: 'var(--white)',
                                padding: '1.5rem',
                                borderRadius: '0.75rem',
                                boxShadow: 'var(--shadow-sm)',
                                border: '1px solid var(--glass-border)'
                            }}>
                                <Phone size={24} color="var(--primary-color)" style={{ marginBottom: '0.5rem' }} />
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>Contact</div>
                                <div style={{ fontWeight: '600', color: 'var(--text-color)' }}>
                                    {business.contact_info || 'Not provided'}
                                </div>
                            </div>
                        </div>

                        {/* About Section */}
                        <div style={{
                            background: 'var(--white)',
                            padding: '2rem',
                            borderRadius: '0.75rem',
                            boxShadow: 'var(--shadow-sm)',
                            marginBottom: '2rem'
                        }}>
                            <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>About This Business</h2>
                            <p style={{ color: 'var(--text-light)', lineHeight: '1.8' }}>
                                {business.description || 'No additional information available.'}
                            </p>
                        </div>

                        {/* Map Section */}
                        {coordinates && (
                            <div style={{
                                background: 'var(--white)',
                                padding: '2rem',
                                borderRadius: '0.75rem',
                                boxShadow: 'var(--shadow-sm)'
                            }}>
                                <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Location on Map</h2>
                                <div style={{ height: '400px', borderRadius: '0.5rem', overflow: 'hidden' }}>
                                    <MapContainer
                                        center={coordinates}
                                        zoom={15}
                                        style={{ height: '100%', width: '100%' }}
                                    >
                                        <TileLayer
                                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                        />
                                        <Marker position={coordinates}>
                                            <Popup>{business.name}</Popup>
                                        </Marker>
                                    </MapContainer>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Sidebar */}
                    <div>
                        {/* Contact Card */}
                        <div style={{
                            background: 'var(--white)',
                            padding: '2rem',
                            borderRadius: '0.75rem',
                            boxShadow: 'var(--shadow-md)',
                            border: '2px solid var(--primary-color)',
                            marginBottom: '1.5rem',
                            position: 'sticky',
                            top: '2rem'
                        }}>
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Get in Touch</h3>

                            {business.contact_info && (
                                <a
                                    href={`tel:${business.contact_info}`}
                                    className="btn btn-primary"
                                    style={{ width: '100%', marginBottom: '1rem', textAlign: 'center' }}
                                >
                                    <Phone size={18} /> Call Now
                                </a>
                            )}

                            <button
                                className="btn btn-outline"
                                style={{ width: '100%', marginBottom: '1rem' }}
                            >
                                <Mail size={18} /> Send Message
                            </button>

                            {coordinates && (
                                <a
                                    href={`https://www.google.com/maps?q=${coordinates[0]},${coordinates[1]}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-outline"
                                    style={{ width: '100%' }}
                                >
                                    <ExternalLink size={18} /> Get Directions
                                </a>
                            )}
                        </div>

                        {/* Business Hours Card */}
                        <div style={{
                            background: 'var(--white)',
                            padding: '1.5rem',
                            borderRadius: '0.75rem',
                            boxShadow: 'var(--shadow-sm)'
                        }}>
                            <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Business Hours</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                                    <div key={day} style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        paddingBottom: '0.75rem',
                                        borderBottom: '1px solid var(--glass-border)'
                                    }}>
                                        <span style={{ fontWeight: '500' }}>{day}</span>
                                        <span style={{ color: 'var(--text-light)' }}>
                                            {day === 'Sunday' ? 'Closed' : `${business.opening_time} - ${business.closing_time}`}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BusinessDetails;
