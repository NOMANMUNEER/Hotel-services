// src/components/Reviews.jsx

import React from 'react';
import Slider from 'react-slick';
import { Container, Card } from 'react-bootstrap';
import { FaStar, FaGoogle } from 'react-icons/fa';

// You MUST import the slick-carousel CSS files
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

// Sample review data. You can fetch this from an API in a real app.
const reviewsData = [
  {
    id: 1,
    name: 'Ayesha Khan',
    rating: 5,
    reviewText: "Absolutely breathtaking! The Hunza tour was well-organized, and the views were surreal. The hotel staff was incredibly helpful. Highly recommended!",
    avatarColor: '#dc3545' // Red
  },
  {
    id: 2,
    name: 'Bilal Ahmed',
    rating: 5,
    reviewText: "One of the best travel experiences I've ever had. The trip to Skardu was an adventure of a lifetime. The team handled everything perfectly.",
    avatarColor: '#0d6efd' // Blue
  },
  {
    id: 3,
    name: 'Fatima Ali',
    rating: 4,
    reviewText: "The Naran Kaghan tour was beautiful. The kids loved it. Just a small suggestion to include more local food experiences. Otherwise, it was great!",
    avatarColor: '#198754' // Green
  },
  {
    id: 4,
    name: 'Usman Farooq',
    rating: 5,
    reviewText: "Professional service from start to finish. Our guide was knowledgeable and friendly. The transport was comfortable. Will definitely book again.",
    avatarColor: '#ffc107' // Yellow
  },
   {
    id: 5,
    name: 'Sana Javed',
    rating: 5,
    reviewText: "I was hesitant about traveling alone, but the team made me feel safe and comfortable. The Fairy Meadows trek was magical. Thank you for an amazing trip!",
    avatarColor: '#6f42c1' // Purple
  }
];

// A helper function to render the star ratings
const renderStars = (rating) => {
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <FaStar key={i} color={i < rating ? '#ffc107' : '#e0e0e0'} />
    );
  }
  return stars;
};

const Reviews = () => {
  // Settings for the react-slick slider
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Show 3 slides on desktop
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 992, // For tablets
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 768, // For mobile devices
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  return (
    <div className="bg-light py-5">
      <Container>
        <h2 className="text-center mb-4">What Our Guests Say</h2>
        <p className="text-center text-muted mb-5">
          Real stories from our happy travelers.
        </p>
        <Slider {...settings} className="review-slider">
          {reviewsData.map((review) => (
            <div key={review.id}>
              <Card className="review-card shadow-sm">
                <div className="review-card-header">
                  <div className="review-avatar" style={{ backgroundColor: review.avatarColor }}>
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h6 className="mb-0">{review.name}</h6>
                    <div className="star-rating">{renderStars(review.rating)}</div>
                  </div>
                </div>
                <Card.Body className="p-0 review-body">
                  <p>{review.reviewText}</p>
                </Card.Body>
                <div className="review-footer">
                  <FaGoogle className="google-icon" />
                  <span>Posted on Google</span>
                </div>
              </Card>
            </div>
          ))}
        </Slider>
      </Container>
    </div>
  );
};

export default Reviews;