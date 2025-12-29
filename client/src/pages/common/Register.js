import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import './auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
    role: 'student',
    department: '',
    employeeId: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    name,
    email,
    password,
    passwordConfirm,
    role,
    department,
    employeeId,
  } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Set axios defaults
  axios.defaults.withCredentials = true;
  axios.defaults.headers.common['Content-Type'] = 'application/json';

const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (password !== passwordConfirm) {
    toast.error('Passwords do not match');
    return;
  }

  try {
    setIsLoading(true);
    const userData = {
      name,
      email,
      password,
      role,
      ...(role === 'teacher' && { department, employeeId })
    };

    console.log('Sending registration data:', JSON.stringify(userData, null, 2));

    const response = await axios.post(
      'http://localhost:5000/api/v1/auth/register', 
      userData,
      {
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json',
        }
      }
    );
    
    console.log('Registration response:', response.data);
    toast.success('Registration successful! Please log in.');
    navigate('/login');
  } catch (error) {
    console.error('Full error object:', error);
    console.error('Error response data:', error.response?.data);
    
    let errorMessage = 'Registration failed. Please try again.';
    
    if (error.response?.data?.errors?.length > 0) {
      // Log the raw errors array for debugging
      console.log('Raw errors array:', error.response.data.errors);
      
      // Extract error messages from the errors array
      const errorMsgs = error.response.data.errors
        .map(err => {
          // Log each error object for debugging
          console.log('Error item:', err);
          if (typeof err === 'string') return err;
          if (err.msg) return err.msg;
          if (err.message) return err.message;
          return JSON.stringify(err);
        })
        .filter(Boolean)
        .join('\n');
        
      errorMessage = `Validation failed:\n${errorMsgs}`;
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.data) {
      errorMessage = `Server error: ${JSON.stringify(error.response.data)}`;
    }

    console.error('Error message to show:', errorMessage);
    toast.error(errorMessage, {
      duration: 5000,
      style: { whiteSpace: 'pre-line' }
    });
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join us today</p>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your full name"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={handleChange}
                className="form-control"
                placeholder="Create a password"
                minLength="8"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="passwordConfirm">Confirm Password</label>
              <input
                type="password"
                id="passwordConfirm"
                name="passwordConfirm"
                value={passwordConfirm}
                onChange={handleChange}
                className="form-control"
                placeholder="Confirm your password"
                minLength="8"
                required
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="role">I am a</label>
            <select
              id="role"
              name="role"
              value={role}
              onChange={handleChange}
              className="form-control"
              required
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>
          
          {role === 'teacher' && (
            <>
              <div className="form-group">
                <label htmlFor="department">Department</label>
                <input
                  type="text"
                  id="department"
                  name="department"
                  value={department}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter your department"
                  required={role === 'teacher'}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="employeeId">Employee ID</label>
                <input
                  type="text"
                  id="employeeId"
                  name="employeeId"
                  value={employeeId}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter your employee ID"
                  required={role === 'teacher'}
                />
              </div>
            </>
          )}
          
          <div className="form-group terms">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              required
            />
            <label htmlFor="terms">
              I agree to the <a href="/terms" className="text-link">Terms of Service</a> and{' '}
              <a href="/privacy" className="text-link">Privacy Policy</a>
            </label>
          </div>
          
          <button type="submit" className="btn btn-primary btn-block" disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        
        <div className="auth-footer">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
