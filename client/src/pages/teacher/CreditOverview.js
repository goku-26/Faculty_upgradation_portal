import React, { useState, useEffect } from 'react';
import { creditsAPI } from '../../services/api';
import { toast } from 'react-hot-toast';
import './creditOverview.css';

const CreditOverview = () => {
  const [credits, setCredits] = useState({
    total: 0,
    earned: 0,
    pending: 0,
    required: 100,
    expiryDate: '2024-12-31',
    history: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requestData, setRequestData] = useState({
    activity: '',
    date: new Date().toISOString().split('T')[0],
    credits: '',
    description: '',
    evidence: '',
  });

  useEffect(() => {
    fetchCreditData();
  }, []);

  const fetchCreditData = async () => {
    try {
      setIsLoading(true);
      // Mock data
      setTimeout(() => {
        setCredits({
          total: 75,
          earned: 65,
          pending: 10,
          required: 100,
          expiryDate: '2024-12-31',
          history: [
            {
              id: 1,
              activity: 'Teaching Innovation Workshop',
              date: '2023-10-15',
              credits: 20,
              status: 'approved',
              type: 'professional_development',
            },
            {
              id: 2,
              activity: 'Conference Presentation',
              date: '2023-09-22',
              credits: 15,
              status: 'approved',
              type: 'presentation',
            },
            {
              id: 3,
              activity: 'Research Paper Publication',
              date: '2023-11-05',
              credits: 30,
              status: 'approved',
              type: 'publication',
            },
            {
              id: 4,
              activity: 'Online Course Completion',
              date: '2023-11-20',
              credits: 10,
              status: 'pending',
              type: 'professional_development',
            },
          ],
        });
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching credit data:', error);
      toast.error('Failed to load credit information');
      setIsLoading(false);
    }
  };

  const handleRequestInputChange = (e) => {
    const { name, value } = e.target;
    setRequestData({
      ...requestData,
      [name]: value,
    });
  };

  const handleSubmitRequest = async (e) => {
    e.preventDefault();
    
    try {
      // Mock success
      toast.success('Credit request submitted successfully!');
      setShowRequestForm(false);
      
      // Reset form
      setRequestData({
        activity: '',
        date: new Date().toISOString().split('T')[0],
        credits: '',
        description: '',
        evidence: '',
      });
      
      // Add to history (in a real app, this would come from the API)
      const newRequest = {
        id: Math.floor(Math.random() * 1000),
        activity: requestData.activity,
        date: requestData.date,
        credits: parseInt(requestData.credits),
        status: 'pending',
        type: 'other',
      };
      
      setCredits({
        ...credits,
        history: [newRequest, ...credits.history],
        pending: credits.pending + parseInt(requestData.credits),
      });
    } catch (error) {
      console.error('Error submitting credit request:', error);
      toast.error('Failed to submit credit request');
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      approved: 'success',
      pending: 'warning',
      rejected: 'danger',
    };
    
    return (
      <span className={`status-badge ${statusClasses[status] || 'secondary'}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getActivityIcon = (type) => {
    const icons = {
      professional_development: 'graduation-cap',
      presentation: 'presentation',
      publication: 'file-alt',
      other: 'star',
    };
    
    return icons[type] || 'certificate';
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading credit information...</p>
      </div>
    );
  }

  const progressPercentage = Math.min((credits.earned / credits.required) * 100, 100);
  const remainingCredits = Math.max(credits.required - credits.earned, 0);
  const daysRemaining = Math.ceil((new Date(credits.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
  
  return (
    <div className="credit-overview">
      <div className="page-header">
        <div>
          <h1>Professional Development Credits</h1>
          <p>Track your progress and manage your professional development activities</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowRequestForm(!showRequestForm)}
        >
          {showRequestForm ? 'Cancel' : 'Request Credits'}
        </button>
      </div>
      
      {/* Credit Summary Cards */}
      <div className="credit-summary">
        <div className="credit-card total">
          <div className="credit-card-icon">
            <i className="fas fa-trophy"></i>
          </div>
          <div className="credit-card-content">
            <h3>{credits.earned} / {credits.required}</h3>
            <p>Credits Earned</p>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
        
        <div className="credit-card pending">
          <div className="credit-card-icon">
            <i className="fas fa-clock"></i>
          </div>
          <div className="credit-card-content">
            <h3>{credits.pending}</h3>
            <p>Pending Approval</p>
          </div>
        </div>
        
        <div className="credit-card remaining">
          <div className="credit-card-icon">
            <i className="fas fa-bullseye"></i>
          </div>
          <div className="credit-card-content">
            <h3>{remainingCredits}</h3>
            <p>Credits Remaining</p>
          </div>
        </div>
        
        <div className="credit-card deadline">
          <div className="credit-card-icon">
            <i className="far fa-calendar-alt"></i>
          </div>
          <div className="credit-card-content">
            <h3>{daysRemaining}</h3>
            <p>Days Until Deadline</p>
            <small>Expires: {formatDate(credits.expiryDate)}</small>
          </div>
        </div>
      </div>
      
      {/* Credit Request Form */}
      {showRequestForm && (
        <div className="credit-request-form card">
          <h2>Request Professional Development Credits</h2>
          <form onSubmit={handleSubmitRequest}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="activity">Activity Name</label>
                <input
                  type="text"
                  id="activity"
                  name="activity"
                  value={requestData.activity}
                  onChange={handleRequestInputChange}
                  className="form-control"
                  placeholder="e.g., Workshop on Teaching Innovation"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="date">Activity Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={requestData.date}
                  onChange={handleRequestInputChange}
                  className="form-control"
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="credits">Credits Requested</label>
                <input
                  type="number"
                  id="credits"
                  name="credits"
                  value={requestData.credits}
                  onChange={handleRequestInputChange}
                  className="form-control"
                  min="1"
                  placeholder="Enter number of credits"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="evidence">Evidence (URL)</label>
                <input
                  type="url"
                  id="evidence"
                  name="evidence"
                  value={requestData.evidence}
                  onChange={handleRequestInputChange}
                  className="form-control"
                  placeholder="Link to certificate or proof"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={requestData.description}
                onChange={handleRequestInputChange}
                className="form-control"
                rows="4"
                placeholder="Provide details about the activity and how it contributes to your professional development"
                required
              ></textarea>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Submit Request
              </button>
              <button 
                type="button" 
                className="btn btn-outline"
                onClick={() => setShowRequestForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      
      {/* Credit History */}
      <div className="credit-history">
        <div className="section-header">
          <h2>Credit History</h2>
          <div className="filters">
            <select className="form-control">
              <option value="all">All Activities</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
        
        {credits.history.length === 0 ? (
          <div className="empty-state">
            <i className="far fa-calendar-plus"></i>
            <h3>No credit history found</h3>
            <p>Your approved and pending credit requests will appear here</p>
          </div>
        ) : (
          <div className="history-table">
            <table>
              <thead>
                <tr>
                  <th>Activity</th>
                  <th>Date</th>
                  <th>Credits</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {credits.history.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="activity-info">
                        <i className={`fas fa-${getActivityIcon(item.type)}`}></i>
                        <span>{item.activity}</span>
                      </div>
                    </td>
                    <td>{formatDate(item.date)}</td>
                    <td>{item.credits}</td>
                    <td>{getStatusBadge(item.status)}</td>
                    <td>
                      <button className="btn-icon" title="View Details">
                        <i className="fas fa-eye"></i>
                      </button>
                      {item.status === 'pending' && (
                        <button className="btn-icon text-danger" title="Cancel Request">
                          <i className="fas fa-times"></i>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {/* Credit Guidelines */}
      <div className="credit-guidelines card">
        <h3>Credit Guidelines</h3>
        <div className="guidelines-grid">
          <div className="guideline-item">
            <i className="fas fa-chalkboard-teacher"></i>
            <h4>Teaching & Instruction</h4>
            <p>Up to 30 credits per year for developing and teaching new courses or innovative teaching methods.</p>
          </div>
          
          <div className="guideline-item">
            <i className="fas fa-graduation-cap"></i>
            <h4>Professional Development</h4>
            <p>Workshops, conferences, and training programs count towards your professional development credits.</p>
          </div>
          
          <div className="guideline-item">
            <i className="fas fa-book"></i>
            <h4>Research & Publication</h4>
            <p>Publishing research papers, articles, or books in recognized journals or publishers.</p>
          </div>
          
          <div className="guideline-item">
            <i className="fas fa-users"></i>
            <h4>Service & Leadership</h4>
            <p>Participation in academic committees, leadership roles, or community service related to education.</p>
          </div>
        </div>
        
        <div className="text-center mt-4">
          <a href="/credit-guidelines" className="btn btn-outline">
            View Full Guidelines
          </a>
        </div>
      </div>
    </div>
  );
};

export default CreditOverview;
