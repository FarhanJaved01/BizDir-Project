import React from 'react';

const HeroSection = ({ title, subtitle, backgroundImage, children, height = '60vh' }) => {
    return (
        <div 
            className="hero-section" 
            style={{ 
                backgroundImage: `url(${backgroundImage})`,
                height: height
            }}
        >
            <div className="hero-overlay">
                <div className="hero-content container">
                    <h1 className="hero-title">{title}</h1>
                    {subtitle && <p className="hero-subtitle">{subtitle}</p>}
                    {children}
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
