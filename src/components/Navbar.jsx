import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Import useLocation for active link
import './Navbar.css';

// Make sure you have Font Awesome installed if you're using it for icons.
// For example, run: npm install @fortawesome/fontawesome-free
// And then import its CSS in your main App.js or index.js:
// import '@fortawesome/fontawesome-free/css/all.min.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // Hook to get current path

  // Function to determine if a link is active for styling
  const isActive = (path) => {
    // Special handling for the home path to ensure it's only active for '/'
    if (path === '/') {
      return location.pathname === path;
    }
    // For other paths, check if the current path starts with the link's path
    return location.pathname.startsWith(path);
  };

  return (
    <header>
      <h1>Solar Explora</h1>
      <button
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
      >
        {/* Font Awesome icons */}
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>
      <nav role="navigation"> {/* Add role for accessibility */}
        <ul className={isOpen ? 'active' : ''}>
          <li>
            <Link
              to="/"
              onClick={() => setIsOpen(false)} // Close menu on click
              className={isActive('/') ? 'active' : ''} // Apply 'active' class
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/planet/earth" // Example path for a planet detail page
              onClick={() => setIsOpen(false)}
              className={isActive('/planet') ? 'active' : ''}
            >
              Planet Detail
            </Link>
          </li>
          <li>
            <Link
              to="/missions"
              onClick={() => setIsOpen(false)}
              className={isActive('/missions') ? 'active' : ''}
            >
              Missions
            </Link>
          </li>
          <li>
            <Link
              to="/gallery"
              onClick={() => setIsOpen(false)}
              className={isActive('/gallery') ? 'active' : ''}
            >
              Gallery
            </Link>
          </li>
          {/* Add more navigation links here as needed */}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;