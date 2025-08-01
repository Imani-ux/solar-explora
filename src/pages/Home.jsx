// /src/pages/Home.jsx (or wherever your Home component is located)
import React from 'react';
import { Link } from 'react-router-dom';
import planets from '../data/planets.json'; // Make sure this path is correct
import './Home.css'; // Link to your CSS file

const Home = () => {
  return (
    <div className="home">
      <h1>Solar Explora</h1>
      <p>Explore the planets of our solar system and uncover their mysteries.</p> {/* Slightly expanded description for better flow */}
      <div className="planet-grid">
        {planets.map((planet) => (
          <Link
            key={planet.name}
            to={`/planet/${planet.name.toLowerCase()}`}
            className="planet-card"
            aria-label={`View details for ${planet.name}`}
          >
            <img
              src={planet.image}
              alt={planet.name}
              className="planet-card-image"
              // Fallback for broken images
              onError={(e) => { e.target.src = '/planets/placeholder.png'; }} // Ensure you have a placeholder image
            />
            <h2>{planet.name}</h2>
            {/* Display a truncated description for the preview */}
            <p>{planet.description.slice(0, 100)}{planet.description.length > 100 ? '...' : ''}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;