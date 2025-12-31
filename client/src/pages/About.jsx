import React from 'react';
import HeroSection from '../components/HeroSection';
import heroImage from '../assets/images/hero_about.png';

const About = () => {
    return (
        <div>
            <HeroSection
                title="About Us"
                subtitle="We are dedicated to connecting local communities with the best small businesses."
                backgroundImage={heroImage}
                height="50vh"
            />
            <div className="container" style={{ padding: '4rem 1rem' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h2>Our Mission</h2>
                    <p style={{ lineHeight: '1.8', color: 'var(--text-light)', marginBottom: '2rem' }}>
                        At BizDir, we believe that small businesses are the heartbeat of every community.
                        Our mission is to provide a platform where local entrepreneurs can showcase their
                        services and where customers can easily find trusted businesses in their area.
                    </p>
                    <h2>Our Story</h2>
                    <p style={{ lineHeight: '1.8', color: 'var(--text-light)' }}>
                        Founded in 2024, we started with a simple idea: make it easier for people to support local.
                        What began as a small directory has grown into a comprehensive platform helping thousands
                        of businesses grow and thrive.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
