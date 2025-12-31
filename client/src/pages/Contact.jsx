import React from 'react';
import HeroSection from '../components/HeroSection';
import heroImage from '../assets/images/hero_contact.png';

const Contact = () => {
    return (
        <div>
            <HeroSection
                title="Contact Us"
                subtitle="Have questions? We'd love to hear from you."
                backgroundImage={heroImage}
                height="50vh"
            />
            <div className="container" style={{ padding: '4rem 1rem' }}>
                <div className="form-container">
                    <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Get in Touch</h2>
                    <form>
                        <div className="form-group">
                            <label>Name</label>
                            <input type="text" placeholder="Your Name" />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" placeholder="your@email.com" />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea rows="5" placeholder="How can we help?"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
