import React, { useEffect, useState } from 'react';
import { fetchBusinesses } from '../../services/api';
import { Edit, Trash2, Search, Star } from 'lucide-react';

const AdminBusinesses = () => {
    const [businesses, setBusinesses] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const loadBusinesses = async () => {
        setLoading(true);
        try {
            const data = await fetchBusinesses({ search });
            setBusinesses(data);
        } catch (error) {
            console.error('Failed to load businesses');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBusinesses();
    }, [search]);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this business?')) return;

        try {
            const response = await fetch(`http://localhost:5000/api/admin/businesses/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                setBusinesses(businesses.filter(b => b.id !== id));
            } else {
                alert('Failed to delete business');
            }
        } catch (error) {
            console.error('Delete error:', error);
            alert('Error deleting business');
        }
    };

    const [editingBusiness, setEditingBusiness] = useState(null);

    const handleEditClick = (business) => {
        setEditingBusiness({ ...business });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:5000/api/admin/businesses/${editingBusiness.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editingBusiness)
            });

            if (response.ok) {
                setBusinesses(businesses.map(b => b.id === editingBusiness.id ? editingBusiness : b));
                setEditingBusiness(null);
            } else {
                alert('Failed to update business');
            }
        } catch (error) {
            console.error('Update error:', error);
            alert('Error updating business');
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#111827', margin: 0 }}>Businesses</h1>
                <div style={{ position: 'relative' }}>
                    <Search size={20} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                    <input
                        type="text"
                        placeholder="Search businesses..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{
                            padding: '0.5rem 0.5rem 0.5rem 2.5rem',
                            borderRadius: '0.5rem',
                            border: '1px solid #d1d5db',
                            width: '300px'
                        }}
                    />
                </div>
            </div>

            <div style={{ background: 'white', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                        <tr>
                            <th style={{ padding: '1rem', fontWeight: '600', color: '#4b5563' }}>Name</th>
                            <th style={{ padding: '1rem', fontWeight: '600', color: '#4b5563' }}>Category</th>
                            <th style={{ padding: '1rem', fontWeight: '600', color: '#4b5563' }}>Location</th>
                            <th style={{ padding: '1rem', fontWeight: '600', color: '#4b5563' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>Loading...</td>
                            </tr>
                        ) : businesses.length === 0 ? (
                            <tr>
                                <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>No businesses found</td>
                            </tr>
                        ) : (
                            businesses.map((business) => (
                                <tr key={business.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ fontWeight: '500', color: '#111827' }}>{business.name}</div>
                                        <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>{business.contact_info}</div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            background: '#e0e7ff',
                                            color: '#4f46e5',
                                            borderRadius: '9999px',
                                            fontSize: '0.875rem',
                                            fontWeight: '500'
                                        }}>
                                            {business.category}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem', color: '#4b5563' }}>{business.location}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => handleToggleFeatured(business)}
                                                style={{
                                                    padding: '0.5rem',
                                                    borderRadius: '0.375rem',
                                                    border: `1px solid ${business.is_featured ? '#fbbf24' : '#d1d5db'}`,
                                                    background: business.is_featured ? '#fffbeb' : 'white',
                                                    cursor: 'pointer',
                                                    color: business.is_featured ? '#d97706' : '#9ca3af'
                                                }}
                                                title={business.is_featured ? "Unfeature" : "Feature"}
                                            >
                                                <Star size={16} fill={business.is_featured ? "currentColor" : "none"} />
                                            </button>
                                            <button
                                                onClick={() => handleEditClick(business)}
                                                style={{ padding: '0.5rem', borderRadius: '0.375rem', border: '1px solid #d1d5db', background: 'white', cursor: 'pointer', color: '#4b5563' }}
                                                title="Edit"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(business.id)}
                                                style={{ padding: '0.5rem', borderRadius: '0.375rem', border: '1px solid #fee2e2', background: '#fee2e2', cursor: 'pointer', color: '#ef4444' }}
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Edit Modal */}
            {editingBusiness && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 50
                }}>
                    <div style={{ background: 'white', padding: '2rem', borderRadius: '0.5rem', width: '500px', maxWidth: '90%' }}>
                        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>Edit Business</h2>
                        <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <input
                                type="text"
                                placeholder="Name"
                                value={editingBusiness.name}
                                onChange={(e) => setEditingBusiness({ ...editingBusiness, name: e.target.value })}
                                style={{ padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.375rem' }}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Category"
                                value={editingBusiness.category}
                                onChange={(e) => setEditingBusiness({ ...editingBusiness, category: e.target.value })}
                                style={{ padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.375rem' }}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Location"
                                value={editingBusiness.location}
                                onChange={(e) => setEditingBusiness({ ...editingBusiness, location: e.target.value })}
                                style={{ padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.375rem' }}
                            />
                            <input
                                type="text"
                                placeholder="Contact Info"
                                value={editingBusiness.contact_info}
                                onChange={(e) => setEditingBusiness({ ...editingBusiness, contact_info: e.target.value })}
                                style={{ padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.375rem' }}
                            />
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button
                                    type="button"
                                    onClick={() => setEditingBusiness(null)}
                                    style={{ flex: 1, padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.375rem', background: 'white', cursor: 'pointer' }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    style={{ flex: 1, padding: '0.75rem', border: 'none', borderRadius: '0.375rem', background: 'var(--primary-color)', color: 'white', cursor: 'pointer' }}
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminBusinesses;
