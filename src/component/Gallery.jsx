// src/components/Gallery.jsx

import React from 'react';
import ImageGallery from 'react-image-gallery';
import { Container } from 'react-bootstrap';

// IMPORTANT: You MUST import the CSS for the gallery to work correctly.
import "react-image-gallery/styles/css/image-gallery.css";

// Sample images for the gallery. Replace these with your client's actual photos.
// The 'original' is the large image, and 'thumbnail' is the small preview image.
const images = [
  {
    original: '/1.png',
    thumbnail: '/1.png',
    description: 'The majestic Passu Cones in Hunza Valley',
  },
  {
    original: '/2.png',
    thumbnail: '/2.png',
    description: 'Beautiful Attabad Lake with its turquoise water',
  },
  {
    original: '/3.png',
    thumbnail: '/3.png',
    description: 'Lush green meadows of Fairy Meadows',
  },
  {
    original: '/4.png',
    thumbnail: '/4.png',
    description: 'Serene view of Saif-ul-Maluk Lake in Naran',
  },
  {
    original: '/5.png',
    thumbnail: '/5.png',
    description: 'Badshahi Mosque in Lahore, a marvel of Mughal architecture',
  },
];
const Gallery = () => {
  return (
    // We add a light background and padding to make it a distinct section
    <div className="bg-light py-5 mt-20">
      <Container>
        <h2 className="text-center mb-4 ">Our Gallery</h2>
        <p className="text-center text-muted mb-5">
          A glimpse into the adventures that await you.
        </p>

        <ImageGallery 
            items={images}
            showPlayButton={false} // Hides the slideshow play button
            showFullscreenButton={true} // Shows the fullscreen button
            slideInterval={4000} // Time between slides in milliseconds
            autoPlay={true} // Starts the slideshow automatically
            showThumbnails={true} // Shows the thumbnail navigation
        />
      </Container>
    </div>
  );
};

export default Gallery;