import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/notFound.css';

const NotFound = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="not-found-illustration">
          <div className="not-found-404">404</div>
          <div className="not-found-emoji">😕</div>
        </div>
        <h1>Page Not Found</h1>
        <p className="not-found-text">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
