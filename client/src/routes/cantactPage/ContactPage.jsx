import React from 'react';
import './ContactPage.css';

function ContactPage() {
  return (
    <div className="contact-page">
      <div className="intro-section">
        <h1>Welcome to Cancer Support</h1>
        <p>
          We are here to help you with skin cancer awareness and early detection. Our platform uses advanced technology to assist in predicting skin cancer-related diseases through image analysis.
        </p>
      </div>

      {/* Mission, Version, and About Us */}
      <div className="info-section">
        <div className="info-column mission">
          <h2>Mission</h2>
          <p>Our mission is to provide innovative tools to help early detection of skin cancer using advanced machine learning algorithms. By empowering users with predictive tools, we strive to make a difference in skin cancer prevention.</p>
        </div>
        <div className="info-column version">
          <h2>Version</h2>
          <p>Version 1.0 - This is the first release of our skin cancer prediction platform. It leverages a powerful MERN stack backend and an intuitive front-end interface for seamless user experience.</p>
        </div>
        <div className="info-column about">
          <h2>About Us</h2>
          <p>We are a passionate team of developers and healthcare experts working together to use technology in the fight against skin cancer. Our goal is to make early detection easy and accessible for everyone.</p>
        </div>
      </div>

      {/* Footer with Contact Us info */}
      <footer className="footer">
        <div className="footer-content">
          <p><strong>Email:</strong> sershotshisudzungwane@gmail.com</p>
          <p><strong>Phone:</strong> (076) 223-7853</p>
          <p><strong>Location:</strong> 123 Cancer Support Blvd, Hope City</p>
        </div>
        <p>© 2024 Cancer Support. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default ContactPage;
