import React from 'react';
 
export default function Home() {
    return (
        <div style={{ fontFamily: 'Arial, sans-serif', padding: '40px', textAlign: 'center' }}>
            {/* Hero Section */}
            <section style={{ marginBottom: '40px' }}>
                <h1 style={{ fontSize: '3rem', color: '#333', marginBottom: '10px' }}>
                    Welcome to Our Website
                </h1>
                <p style={{ fontSize: '1.2rem', color: '#555', maxWidth: '600px', margin: '0 auto' }}>
                    Discover amazing features, learn more about us, and get in touch. We’re here to make your experience seamless and enjoyable.
                </p>
                <button
                    style={{
                        marginTop: '20px',
                        padding: '12px 24px',
                        fontSize: '1rem',
                        backgroundColor: '#007bff',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Get Started
                </button>
            </section>
 
            {/* Features Section */}
            <section style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ width: '250px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
                    <h3 style={{ color: '#007bff' }}>Fast Performance</h3>
                    <p style={{ color: '#555' }}>Experience lightning-fast load times and smooth navigation.</p>
                </div>
                <div style={{ width: '250px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
                    <h3 style={{ color: '#007bff' }}>Responsive Design</h3>
                    <p style={{ color: '#555' }}>Enjoy a perfect view on any device, from mobile to desktop.</p>
                </div>
                <div style={{ width: '250px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
                    <h3 style={{ color: '#007bff' }}>Easy Navigation</h3>
 
                </div>
            </section>
        </div>
    );
};
 