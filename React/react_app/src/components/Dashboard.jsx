import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [savedCars, setSavedCars] = useState([
    { id: 1, name: 'Dodge Charger', price: '₹2.5 Cr.', image: '🏎️' },
    { id: 2, name: 'Dodge Challenger', price: '₹1.3 Cr.', image: '🚗' },
    { id: 3, name: 'Dodge Durango', price: '₹1.2 Cr.', image: '🚙' }
  ]);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    setUser({
      name: localStorage.getItem('userName') || 'User',
      email: localStorage.getItem('userEmail') || 'user@example.com'
    });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    navigate('/');
  };

  const removeCar = (carId) => {
    setSavedCars(savedCars.filter(car => car.id !== carId));
  };

  if (!user) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page dodge-dashboard">
      <nav className="dashboard-nav dodge-dash-nav">
        <div className="nav-content">
          <div className="nav-logo">
            <span>🏎️</span>
            <h2>Dodge<span>Cars</span></h2>
          </div>
          <div className="nav-user">
            <span className="user-avatar">👤</span>
            <span className="user-name">{user.name}</span>
            <button onClick={handleLogout} className="logout-btn dodge-logout">
              🚪 Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, {user.name}! 👋</h1>
            <p>Manage your saved cars and explore new Dodge models</p>
          </div>
          <Link to="/cars" className="view-cars-btn">
            🏎️ Browse All Cars
          </Link>
        </div>

        <div className="dashboard-grid dodge-dash-grid">
          <div className="dashboard-card stats-card">
            <h3>📊 Your Stats</h3>
            <div className="stats-grid dodge-stats">
              <div className="stat-item">
                <span>🏎️</span>
                <div>
                  <h4>Saved Cars</h4>
                  <p>{savedCars.length}</p>
                </div>
              </div>
              <div className="stat-item">
                <span>⭐</span>
                <div>
                  <h4>Favorites</h4>
                  <p>3</p>
                </div>
              </div>
              <div className="stat-item">
                <span>🏷️</span>
                <div>
                  <h4>Offers</h4>
                  <p>5</p>
                </div>
              </div>
            </div>
          </div>

          <div className="dashboard-card saved-cars-card">
            <h3>🚗 Saved Cars</h3>
            <div className="cars-list">
              {savedCars.map((car) => (
                <div key={car.id} className="car-item">
                  <span className="car-icon">{car.image}</span>
                  <div className="car-info">
                    <h4>{car.name}</h4>
                    <p>{car.price}</p>
                  </div>
                  <div className="car-actions">
                    <Link to={`/car/${car.id}`} className="car-link">
                      View
                    </Link>
                    <button onClick={() => removeCar(car.id)} className="remove-car">
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/cars" className="browse-more-btn">
              + Browse More Cars
            </Link>
          </div>

          <div className="dashboard-card quick-links-card">
            <h3>🔗 Quick Links</h3>
            <div className="quick-links">
              <Link to="/sedan" className="quick-link">
                <span>🚗</span> Sedan Collection
              </Link>
              <Link to="/suv" className="quick-link">
                <span>🚙</span> SUV Collection
              </Link>
              <Link to="/sports" className="quick-link">
                <span>🏎️</span> Sports Collection
              </Link>
              <Link to="/offers" className="quick-link">
                <span>🏷️</span> Special Offers
              </Link>
            </div>
          </div>

          <div className="dashboard-card featured-car">
            <h3>⭐ Featured</h3>
            <div className="featured-content">
              <div className="featured-icon">🏎️</div>
              <h4>Dodge Challenger</h4>
              <p>Special Offer: 83% off!</p>
              <Link to="/sports" className="featured-link">
                View Deal →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;