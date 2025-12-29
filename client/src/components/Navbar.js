import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaBars, FaTimes, FaUserGraduate, FaChalkboardTeacher } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAuthenticated = !!localStorage.getItem('token');

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const getNavLinks = () => {
    if (!isAuthenticated) {
      return (
        <>
          <li>
            <Link 
              to="/login" 
              className={`nav-link ${location.pathname === '/login' ? 'active' : ''}`}
            >
              Login
            </Link>
          </li>
          <li>
            <Link 
              to="/register" 
              className="btn-primary"
            >
              Register
            </Link>
          </li>
        </>
      );
    }

    if (user.role === 'teacher') {
      return (
        <>
          <li>
            <Link 
              to="/teacher/dashboard" 
              className={`nav-link ${location.pathname.startsWith('/teacher/dashboard') ? 'active' : ''}`}
            >
              <FaChalkboardTeacher className="nav-icon" />
              Dashboard
            </Link>
          </li>
          <li>
            <Link 
              to="/teacher/courses" 
              className={`nav-link ${location.pathname.startsWith('/teacher/courses') ? 'active' : ''}`}
            >
              <i className="fas fa-book"></i>
              My Courses
            </Link>
          </li>
          <li>
            <Link 
              to="/teacher/innovation" 
              className={`nav-link ${location.pathname.startsWith('/teacher/innovation') ? 'active' : ''}`}
            >
              <i className="fas fa-lightbulb"></i>
              Innovation Log
            </Link>
          </li>
          <li>
            <Link 
              to="/teacher/credits" 
              className={`nav-link ${location.pathname.startsWith('/teacher/credits') ? 'active' : ''}`}
            >
              <i className="fas fa-star"></i>
              Credits
            </Link>
          </li>
        </>
      );
    }

    // Student links
    return (
      <>
        <li>
          <Link 
            to="/student/dashboard" 
            className={`nav-link ${location.pathname.startsWith('/student/dashboard') ? 'active' : ''}`}
          >
            <i className="fas fa-home"></i>
            Dashboard
          </Link>
        </li>
        <li>
          <Link 
            to="/student/courses" 
            className={`nav-link ${location.pathname.startsWith('/student/courses') && !location.pathname.includes('progress') ? 'active' : ''}`}
          >
            <i className="fas fa-book"></i>
            My Courses
          </Link>
        </li>
        <li>
          <Link 
            to="/student/progress" 
            className={`nav-link ${location.pathname.startsWith('/student/progress') ? 'active' : ''}`}
          >
            <i className="fas fa-chart-line"></i>
            My Progress
          </Link>
        </li>
      </>
    );
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <Link to={isAuthenticated ? `/${user.role}/dashboard` : "/"} className="logo">
          <span className="logo-text">Faculty Upgradation ERP</span>
        </Link>
        
        <button 
          className="menu-toggle" 
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
        
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <ul>
            {getNavLinks()}
            
            {isAuthenticated && (
              <li className="mobile-only">
                <button 
                  onClick={handleLogout} 
                  className="nav-link btn-logout"
                  style={{ width: '100%', textAlign: 'left' }}
                >
                  <i className="fas fa-sign-out-alt"></i>
                  Logout
                </button>
              </li>
            )}
          </ul>
          
          {isAuthenticated && (
            <div className="user-info">
              <span className="user-role">{user.role}</span>
              <span className="user-name">
                {user.role === 'student' ? <FaUserGraduate /> : <FaChalkboardTeacher />}
                {user.name}
              </span>
              <button 
                onClick={handleLogout} 
                className="btn-logout desktop-only"
              >
                <i className="fas fa-sign-out-alt"></i>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
