// src/components/UpcomingTours.jsx

import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';

const upcomingTours = [
  {
    id: 1,
    name: 'Swat Valley Autumn Trip',
    date: 'Oct 15, 2025',
    image: '/10.png',
    description: 'Experience the vibrant fall colors in Swat Valley with guided hikes and cultural tours.',
  },
  {
    id: 2,
    name: 'Winter Wonderland in Skardu',
    date: 'Dec 20, 2025',
    image: '/11.png',
    description: 'Celebrate winter surrounded by snow-covered peaks and cozy lodges.',
  },
  {
    id: 3,
    name: 'Cherry Blossom Tour Hunza',
    date: 'April 10, 2026',
    image: '/12.png',
    description: 'Witness the breathtaking cherry blossoms across Hunza’s valleys.',
  },
];

const UpcomingTours = () => {
  return (
    <section className="upcoming-tours py-5 bg-light" id="upcoming">
      <Container>
        <h2 className="text-center mb-4">Upcoming Tours</h2>
        <Row>
          {upcomingTours.map((tour) => (
            <Col md={4} key={tour.id} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Img variant="top" src={tour.image} alt={tour.name} />
                <Card.Body>
                  <Badge bg="info" className="mb-2">{tour.date}</Badge>
                  <Card.Title>{tour.name}</Card.Title>
                  <Card.Text>{tour.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default UpcomingTours;
