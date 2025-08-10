import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { toursData } from './data';
const Tours = () => {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Our Popular Tours</h2>
      <Row>
        {toursData.map((tour) => (
          <Col md={4} key={tour.id} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img variant="top" src={tour.image} />
              <Card.Body>
                <Card.Title>{tour.name}</Card.Title>
                <Card.Text>{tour.description}</Card.Text>
                <Button variant="primary">Book Now</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Tours;