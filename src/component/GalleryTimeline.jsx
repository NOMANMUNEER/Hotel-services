// src/components/GalleryTimeline.jsx

import React from 'react';
import { Container } from 'react-bootstrap';

// Import your new custom CSS file
import '../GalleryTimeline.css';

const timelineItems = [
  {
    id: 1,
    title: "Start: Islamabad",
    image: "/Islamabad_1.png", // Make sure these images are in your /public folder
    description: "Departure from Islamabad and briefing about the tour.",
  },
  {
    id: 2,
    title: "Hunza Valley",
    image: "/Hunza Valley.png",
    description: "Reached Hunza. Sightseeing of Altit and Baltit forts.",
  },
  {
    id: 3,
    title: "Attabad Lake",
    image: "/Attabad Lake.png",
    description: "Boating and exploration around the beautiful turquoise lake.",
  },
  {
    id: 4,
    title: "Khunjerab Pass",
    image: "/Khunjerab Pass.png",
    description: "The highest paved border crossing in the world!",
  },
  {
    id: 5,
    title: "Return: Islamabad",
    image: "/Islambad.png",
    description: "Safe journey back to Islamabad after an unforgettable adventure.",
  },
];

const GalleryTimeline = () => {
  return (
    <section id="timeline" className="gallery-timeline">
      <Container>
        <h2 className="text-center mb-5">A Glimpse of the Journey</h2>
        <div className="timeline-container">
          {timelineItems.map((item, index) => (
            <div key={item.id} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="content">
                <img src={item.image} alt={item.title} />
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default GalleryTimeline;