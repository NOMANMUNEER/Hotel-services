// src/components/Navbar.jsx

import React, { useState, useEffect } from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import logo from '/logo.png'; 

const AppNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      // This part handles the navbar background color change
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // --- NEW: More Accurate Active Link Highlighting Logic ---
      const sections = document.querySelectorAll('section[id]');
      const scrollPosition = window.scrollY;

      sections.forEach(section => {
        // We check if the scroll position is within the section's top and bottom boundaries
        const sectionTop = section.offsetTop - 150; // A 150px offset to trigger the highlight earlier
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveLink(sectionId);
        }
      });
      // --- End of new logic ---
    };

    window.addEventListener('scroll', onScroll);

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onUpdateActiveLink = (value) => {
    setActiveLink(value);
  }

  return (
    <Navbar
      fixed="top"
      expand="lg"
      variant={scrolled ? 'light' : 'dark'}
      className={scrolled ? 'scrolled' : ''}
    >
      <Container>
        <Navbar.Brand href="#home">
          <img
            src={logo}
            alt="Hotel Tours Logo"
            className="d-inline-block align-top me-2"
          />
          Hotel Tours
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {/* The links will now use the more accurately updated 'activeLink' state */}
            <Nav.Link 
              href="#tours" 
              className={activeLink === 'tours' ? 'active' : ''} 
              onClick={() => onUpdateActiveLink('tours')}
            >
              Tours
            </Nav.Link>
            <Nav.Link 
              href="#timeline" 
              className={activeLink === 'timeline' ? 'active' : ''} 
              onClick={() => onUpdateActiveLink('timeline')}
            >
              Journey
            </Nav.Link>
            <Nav.Link 
              href="#gallery" 
              className={activeLink === 'gallery' ? 'active' : ''} 
              onClick={() => onUpdateActiveLink('gallery')}
            >
              Gallery
            </Nav.Link>
             <Nav.Link 
              href="#reviews" 
              className={activeLink === 'reviews' ? 'active' : ''} 
              onClick={() => onUpdateActiveLink('reviews')}
            >
              Reviews
            </Nav.Link>
            <Nav.Link 
              href="#contact" 
              className={activeLink === 'contact' ? 'active' : ''} 
              onClick={() => onUpdateActiveLink('contact')}
            >
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;