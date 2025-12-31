import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchBusinesses } from '../services/api';
import { MapPin } from 'lucide-react';

const RecentBusinesses = () => {
    const [businesses, setBusinesses] = useState([]);

    useEffect(() => {
        const loadRecent = async () => {
            try {
                // Fetch all businesses (already sorted by newest on backend)
                // In a real app, we'd want a limit param, but for now we slice client-side
                const data = await fetchBusinesses();
                setBusinesses(data.slice(0, 5));
            } catch (error) {
                console.error('Failed to load recent businesses');
            }
        };
        loadRecent();
    }, []);

    if (businesses.length === 0) return null;

    return (
        <div className="recent-businesses-sidebar" style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid #eee'
        }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', borderBottom: '3px solid var(--primary-color)', paddingBottom: '0.5rem', display: 'inline-block' }}>
                Newly Registered
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {businesses.map(business => (
                    <Link key={business.id} to={`/business/${business.id}`}
                        className="hover-lift"
                        style={{
                            textDecoration: 'none',
                            color: 'inherit',
                            display: 'flex',
                            gap: '1.5rem',
                            alignItems: 'center',
                            padding: '1rem',
                            borderRadius: '0.75rem',
                            backgroundColor: '#f9fafb',
                            border: '1px solid #e5e7eb',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '0.5rem',
                            overflow: 'hidden',
                            flexShrink: 0,
                            backgroundColor: '#e0e7ff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: 'var(--shadow-sm)'
                        }}>
                            {business.image_url ? (
                                <img src={business.image_url} alt={business.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <span style={{ fontWeight: 'bold', color: 'var(--primary-color)', fontSize: '1.5rem' }}>{business.name.charAt(0)}</span>
                            )}
                        </div>
                        <div style={{ flex: 1 }}>
                            <h4 style={{ fontSize: '1.1rem', margin: '0 0 0.5rem 0', color: 'var(--text-color)', fontWeight: '600' }}>{business.name}</h4>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                <MapPin size={14} /> {business.location}
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default RecentBusinesses;
