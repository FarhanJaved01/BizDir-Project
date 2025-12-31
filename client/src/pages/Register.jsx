import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerBusiness } from '../services/api';
import { supabase } from '../services/supabaseClient';
import LocationPicker from '../components/LocationPicker';
import HeroSection from '../components/HeroSection';
import heroImage from '../assets/images/hero_register.png';
import { Upload, X } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const [selectedLocation, setSelectedLocation] = useState({ lat: 31.5204, lng: 74.3587 }); // Default to Lahore, Pakistan
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [useManualLocation, setUseManualLocation] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        category: '',
        location: '',
        opening_time: '',
        closing_time: '',
        contact_info: '',
        website: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLocationSelect = (latlng) => {
        setSelectedLocation(latlng);
        const locationString = `${latlng.lat.toFixed(6)}, ${latlng.lng.toFixed(6)}`;
        setFormData({ ...formData, location: locationString });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setImageFile(null);
        setImagePreview(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);
        try {
            let imageUrl = null;

            // Upload image to Supabase Storage if selected
            if (imageFile) {
                const fileExt = imageFile.name.split('.').pop();
                const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
                const { data: uploadData, error: uploadError } = await supabase.storage
                    .from('images')
                    .upload(fileName, imageFile);

                if (uploadError) throw uploadError;

                // Get public URL
                const { data: { publicUrl } } = supabase.storage
                    .from('images')
                    .getPublicUrl(fileName);

                imageUrl = publicUrl;
            }

            const businessData = {
                ...formData,
                image_url: imageUrl
            };
            await registerBusiness(businessData);
            alert('Business registered successfully!');
            navigate('/');
        } catch (error) {
            console.error('Error registering business:', error);
            alert('Failed to register business: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div>
            <HeroSection
                title="Register Your Business"
                subtitle="Join our network and reach more customers today."
                backgroundImage={heroImage}
                height="50vh"
            />
            <div className="container" style={{ marginTop: '-4rem', position: 'relative', zIndex: 10, marginBottom: '4rem' }}>
                <div className="form-container">
                    <form onSubmit={handleSubmit}>
                        {/* Image Upload Section - AT THE TOP */}
                        <div className="form-group">
                            <label>Business Image (Optional)</label>
                            {!imagePreview ? (
                                <div style={{
                                    border: '2px dashed var(--glass-border)',
                                    borderRadius: '0.5rem',
                                    padding: '2rem',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    background: 'var(--glass-bg)'
                                }}>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        style={{ display: 'none' }}
                                        id="image-upload"
                                    />
                                    <label htmlFor="image-upload" style={{ cursor: 'pointer', display: 'block' }}>
                                        <Upload size={32} style={{ margin: '0 auto 1rem', display: 'block', color: 'var(--primary-color)' }} />
                                        <p>Click to upload business image</p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>PNG, JPG up to 5MB</p>
                                    </label>
                                </div>
                            ) : (
                                <div style={{ position: 'relative', borderRadius: '0.5rem', overflow: 'hidden' }}>
                                    <img src={imagePreview} alt="Preview" style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }} />
                                    <button
                                        type="button"
                                        onClick={removeImage}
                                        style={{
                                            position: 'absolute',
                                            top: '0.5rem',
                                            right: '0.5rem',
                                            background: 'rgba(0,0,0,0.7)',
                                            border: 'none',
                                            borderRadius: '50%',
                                            width: '32px',
                                            height: '32px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            color: 'white'
                                        }}
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="form-group">
                            <label>Business Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="4"
                            />
                        </div>
                        <div className="form-group">
                            <label>Category</label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                placeholder="e.g., Shoes, Saloon"
                            />
                        </div>

                        {/* Location Section with Toggle */}
                        <div className="form-group">
                            <label>Location</label>
                            <div style={{
                                marginBottom: '1rem',
                                padding: '0.75rem 1rem',
                                background: 'var(--glass-bg)',
                                borderRadius: '0.5rem',
                                border: '1px solid var(--glass-border)'
                            }}>
                                <label style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    fontSize: '0.9rem',
                                    cursor: 'pointer',
                                    userSelect: 'none',
                                    margin: 0
                                }}>
                                    <input
                                        type="checkbox"
                                        checked={useManualLocation}
                                        onChange={(e) => {
                                            setUseManualLocation(e.target.checked);
                                            if (!e.target.checked) {
                                                setFormData({ ...formData, location: '' });
                                            }
                                        }}
                                        style={{ cursor: 'pointer' }}
                                    />
                                    <span style={{ whiteSpace: 'nowrap', fontWeight: '500' }}>Enter location manually</span>
                                </label>
                            </div>

                            {useManualLocation ? (
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="Enter your business address or location"
                                    required
                                />
                            ) : (
                                <>
                                    <LocationPicker onLocationSelect={handleLocationSelect} />
                                    {formData.location && (
                                        <p style={{
                                            fontSize: '0.85rem',
                                            color: 'var(--primary-color)',
                                            marginTop: '0.75rem',
                                            padding: '0.5rem',
                                            background: 'rgba(99, 102, 241, 0.1)',
                                            borderRadius: '0.25rem'
                                        }}>
                                            📍 Selected: {formData.location}
                                        </p>
                                    )}
                                </>
                            )}
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Opening Time</label>
                                <input
                                    type="time"
                                    name="opening_time"
                                    value={formData.opening_time}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>Closing Time</label>
                                <input
                                    type="time"
                                    name="closing_time"
                                    value={formData.closing_time}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Contact Info</label>
                            <input
                                type="text"
                                name="contact_info"
                                value={formData.contact_info}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Website Link (Optional)</label>
                            <input
                                type="url"
                                name="website"
                                value={formData.website}
                                onChange={handleChange}
                                placeholder="https://example.com"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={uploading}>
                            {uploading ? 'Uploading...' : 'Register Business'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
