import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchBusinesses } from '../services/api';
import { Star, MapPin } from 'lucide-react';

const HomeVariant2 = () => {
    const [businesses, setBusinesses] = useState([]);

    useEffect(() => {
        const loadBusinesses = async () => {
            try {
                const data = await fetchBusinesses();
                setBusinesses(data);
            } catch (error) {
                console.error('Failed to load businesses');
            }
        };
        loadBusinesses();
    }, []);

    return (
        <div className="variant-2-page">
            {/* Hero */}
            <section className="v2-hero">
                <div className="container v2-hero-inner">
                    <h1 className="v2-title">DISCOVER <br /> EXCELLENCE</h1>
                    <p className="v2-subtitle">The premium directory for elite local businesses.</p>
                    <Link to="/register" className="v2-cta-btn">Join the Network</Link>
                </div>
            </section>

            {/* Content */}
            <section className="v2-content container">
                <div className="v2-header">
                    <h2>Latest Additions</h2>
                    <div className="v2-line"></div>
                </div>

                <div className="v2-list">
                    {businesses.map((business) => (
                        <div key={business.id} className="v2-item">
                            <div className="v2-item-left">
                                <div className="v2-icon-box">
                                    <Star size={24} color="#ffd700" />
                                </div>
                            </div>
                            <div className="v2-item-center">
                                <h3>{business.name}</h3>
                                <p className="v2-category">{business.category}</p>
                                <p className="v2-desc">{business.description}</p>
                            </div>
                            <div className="v2-item-right">
                                <div className="v2-location">
                                    <MapPin size={16} /> {business.location}
                                </div>
                                <Link to={`/business/${business.id}`} className="v2-view-btn">
                                    Explore
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomeVariant2;
