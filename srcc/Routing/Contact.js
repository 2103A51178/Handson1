import React from 'react';
 
export default function Contact (){
  return (
    <div style={{ padding: '20px' }}>
      <h1>Contact Us</h1>
      <form style={{ display: 'flex', flexDirection: 'column', maxWidth: '400px' }}>
        <input type="text" placeholder="Your Name" style={{ marginBottom: '10px', padding: '8px' }} />
        <input type="email" placeholder="Your Email" style={{ marginBottom: '10px', padding: '8px' }} />
        <textarea placeholder="Your Message" rows="4" style={{ marginBottom: '10px', padding: '8px' }}></textarea>
        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: '#fff' }}>
          Send Message
        </button>
      </form>
    </div>
  );
};
 