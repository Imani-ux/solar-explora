import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PlanetDetail from './pages/PlanetDetail';
import Navbar from './components/Navbar';
import './App.css';

const App = () => {
  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/planet/:planetName" element={<PlanetDetail />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
