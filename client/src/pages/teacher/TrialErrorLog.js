import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import './trialErrorLog.css';

const TrialErrorLog = () => {
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'teaching',
    outcome: '',
    lessons: '',
    isPrivate: true,
    tags: ''
  });

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      setIsLoading(true);
      // Mock data
      setTimeout(() => {
        setLogs([
          {
            id: 1,
            title: 'Flipped Classroom Experiment',
            description: 'Tried implementing flipped classroom for Data Structures but students struggled with pre-class preparation',
            category: 'teaching_method',
            outcome: 'partial_success',
            lessons: 'Need better pre-class materials and clearer instructions',
            date: '2023-11-15',
            tags: ['flipped-classroom', 'data-structures', 'preparation'],
            isPrivate: true
          },
          {
            id: 2,
            title: 'Peer Review System Issues',
            description: 'Implemented peer review for programming assignments but faced quality inconsistency issues',
            category: 'assessment',
            outcome: 'failure',
            lessons: 'Students need detailed rubrics and training for effective peer review',
            date: '2023-10-28',
            tags: ['peer-review', 'assessment', 'rubrics'],
            isPrivate: true
          }
        ]);
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching logs:', error);
      toast.error('Failed to load trial logs');
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const newLog = {
        id: Math.floor(Math.random() * 1000),
        ...formData,
        date: new Date().toISOString().split('T')[0],
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean)
      };
      
      setLogs([newLog, ...logs]);
      toast.success('Trial log added successfully!');
      setShowForm(false);
      
      setFormData({
        title: '',
        description: '',
        category: 'teaching',
        outcome: '',
        lessons: '',
        isPrivate: true,
        tags: ''
      });
    } catch (error) {
      console.error('Error adding log:', error);
      toast.error('Failed to add trial log');
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getOutcomeIcon = (outcome) => {
    const icons = {
      success: 'fa-check-circle text-success',
      partial_success: 'fa-exclamation-circle text-warning',
      failure: 'fa-times-circle text-danger'
    };
    return icons[outcome] || 'fa-question-circle text-secondary';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      teaching_method: 'fa-chalkboard-teacher',
      assessment: 'fa-clipboard-check',
      technology: 'fa-laptop-code',
      curriculum: 'fa-book',
      other: 'fa-star'
    };
    return icons[category] || 'fa-lightbulb';
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading trial logs...</p>
      </div>
    );
  }

  return (
    <div className="trial-error-log">
      <div className="page-header">
        <div>
          <h1>Trial & Error Log</h1>
          <p>Private journal of teaching experiments, failures, and lessons learned</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Log New Trial'}
        </button>
      </div>
      
      {showForm && (
        <div className="log-form card">
          <h2>Log a New Trial</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Trial Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="What did you try?"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                >
                  <option value="teaching_method">Teaching Method</option>
                  <option value="assessment">Assessment</option>
                  <option value="technology">Technology</option>
                  <option value="curriculum">Curriculum</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="form-control"
                rows="4"
                placeholder="Describe what you tried and what happened"
                required
              ></textarea>
            </div>
            
            <div className="form-group">
              <label htmlFor="outcome">Outcome</label>
              <select
                id="outcome"
                name="outcome"
                value={formData.outcome}
                onChange={handleInputChange}
                className="form-control"
                required
              >
                <option value="">Select outcome...</option>
                <option value="success">Success</option>
                <option value="partial_success">Partial Success</option>
                <option value="failure">Failure</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="lessons">Lessons Learned</label>
              <textarea
                id="lessons"
                name="lessons"
                value={formData.lessons}
                onChange={handleInputChange}
                className="form-control"
                rows="3"
                placeholder="What did you learn from this experience?"
                required
              ></textarea>
            </div>
            
            <div className="form-group">
              <label htmlFor="tags">Tags (comma-separated)</label>
              <input
                type="text"
                id="tags"
                name="tags"
                value={formData.tags}
                onChange={handleInputChange}
                className="form-control"
                placeholder="e.g., flipped-classroom, assessment, technology"
              />
            </div>
            
            <div className="form-group">
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="isPrivate"
                  name="isPrivate"
                  checked={formData.isPrivate}
                  onChange={handleInputChange}
                />
                <label htmlFor="isPrivate">Keep this log private (only visible to you)</label>
              </div>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Save Log Entry
              </button>
              <button 
                type="button" 
                className="btn btn-outline"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      
      <div className="logs-container">
        {logs.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-journal-whills"></i>
            <h3>No trial logs yet</h3>
            <p>Start documenting your teaching experiments and what you learned from them</p>
            <button 
              className="btn btn-primary"
              onClick={() => setShowForm(true)}
            >
              Log Your First Trial
            </button>
          </div>
        ) : (
          <div className="logs-list">
            {logs.map((log) => (
              <div key={log.id} className="log-entry card">
                <div className="log-header">
                  <div className="log-title">
                    <h3>{log.title}</h3>
                    <div className="log-meta">
                      <span className="log-date">
                        <i className="far fa-calendar"></i> {formatDate(log.date)}
                      </span>
                      <span className="log-category">
                        <i className={`fas ${getCategoryIcon(log.category)}`}></i> {log.category.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                  <div className="log-outcome">
                    <i className={`fas ${getOutcomeIcon(log.outcome)}`}></i>
                    <span className="outcome-text">{log.outcome.replace('_', ' ')}</span>
                  </div>
                </div>
                
                <div className="log-content">
                  <div className="log-description">
                    <h4>What Happened</h4>
                    <p>{log.description}</p>
                  </div>
                  
                  <div className="log-lessons">
                    <h4>Lessons Learned</h4>
                    <p>{log.lessons}</p>
                  </div>
                  
                  {log.tags && log.tags.length > 0 && (
                    <div className="log-tags">
                      <h4>Tags</h4>
                      <div className="tags-list">
                        {log.tags.map((tag, index) => (
                          <span key={index} className="tag">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="log-actions">
                  <button className="btn btn-sm btn-outline">
                    <i className="fas fa-edit"></i> Edit
                  </button>
                  <button className="btn btn-sm btn-outline-danger">
                    <i className="fas fa-trash"></i> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrialErrorLog;
