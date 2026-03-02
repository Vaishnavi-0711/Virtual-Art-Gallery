import React from 'react';
import BackButton from '../components/BackButton';
import './Privacy.css';

const Privacy = ({ onNavigate }) => {
  return (
    <div className="privacy-page">
      <BackButton onNavigate={onNavigate} targetPage="home" label="Back to Home" />
      <div className="privacy-header">
        <h1>Privacy Policy</h1>
        <p>Last updated: January 2024</p>
      </div>

      <div className="privacy-content">
        <section className="privacy-section">
          <h2>Introduction</h2>
          <p>Welcome to Virtual Art Gallery. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you about how we look after your personal data when you visit our website and tell you about your privacy rights.</p>
        </section>

        <section className="privacy-section">
          <h2>Information We Collect</h2>
          <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
          <ul>
            <li>Identity Data: first name, last name, username</li>
            <li>Contact Data: email address, telephone numbers</li>
            <li>Transaction Data: details about payments and purchases</li>
            <li>Technical Data: IP address, browser type, time zone settings</li>
            <li>Usage Data: information about how you use our website</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>How We Use Your Information</h2>
          <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
          <ul>
            <li>To register you as a new customer</li>
            <li>To process and deliver your orders</li>
            <li>To manage our relationship with you</li>
            <li>To improve our website and services</li>
            <li>To send you marketing communications</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>Data Security</h2>
          <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.</p>
        </section>

        <section className="privacy-section">
          <h2>Your Rights</h2>
          <p>Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to:</p>
          <ul>
            <li>Request access to your personal data</li>
            <li>Request correction of your personal data</li>
            <li>Request erasure of your personal data</li>
            <li>Object to processing of your personal data</li>
            <li>Request restriction of processing your personal data</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>Contact Us</h2>
          <p>If you have any questions about this privacy policy or our privacy practices, please contact us at privacy@virtualartgallery.com</p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
