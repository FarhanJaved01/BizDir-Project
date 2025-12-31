import React from 'react';

const logos = [
    { name: 'KFC', color: '#f40027' },
    { name: 'McDonalds', color: '#ffc72c' },
    { name: 'Cheezious', color: '#fbbf24' },
    { name: 'Ranchers', color: '#1f2937' },
    { name: 'Nike', color: '#000000' },
    { name: 'Adidas', color: '#000000' },
    { name: 'Sana Safinaz', color: '#d946ef' },
    { name: 'J.', color: '#000000' },
    { name: 'Limelight', color: '#10b981' },
    { name: 'Toni & Guy', color: '#000000' },
    { name: 'Depilex', color: '#ec4899' },
    { name: 'Subway', color: '#22c55e' },
    { name: 'Pizza Hut', color: '#ef4444' },
    { name: 'Dominos', color: '#2563eb' },
    { name: 'Bata', color: '#dc2626' },
    { name: 'Service', color: '#ea580c' },
];

const LogoCarousel = () => {
    return (
        <div className="logo-carousel-section">
            <div className="container">
                <h3 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--text-light)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Trusted by Top Brands</h3>
            </div>
            <div className="logo-carousel-container">
                <div className="logo-carousel-track">
                    {/* Double the logos for seamless loop */}
                    {[...logos, ...logos].map((logo, index) => (
                        <div key={index} className="logo-item">
                            <div
                                className="logo-box"
                                style={{
                                    color: logo.color,
                                    borderColor: logo.color
                                }}
                            >
                                {logo.name}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LogoCarousel;
