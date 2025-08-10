import React from 'react';
import { Container } from 'react-bootstrap'; // Keep for Hero section
import './App.css'; // Includes our custom styles

// Import all your components
import AppNavbar from './component/Navbar';
import Tours from './component/Tours';
import GalleryTimeline from './component/GalleryTimeline';
import Gallery from './component/Gallery';
import Reviews from './component/Reviews';
import ContactUs from './component/ContactUs';
import Footer from './component/Footer';
import FloatingWhatsApp from './component/FloatingWhatsApp';
// Note: I've removed the 'About' and 'UpcomingTours' components for now
// as their sections were conflicting. You can add them back inside a new, unique section.

function App() {
  return (
    <div> 
      <AppNavbar />

      {/* 1. HERO SECTION (id="home")
        This is crucial for the navbar's initial transparent look.
      */}
     {/* / /<header id="home" className="hero-section">
        <Container className="text-center text-white">
          <h1>Welcome to Your Next Adventure</h1>
          <p>Discover the beauty of Pakistan with us.</p>
        </Container>
      </header> */}

      {/* 2. STRUCTURED SECTIONS
        Each component is now wrapped in a <section> with a unique id
        and the 'section-padding' class to avoid being hidden by the navbar.
      */}
      <section id="tours" className="section-padding">
        <Tours />
      </section>

      <section id="timeline" className="section-padding">
        <GalleryTimeline />
      </section>

      <section id="gallery" className="section-padding">
        <Gallery />
      </section>

      <section id="reviews" className="section-padding">
        <Reviews />
      </section>

      <section id="contact" className="section-padding">
        <ContactUs />
      </section>

      <Footer />

      {/* This component floats over everything, so it's fine at the end */}
      <FloatingWhatsApp
        phoneNumber="+923001234567"
        accountName="Hotel Support"
        avatar="https://picsum.photos/seed/logo/50/50"
        statusMessage="Typically replies within 1 hour"
        chatMessage="Hello! 👋 How can we help you plan your tour?"
        placeholder="Type a message..."
      />
    </div>
  );
}

export default App;
