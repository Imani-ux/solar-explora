import React, { useState, useEffect } from "react"; // <-- THIS LINE IS CRUCIAL FOR useState and useEffect
import { useParams, Link } from "react-router-dom";
import planets from "../data/planets.json";
import "./PlanetDetail.css";

const PlanetDetail = () => {
  const { planetName } = useParams();
  const [planet, setPlanet] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a small delay for a smoother loading transition (optional)
    const timer = setTimeout(() => {
      const foundPlanet = planets.find(p => p.name.toLowerCase() === planetName.toLowerCase());
      setPlanet(foundPlanet);
      setLoading(false);
    }, 300); // 300ms delay

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [planetName]);

  // Loading State UI
  if (loading) {
    return (
      <div className="planet-detail loading">
        <div className="loading-spinner"></div> {/* Spinner for loading */}
        <h2>Loading Planet Data...</h2>
      </div>
    );
  }

  // Planet Not Found UI
  if (!planet) {
    return (
      <div className="planet-detail error">
        <h2>Planet Not Found <i className="fas fa-exclamation-triangle"></i></h2>
        <p>Apologies, but the celestial body you're searching for remains elusive.</p>
        <Link to="/" className="back-link">
          <i className="fas fa-arrow-left"></i> Back to Solar System Exploration
        </Link>
      </div>
    );
  }

  // Main Planet Detail UI
  return (
    <div className="planet-detail">
      <Link to="/" className="back-link" aria-label="Return to home page">
        <i className="fas fa-arrow-left"></i> Back to Solar System Exploration
      </Link>

      <header className="planet-header">
        <h1>{planet.name}</h1>
        <img
          src={planet.image}
          alt={`Image of ${planet.name}`}
          className="planet-image"
          onError={(e) => { e.target.src = '/planets/placeholder.png'; }} // Fallback image
        />
      </header>

      <section className="planet-info">
        <p className="description">{planet.description}</p>

        <div className="planet-stats">
          <h2>Planetary Data <i className="fas fa-chart-bar"></i></h2>
          <dl>
            <dt><i className="icon fas fa-ruler-combined"></i> Radius</dt>
            <dd>{planet.radius}</dd>

            <dt><i className="icon fas fa-route"></i> Distance from Sun</dt>
            <dd>{planet.distance}</dd>

            <dt><i className="icon fas fa-moon"></i> Moons</dt>
            <dd>{planet.moons}</dd>

            <dt><i className="icon fas fa-grav"></i> Gravity</dt> {/* fa-grav is excellent here */}
            <dd>{planet.gravity}</dd>

            <dt><i className="icon fas fa-sync-alt"></i> Orbital Period</dt>
            <dd>{planet.orbitalPeriod}</dd>

            <dt><i className="icon fas fa-thermometer-half"></i> Temperature</dt>
            <dd>{planet.temperature}</dd>

            <dt><i className="icon fas fa-wind"></i> Atmosphere</dt>
            <dd>{planet.atmosphere}</dd>

            <dt><i className="icon fas fa-mountain"></i> Surface Features</dt>
            <dd>{planet.surfaceFeatures}</dd>

            <dt><i className="icon fas fa-clock"></i> Day Length</dt>
            <dd>{planet.dayLength}</dd>

            <dt><i className="icon fas fa-magnet"></i> Magnetic Field</dt>
            <dd>{planet.magneticField}</dd>
          </dl>
        </div>

        <div className="planet-history">
          <h2>Exploration & Discovery <i className="fas fa-satellite-dish"></i></h2>
          <dl>
            <dt><i className="icon fas fa-lightbulb"></i> Discovery</dt>
            <dd>{planet.discovery}</dd>

            <dt><i className="icon fas fa-rocket"></i> Notable Missions</dt>
            <dd>
              {planet.notableMissions && planet.notableMissions.length > 0 ? (
                <ul>
                  {planet.notableMissions.map((mission, index) => (
                    <li key={index}><i className="fas fa-space-shuttle mission-icon"></i> {mission}</li>
                  ))}
                </ul>
              ) : (
                <span className="no-data-message"><i className="fas fa-info-circle"></i> No notable missions recorded.</span>
              )}
            </dd>
          </dl>
        </div>
      </section>
    </div>
  );
};

export default PlanetDetail;