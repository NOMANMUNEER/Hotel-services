// src/components/Footer.jsx

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

// 1. Import your custom CSS


// 2. Import your logo
import logo from '/logo.png';

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="py-5">
          {/* Brand Info Column */}
          <Col lg={4} md={6} className="mb-4 mb-lg-0">
            <img src={logo} alt="Hotel Tours Logo" height="70" className="mb-3" />
            <p>Discover the unparalleled beauty of Pakistan with our expertly curated tours. Comfort, safety, and unforgettable memories guaranteed.</p>
          </Col>

          {/* Quick Links Column */}
          <Col lg={2} md={6} className="mb-4 mb-lg-0">
            <h5 className="text-uppercase">Links</h5>
            <ul className="footer-links">
              <li><a href="#tours">Tours</a></li>
              <li><a href="#timeline">Journey</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#reviews">Reviews</a></li>
            </ul>
          </Col>

          {/* Contact Info Column */}
          <Col lg={3} md={6} className="mb-4 mb-lg-0">
            <h5 className="text-uppercase">Contact</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <FaWhatsapp className="me-2" /> +92 300 1234567
              </li>
              <li className="mb-2">
                <FaEnvelope className="me-2" /> contact@hoteltours.pk
              </li>
            </ul>
          </Col>

          {/* Social Media Column */}
          <Col lg={3} md={6}>
            <h5 className="text-uppercase">Follow Us</h5>
            <div className="social-icons">
              <a href="#!"><FaFacebookF /></a>
              <a href="#!"><FaInstagram /></a>
            </div>
          </Col>
        </Row>
      </Container>
      
      {/* Bottom Footer Bar */}
      <div className="footer-bottom text-center">
        <p>&copy; {new Date().getFullYear()} Hotel Tours. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;