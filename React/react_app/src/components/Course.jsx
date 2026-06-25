import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import dress1 from "../assets/dress1.jpg";
import dress2 from "../assets/dress2.jpg";
import dress3 from "../assets/dress3.jpg";
import dress4 from "../assets/dress4.jpg";
import dress5 from "../assets/dress5.jpg";

function Course() {
  const location = useLocation();
  const currentPath = location.pathname;
  
  const getCategoryTitle = () => {
    switch(currentPath) {
      case '/sedan': return 'Sedan Collection';
      case '/suv': return 'SUV Collection';
      case '/sports': return 'Sports Collection';
      case '/offers': return 'Special Offers';
      default: return 'All Dodge Cars';
    }
  };

  const products = [
    {
      id: 1,
      image: dress1,
      title: "Dodge Charger - Muscle Car Sedan",
      category: "Sedan",
      discount: "70% off",
      price: "₹2.5 Cr.",
      oldPrice: "₹3.5 Cr.",
    },
    {
      id: 2,
      image: dress2,
      title: "Dodge Challenger - Muscle Coupe",
      category: "Sports",
      discount: "83% off",
      price: "₹1.3 Cr.",
      oldPrice: "₹2.5 Cr.",
    },
    {
      id: 3,
      image: dress3,
      title: "Dodge Durango - Full-size SUV",
      category: "SUV",
      discount: "84% off",
      price: "₹1.2 Cr.",
      oldPrice: "₹1.8 Cr.",
    },
    {
      id: 4,
      image: dress4,
      title: "Dodge Hornet - Compact SUV",
      category: "SUV",
      discount: "75% off",
      price: "₹80 Lakh",
      oldPrice: "₹1.2 Cr.",
    },
    {
      id: 5,
      image: dress5,
      title: "Dodge Nitro - Compact SUV",
      category: "SUV",
      discount: "65% off",
      price: "₹50 Lakh",
      oldPrice: "₹50 Lakh",
    },
  ];

  const filteredProducts = products.filter(product => {
    if (currentPath === '/cars') return true;
    if (currentPath === '/sedan') return product.category === 'Sedan';
    if (currentPath === '/suv') return product.category === 'SUV';
    if (currentPath === '/sports') return product.category === 'Sports';
    if (currentPath === '/offers') return product.discount;
    return true;
  });

  return (
    <div>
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
        <Link to="/login" className="login-btn">Login</Link>
      </nav>

      <div className="app">
        <h1>{getCategoryTitle()}</h1>
        <div className="course-container">
          {filteredProducts.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <div className="discount">{item.discount}</div>
              <p className="price">
                {item.price} <span>{item.oldPrice}</span>
              </p>
              <Link to={`/car/${item.id}`} className="btn btn-view">View Details</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Course;