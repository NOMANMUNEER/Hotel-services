// src/components/About.jsx

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const About = () => {
  return (
    <section id="about" className="about-section py-5">
      <Container>
        <h2 className="text-center mb-4">About Us</h2>
        <Row className="align-items-center">
          <Col md={6}>
            <p>
              Welcome to Hotel Tours! We are passionate about showing you the breathtaking beauty of Pakistan.
              From the majestic mountains of Hunza to the serene lakes of Naran, our expertly guided tours
              will create unforgettable memories. Our dedicated team is here to help you every step of the way,
              ensuring a seamless and enjoyable travel experience.
            </p>
            <p>
              With years of experience in the tourism industry, we pride ourselves on personalized service,
              attention to detail, and a deep love for our homeland. Whether you're seeking adventure,
              culture, or relaxation, Hotel Tours is your trusted partner.
            </p>
          </Col>
          <Col md={6}>
            <img 
              src="/1.png" 
              alt="Our Team" 
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
