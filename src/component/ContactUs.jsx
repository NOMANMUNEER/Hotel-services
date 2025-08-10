// src/components/ContactUs.jsx

import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaUser, FaPen } from 'react-icons/fa';

// Import the custom CSS
import '../ContactUs.css';

const ContactUs = () => {
  return (
    <section id="contact" className="contact-section-modern">
      <Container>
        <h2 className="text-center mb-4 text-white">Get In Touch</h2>
        <p className="text-center text-white-50 mb-5">
          Have a question or want to plan your next trip? Send us a message!
        </p>
        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="contact-card">
              <Row className="g-0">
                {/* Left Column: Contact Information */}
                <Col md={5} className="contact-info-modern">
                  <h3>Contact Information</h3>
                  <p>
                    We're here to help you with any inquiries. Feel free to reach out to us through any of the following channels.
                  </p>
                  <div className="contact-detail-modern">
                    <FaMapMarkerAlt className="contact-icon-modern" />
                    <span>Office 123, Street 45, Lahore, Pakistan</span>
                  </div>
                  <div className="contact-detail-modern">
                    <FaPhoneAlt className="contact-icon-modern" />
                    <span>+92 300 1234567</span>
                  </div>
                  <div className="contact-detail-modern">
                    <FaEnvelope className="contact-icon-modern" />
                    <span>contact@hoteltours.com</span>
                  </div>
                </Col>

                {/* Right Column: Contact Form */}
                <Col md={7} className="contact-form-modern">
                  <Form>
                    <div className="form-input-group">
                      <Form.Control type="text" placeholder="Your Name" required />
                      <FaUser className="input-icon" />
                    </div>
                    <div className="form-input-group">
                      <Form.Control type="email" placeholder="Your Email" required />
                      <FaEnvelope className="input-icon" />
                    </div>
                    <div className="form-input-group">
                      <Form.Control type="text" placeholder="Subject" required />
                      <FaPen className="input-icon" />
                    </div>
                    <div className="form-input-group">
                      <Form.Control as="textarea" rows={4} placeholder="Your message here..." required />
                    </div>
                    <Button variant="primary" type="submit" className="w-100 mt-3">
                      Send Message
                    </Button>
                  </Form>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactUs;