import React from 'react'
import './PolicyPage.css';
function PolicyPage() {
  return (

    <div className="policy-page">
    <center><h1>Privacy Policy</h1></center>
    <br />
    <section className="policy-section">
    <center> <h2>Data Collection and Usage</h2></center>
      <p>We collect certain information when you interact with our service, such as usage data, session details, and IP addresses to improve functionality. Your data is protected, and we do not share it with third parties without consent, except where legally required.</p>
    </section>
    <br />
    <section className="policy-section">
    <center> <h2>Data Privacy and Security</h2></center>
      <p>Your privacy is paramount. We use encryption to secure your data, and access is restricted to authorized personnel only. Our platform adheres to industry standards for security and compliance.</p>
    </section>
    <br />
    <section className="policy-section">
    <center><h2>Cookies</h2></center>
      <p>Cookies help personalize your experience. You may opt to disable cookies in your browser settings, but certain functionalities may be limited.</p>
    </section>
    <br />
    <section className="policy-section">
    <center> <h2>Third-Party Services</h2></center>
      <p>Our platform may include links or integrations with third-party services. We are not responsible for the practices of these entities. Please review their privacy policies for additional information.</p>
    </section>
    <br />
    <section className="policy-section">
    <center><h2>Changes to the Policy</h2></center>
      <p>We may update this policy periodically. Continued use of the service after changes implies acceptance of the revised policy.</p>
    </section>
  </div>
);
};

export default PolicyPage;