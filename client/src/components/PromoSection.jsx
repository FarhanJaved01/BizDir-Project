import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import manageListingImg from '../assets/images/manage_listing.png';
import questionsAnswersImg from '../assets/images/questions_answers.png';

const PromoSection = () => {
    return (
        <div className="promo-section">
            {/* Manage Your Free Listing Section */}
            <div className="container" style={{ padding: '4rem 1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: '1 1 400px', maxWidth: '500px', position: 'relative' }}>
                        {/* Circle Background Effect */}
                        <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '400px',
                            height: '400px',
                            borderRadius: '50%',
                            border: '1px dashed #e0e0e0',
                            zIndex: 0
                        }}></div>
                        <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '500px',
                            height: '500px',
                            borderRadius: '50%',
                            border: '1px solid #f0f0f0',
                            zIndex: -1
                        }}></div>

                        <div style={{
                            width: '350px',
                            height: '350px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            margin: '0 auto',
                            position: 'relative',
                            zIndex: 1,
                            border: '5px solid white',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                        }}>
                            <img src={manageListingImg} alt="Business Owners" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    </div>

                    <div style={{ flex: '1 1 400px', maxWidth: '500px', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#333' }}>
                            Manage your <span style={{ borderBottom: '3px solid #fbc02d' }}>free</span> listing.
                        </h2>
                        <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                            Update your business information in a few steps.<br />
                            Make it easy for your customers to find you on BizDir.
                        </p>
                        <p style={{ fontWeight: 'bold', marginBottom: '1.5rem', color: '#333' }}>
                            New! Post a job opening on your free listing.
                        </p>
                        <Link to="/register" className="btn btn-primary" style={{
                            padding: '0.75rem 2rem',
                            fontSize: '1.1rem',
                            borderRadius: '4px',
                            backgroundColor: '#007bff',
                            border: 'none'
                        }}>
                            Claim Your Listing
                        </Link>
                        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
                            or call <strong>1-866-794-0889</strong>
                        </p>
                    </div>
                </div>
            </div>

            {/* Questions and Answers Section */}
            <div style={{ backgroundColor: '#0083c4', color: 'white', position: 'relative', overflow: 'hidden', marginTop: '2rem' }}>
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                    <div style={{ flex: '1 1 500px', padding: '4rem 1rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                            Questions and <span style={{ fontStyle: 'italic', fontWeight: 'bold' }}>Answers</span>
                        </h2>
                        <div style={{ marginBottom: '2rem' }}>
                            <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>How much is a tankless water heater?</p>
                            <p style={{ fontSize: '1.1rem' }}>Who should I contact for bankruptcy advice?</p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <CheckCircle size={20} />
                                <span style={{ fontSize: '1.1rem' }}>Ask questions to the community</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <CheckCircle size={20} />
                                <span style={{ fontSize: '1.1rem' }}>Share your knowledge to help out others</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <CheckCircle size={20} />
                                <span style={{ fontSize: '1.1rem' }}>Find answers or offer solutions</span>
                            </div>
                        </div>
                    </div>

                    <div style={{ flex: '0 0 400px', position: 'relative', height: '400px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                        <div style={{
                            width: '350px',
                            height: '350px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            border: '5px solid rgba(255,255,255,0.2)',
                            position: 'relative',
                            top: '20px' // Push it down slightly to create the cut-off effect if desired, or keep centered
                        }}>
                            <img src={questionsAnswersImg} alt="Q&A" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PromoSection;
