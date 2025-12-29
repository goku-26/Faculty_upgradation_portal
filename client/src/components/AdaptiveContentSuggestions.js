import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import './adaptiveContentSuggestions.css';

const AdaptiveContentSuggestions = ({ studentId, currentCourse, performanceFlags }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSuggestion, setSelectedSuggestion] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    fetchAdaptiveSuggestions();
  }, [studentId, currentCourse, performanceFlags]);

  const fetchAdaptiveSuggestions = async () => {
    try {
      setIsLoading(true);
      
      // Mock API call - replace with actual API
      setTimeout(() => {
        const mockSuggestions = [
          {
            id: 1,
            type: 'remedial',
            title: 'JavaScript Fundamentals Refresher',
            description: 'Based on your quiz performance, we recommend reviewing basic JavaScript concepts',
            difficulty: 'beginner',
            estimatedTime: '2 hours',
            contentType: 'video',
            topics: ['variables', 'functions', 'arrays'],
            priority: 'high',
            reason: 'Low scores in recent JavaScript assessments',
            completionRate: 0
          },
          {
            id: 2,
            type: 'practice',
            title: 'React Hooks Practice Exercises',
            description: 'Additional practice problems to strengthen your understanding of React Hooks',
            difficulty: 'intermediate',
            estimatedTime: '3 hours',
            contentType: 'interactive',
            topics: ['useState', 'useEffect', 'useContext'],
            priority: 'medium',
            reason: 'Struggling with state management concepts',
            completionRate: 0
          },
          {
            id: 3,
            type: 'enrichment',
            title: 'Advanced React Patterns',
            description: 'Challenge yourself with advanced React patterns and best practices',
            difficulty: 'advanced',
            estimatedTime: '4 hours',
            contentType: 'project',
            topics: ['custom hooks', 'render props', 'compound components'],
            priority: 'low',
            reason: 'Excelling in current coursework',
            completionRate: 0
          },
          {
            id: 4,
            type: 'study_strategy',
            title: 'Effective Study Techniques',
            description: 'Learn proven study strategies to improve your learning efficiency',
            difficulty: 'beginner',
            estimatedTime: '1 hour',
            contentType: 'article',
            topics: ['time management', 'note taking', 'active recall'],
            priority: 'medium',
            reason: 'Inconsistent study patterns detected',
            completionRate: 0
          }
        ];

        // Filter suggestions based on performance flags
        let filteredSuggestions = mockSuggestions;
        
        if (performanceFlags?.includes('low_performance')) {
          filteredSuggestions = filteredSuggestions.filter(s => 
            s.type === 'remedial' || s.type === 'study_strategy'
          );
        }
        
        if (performanceFlags?.includes('high_performer')) {
          filteredSuggestions = filteredSuggestions.filter(s => 
            s.type === 'enrichment' || s.type === 'practice'
          );
        }

        setSuggestions(filteredSuggestions);
        setIsLoading(false);
      }, 1000);

    } catch (error) {
      console.error('Error fetching adaptive suggestions:', error);
      toast.error('Failed to load adaptive suggestions');
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSelectedSuggestion(suggestion);
    setShowDetails(true);
  };

  const handleStartContent = async (suggestion) => {
    try {
      // Mock API call to track content start
      await axios.post('/api/adaptive/start', {
        studentId,
        suggestionId: suggestion.id,
        contentType: suggestion.contentType
      });
      
      toast.success(`Starting: ${suggestion.title}`);
      // In a real app, navigate to the content
      console.log('Navigate to content:', suggestion);
      
    } catch (error) {
      console.error('Error starting content:', error);
      toast.error('Failed to start content');
    }
  };

  const handleDismissSuggestion = async (suggestionId) => {
    try {
      // Mock API call to dismiss suggestion
      await axios.post('/api/adaptive/dismiss', {
        studentId,
        suggestionId
      });
      
      setSuggestions(prev => prev.filter(s => s.id !== suggestionId));
      toast.success('Suggestion dismissed');
      
    } catch (error) {
      console.error('Error dismissing suggestion:', error);
      toast.error('Failed to dismiss suggestion');
    }
  };

  const getTypeIcon = (type) => {
    const icons = {
      remedial: 'fa-exclamation-triangle',
      practice: 'fa-dumbbell',
      enrichment: 'fa-trophy',
      study_strategy: 'fa-lightbulb'
    };
    return icons[type] || 'fa-book';
  };

  const getTypeColor = (type) => {
    const colors = {
      remedial: 'orange',
      practice: 'blue',
      enrichment: 'purple',
      study_strategy: 'green'
    };
    return colors[type] || 'gray';
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      beginner: 'green',
      intermediate: 'yellow',
      advanced: 'red'
    };
    return colors[difficulty] || 'gray';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'red',
      medium: 'yellow',
      low: 'green'
    };
    return colors[priority] || 'gray';
  };

  if (isLoading) {
    return (
      <div className="adaptive-suggestions-loading">
        <div className="loading-spinner"></div>
        <p>Analyzing your learning patterns...</p>
      </div>
    );
  }

  if (suggestions.length === 0) {
    return (
      <div className="adaptive-suggestions-empty">
        <i className="fas fa-brain"></i>
        <h3>No suggestions available</h3>
        <p>Keep learning to get personalized recommendations!</p>
      </div>
    );
  }

  return (
    <div className="adaptive-content-suggestions">
      <div className="suggestions-header">
        <h3>
          <i className="fas fa-magic"></i>
          Adaptive Learning Suggestions
        </h3>
        <p>Personalized content recommendations based on your performance</p>
      </div>

      <div className="suggestions-grid">
        {suggestions.map(suggestion => (
          <div key={suggestion.id} className="suggestion-card">
            <div className="suggestion-header">
              <div className="suggestion-type">
                <i className={`fas ${getTypeIcon(suggestion.type)}`}></i>
                <span className={`type-badge ${getTypeColor(suggestion.type)}`}>
                  {suggestion.type.replace('_', ' ')}
                </span>
              </div>
              <div className="suggestion-priority">
                <span className={`priority-badge ${getPriorityColor(suggestion.priority)}`}>
                  {suggestion.priority} priority
                </span>
              </div>
            </div>

            <div className="suggestion-content">
              <h4>{suggestion.title}</h4>
              <p>{suggestion.description}</p>
              
              <div className="suggestion-meta">
                <div className="meta-item">
                  <i className="fas fa-signal"></i>
                  <span>{suggestion.difficulty}</span>
                </div>
                <div className="meta-item">
                  <i className="fas fa-clock"></i>
                  <span>{suggestion.estimatedTime}</span>
                </div>
                <div className="meta-item">
                  <i className="fas fa-file-alt"></i>
                  <span>{suggestion.contentType}</span>
                </div>
              </div>

              <div className="suggestion-topics">
                {suggestion.topics.map((topic, index) => (
                  <span key={index} className="topic-tag">
                    {topic}
                  </span>
                ))}
              </div>

              <div className="suggestion-reason">
                <i className="fas fa-info-circle"></i>
                <span>{suggestion.reason}</span>
              </div>
            </div>

            <div className="suggestion-actions">
              <button 
                className="btn btn-primary btn-sm"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <i className="fas fa-eye"></i>
                View Details
              </button>
              <button 
                className="btn btn-outline btn-sm"
                onClick={() => handleStartContent(suggestion)}
              >
                <i className="fas fa-play"></i>
                Start
              </button>
              <button 
                className="btn btn-danger btn-sm"
                onClick={() => handleDismissSuggestion(suggestion.id)}
              >
                <i className="fas fa-times"></i>
                Dismiss
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Suggestion Details Modal */}
      {showDetails && selectedSuggestion && (
        <div className="suggestion-modal-overlay" onClick={() => setShowDetails(false)}>
          <div className="suggestion-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedSuggestion.title}</h3>
              <button 
                className="close-btn"
                onClick={() => setShowDetails(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="modal-content">
              <div className="suggestion-overview">
                <div className="overview-item">
                  <label>Type:</label>
                  <span className={`type-badge ${getTypeColor(selectedSuggestion.type)}`}>
                    {selectedSuggestion.type.replace('_', ' ')}
                  </span>
                </div>
                <div className="overview-item">
                  <label>Difficulty:</label>
                  <span className={`difficulty-badge ${getDifficultyColor(selectedSuggestion.difficulty)}`}>
                    {selectedSuggestion.difficulty}
                  </span>
                </div>
                <div className="overview-item">
                  <label>Estimated Time:</label>
                  <span>{selectedSuggestion.estimatedTime}</span>
                </div>
                <div className="overview-item">
                  <label>Content Type:</label>
                  <span>{selectedSuggestion.contentType}</span>
                </div>
              </div>

              <div className="suggestion-description">
                <h4>Description</h4>
                <p>{selectedSuggestion.description}</p>
              </div>

              <div className="suggestion-topics-detail">
                <h4>Topics Covered</h4>
                <div className="topics-list">
                  {selectedSuggestion.topics.map((topic, index) => (
                    <div key={index} className="topic-item">
                      <i className="fas fa-check-circle"></i>
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="suggestion-reason-detail">
                <h4>Why This Recommendation?</h4>
                <p>{selectedSuggestion.reason}</p>
              </div>

              <div className="suggestion-outcomes">
                <h4>Expected Learning Outcomes</h4>
                <ul>
                  <li>Improve understanding of core concepts</li>
                  <li>Build confidence in problem-solving</li>
                  <li>Enhance overall course performance</li>
                </ul>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className="btn btn-primary"
                onClick={() => handleStartContent(selectedSuggestion)}
              >
                <i className="fas fa-play"></i>
                Start Learning
              </button>
              <button 
                className="btn btn-outline"
                onClick={() => setShowDetails(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdaptiveContentSuggestions;
