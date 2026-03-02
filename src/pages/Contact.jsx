import React from 'react';
import BackButton from '../components/BackButton';
import './Contact.css';

const Contact = ({ onNavigate }) => {
  return (
    <div className="contact-page">
      <BackButton onNavigate={onNavigate} targetPage="home" label="Back to Home" />
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <img src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600" alt="Contact" className="contact-image" />
          <h2>Get In Touch</h2>
          <div className="info-item">
            <h3>Email</h3>
            <p>info@virtualartgallery.com</p>
          </div>
          <div className="info-item">
            <h3>Phone</h3>
            <p>+1 (555) 123-4567</p>
          </div>
          <div className="info-item">
            <h3>Address</h3>
            <p>123 Art Street<br/>Museum District<br/>New York, NY 10001</p>
          </div>
          <div className="info-item">
            <h3>Hours</h3>
            <p>Monday - Friday: 9:00 AM - 6:00 PM<br/>Saturday - Sunday: 10:00 AM - 4:00 PM</p>
          </div>
        </div>

        <form className="contact-form">
          <h2>Send Us a Message</h2>
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Your name" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Your email" />
          </div>
          <div className="form-group">
            <label>Subject</label>
            <input type="text" placeholder="Subject" />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows="6" placeholder="Your message"></textarea>
          </div>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
