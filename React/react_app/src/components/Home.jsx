import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/dress1.jpg';

function Home(props) {
  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="logo">🏎️ Dodge Cars</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/sedan">Sedan</Link></li>
          <li><Link to="/suv">SUV</Link></li>
          <li><Link to="/sports">Sports</Link></li>
          <li><Link to="/offers">Offers</Link></li>
          <li><Link to="/login" className="login-nav-link">Login</Link></li>
          <li><Link to="/signup" className="signup-nav-link">Sign Up</Link></li>
        </ul>
        <button className="login-btn">Login</button>
      </nav>

      <div className="hero-section">
        <div className="hero-content">
          <h1>{props.title}</h1>
          <p>{props.description}</p>
          <div className="hero-buttons">
            <Link to="/cars" className="btn btn-primary">Explore Cars</Link>
            <Link to="/offers" className="btn btn-secondary">View Offers</Link>
            <Link to="/signup" className="btn btn-success">Join Now</Link>
          </div>
        </div>
        <img src={heroImg} alt="Dodge Hero" className="hero-image" />
      </div>

      <div className="categories-section">
        <h2>Our Categories</h2>
        <div className="categories-grid">
          <div className="category-card">
            <h3>Sedan</h3>
            <p>Dodge Charger</p>
            <Link to="/sedan" className="btn btn-small btn-primary">View All</Link>
          </div>
          <div className="category-card">
            <h3>SUV</h3>
            <p>Dodge Durango</p>
            <Link to="/suv" className="btn btn-small btn-primary">View All</Link>
          </div>
          <div className="category-card">
            <h3>Sports</h3>
            <p>Dodge Challenger</p>
            <Link to="/sports" className="btn btn-small btn-primary">View All</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;