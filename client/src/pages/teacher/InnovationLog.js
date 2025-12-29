import React, { useState, useEffect } from 'react';
import { innovationAPI } from '../../services/api';
import { toast } from 'react-hot-toast';
import './innovationLog.css';

const InnovationLog = () => {
  const [innovations, setInnovations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'teaching',
    implementationDate: '',
    outcomes: '',
    evidenceUrl: '',
    isPublished: false,
  });
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchInnovations();
  }, []);

  const fetchInnovations = async () => {
    try {
      setIsLoading(true);
      // const response = await innovationAPI.getInnovations();
      // setInnovations(response.data.data);
      
      // Mock data
      setTimeout(() => {
        setInnovations([
          {
            id: 1,
            title: 'Flipped Classroom Model',
            description: 'Implemented a flipped classroom approach for the Data Structures course, resulting in improved student engagement and understanding.',
            category: 'teaching',
            implementationDate: '2023-09-15',
            outcomes: '20% increase in student performance, higher class participation',
            evidenceUrl: 'https://example.com/evidence1',
            isPublished: true,
            createdAt: '2023-09-20T10:30:00Z',
          },
          {
            id: 2,
            title: 'Gamification of Learning',
            description: 'Introduced game elements in the Web Development course to enhance student motivation and learning outcomes.',
            category: 'pedagogy',
            implementationDate: '2023-10-05',
            outcomes: '15% increase in assignment completion rate, positive student feedback',
            evidenceUrl: 'https://example.com/evidence2',
            isPublished: true,
            createdAt: '2023-10-10T14:15:00Z',
          },
          {
            id: 3,
            title: 'Peer Review System',
            description: 'Developed a peer review system for programming assignments to promote collaborative learning.',
            category: 'assessment',
            implementationDate: '2023-11-01',
            outcomes: 'Improved code quality, reduced grading time by 30%',
            evidenceUrl: 'https://example.com/evidence3',
            isPublished: false,
            createdAt: '2023-11-05T09:20:00Z',
          },
        ]);
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching innovations:', error);
      toast.error('Failed to load innovation log');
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
      // const response = await innovationAPI.logInnovation(formData);
      // toast.success('Innovation logged successfully!');
      // setShowForm(false);
      // fetchInnovations();
      
      // Mock success
      toast.success('Innovation logged successfully!');
      setShowForm(false);
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        category: 'teaching',
        implementationDate: '',
        outcomes: '',
        evidenceUrl: '',
        isPublished: false,
      });
      
      // Add the new innovation to the list
      const newInnovation = {
        id: Math.floor(Math.random() * 1000),
        ...formData,
        createdAt: new Date().toISOString(),
      };
      
      setInnovations([newInnovation, ...innovations]);
    } catch (error) {
      console.error('Error logging innovation:', error);
      toast.error('Failed to log innovation');
    }
  };

  const handlePublishToggle = async (id, currentStatus) => {
    try {
      // await innovationAPI.updateInnovation(id, { isPublished: !currentStatus });
      // toast.success(`Innovation ${!currentStatus ? 'published' : 'unpublished'} successfully`);
      // fetchInnovations();
      
      // Mock update
      setInnovations(innovations.map(innovation => 
        innovation.id === id 
          ? { ...innovation, isPublished: !currentStatus } 
          : innovation
      ));
      toast.success(`Innovation ${!currentStatus ? 'published' : 'unpublished'} successfully`);
    } catch (error) {
      console.error('Error updating innovation status:', error);
      toast.error('Failed to update innovation status');
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const filteredInnovations = activeTab === 'all' 
    ? innovations 
    : innovations.filter(innovation => 
        activeTab === 'published' 
          ? innovation.isPublished 
          : !innovation.isPublished
      );

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading innovation log...</p>
      </div>
    );
  }

  return (
    <div className="innovation-log">
      <div className="page-header">
        <div>
          <h1>Innovation Log</h1>
          <p>Track and manage your teaching innovations and improvements</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Log New Innovation'}
        </button>
      </div>
      
      {showForm && (
        <div className="innovation-form card">
          <h2>Log a New Innovation</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Innovation Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Enter innovation title"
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
                  <option value="teaching">Teaching Method</option>
                  <option value="assessment">Assessment</option>
                  <option value="technology">Technology Integration</option>
                  <option value="pedagogy">Pedagogy</option>
                  <option value="curriculum">Curriculum Development</option>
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
                placeholder="Describe the innovation, including the problem it addresses and how it was implemented"
                required
              ></textarea>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="implementationDate">Implementation Date</label>
                <input
                  type="date"
                  id="implementationDate"
                  name="implementationDate"
                  value={formData.implementationDate}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="evidenceUrl">Evidence URL (Optional)</label>
                <input
                  type="url"
                  id="evidenceUrl"
                  name="evidenceUrl"
                  value={formData.evidenceUrl}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="https://example.com/evidence"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="outcomes">Outcomes & Impact</label>
              <textarea
                id="outcomes"
                name="outcomes"
                value={formData.outcomes}
                onChange={handleInputChange}
                className="form-control"
                rows="3"
                placeholder="Describe the outcomes and impact of this innovation"
                required
              ></textarea>
            </div>
            
            <div className="form-group">
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="isPublished"
                  name="isPublished"
                  checked={formData.isPublished}
                  onChange={handleInputChange}
                />
                <label htmlFor="isPublished">Publish this innovation to share with others</label>
              </div>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Save Innovation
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
      
      <div className="innovation-filters">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Innovations
          </button>
          <button 
            className={`tab ${activeTab === 'published' ? 'active' : ''}`}
            onClick={() => setActiveTab('published')}
          >
            Published
          </button>
          <button 
            className={`tab ${activeTab === 'drafts' ? 'active' : ''}`}
            onClick={() => setActiveTab('drafts')}
          >
            Drafts
          </button>
        </div>
        
        <div className="search-box">
          <input 
            type="text" 
            placeholder="Search innovations..." 
            className="form-control"
          />
          <i className="fas fa-search"></i>
        </div>
      </div>
      
      <div className="innovations-grid">
        {filteredInnovations.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-lightbulb"></i>
            <h3>No innovations found</h3>
            <p>Get started by logging your first teaching innovation</p>
            <button 
              className="btn btn-primary"
              onClick={() => setShowForm(true)}
            >
              Log Innovation
            </button>
          </div>
        ) : (
          filteredInnovations.map((innovation) => (
            <div key={innovation.id} className="innovation-card card">
              <div className="innovation-card-header">
                <h3>{innovation.title}</h3>
                <span className={`status-badge ${innovation.isPublished ? 'published' : 'draft'}`}>
                  {innovation.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>
              
              <div className="innovation-meta">
                <span className="meta-item">
                  <i className="fas fa-tag"></i> {innovation.category}
                </span>
                <span className="meta-item">
                  <i className="far fa-calendar-alt"></i> {formatDate(innovation.implementationDate)}
                </span>
                {innovation.evidenceUrl && (
                  <a 
                    href={innovation.evidenceUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="meta-item"
                  >
                    <i className="fas fa-link"></i> View Evidence
                  </a>
                )}
              </div>
              
              <div className="innovation-content">
                <h4>Description</h4>
                <p>{innovation.description}</p>
                
                <h4>Outcomes & Impact</h4>
                <p>{innovation.outcomes}</p>
              </div>
              
              <div className="innovation-actions">
                <button 
                  className={`btn btn-sm ${innovation.isPublished ? 'btn-outline-warning' : 'btn-outline-success'}`}
                  onClick={() => handlePublishToggle(innovation.id, innovation.isPublished)}
                >
                  {innovation.isPublished ? 'Unpublish' : 'Publish'}
                </button>
                <button className="btn btn-sm btn-outline-primary">
                  Edit
                </button>
                <button className="btn btn-sm btn-outline-danger">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default InnovationLog;
