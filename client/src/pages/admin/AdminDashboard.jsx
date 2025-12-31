import React, { useEffect, useState } from 'react';
import { fetchBusinesses } from '../../services/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalBusinesses: 0,
        totalUsers: 0 // Mocked for now as we don't have a public user count endpoint yet
    });

    useEffect(() => {
        const loadStats = async () => {
            try {
                const businesses = await fetchBusinesses();
                setStats(prev => ({ ...prev, totalBusinesses: businesses.length }));
            } catch (error) {
                console.error('Failed to load stats');
            }
        };
        loadStats();
    }, []);

    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '2rem', color: '#111827' }}>Dashboard</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>Total Businesses</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)', margin: 0 }}>{stats.totalBusinesses}</p>
                </div>

                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>Total Users</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981', margin: 0 }}>--</p>
                    <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>User count requires admin API access</p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
