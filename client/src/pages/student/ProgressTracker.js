import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { placeholders } from '../../utils/placeholders';
import { toast } from 'react-hot-toast';
import './progressTracker.css';

// Mock data for demonstration
const mockCourses = [
  {
    id: 1,
    title: 'Advanced Web Development',
    instructor: 'Dr. Sarah Johnson',
    progress: 75,
    credits: 3,
    status: 'in-progress',
    image: placeholders.webDev,
    lastAccessed: '2023-11-15T14:30:00Z',
    dueDate: '2023-12-30T23:59:00Z',
    modules: [
      { id: 1, title: 'Introduction', progress: 100 },
      { id: 2, title: 'React Fundamentals', progress: 80 },
      { id: 3, title: 'State Management', progress: 60 },
      { id: 4, title: 'Advanced Patterns', progress: 0 },
    ]
  },
  {
    id: 2,
    title: 'Machine Learning Basics',
    instructor: 'Prof. Michael Chen',
    progress: 30,
    credits: 4,
    status: 'in-progress',
    image: placeholders.mlBasics,
    lastAccessed: '2023-11-10T09:15:00Z',
    dueDate: '2024-01-15T23:59:00Z',
    modules: [
      { id: 1, title: 'Introduction to ML', progress: 100 },
      { id: 2, title: 'Supervised Learning', progress: 50 },
      { id: 3, title: 'Unsupervised Learning', progress: 0 },
      { id: 4, title: 'Neural Networks', progress: 0 },
    ]
  },
  {
    id: 3,
    title: 'Data Structures & Algorithms',
    instructor: 'Dr. Emily Wilson',
    progress: 100,
    credits: 3,
    status: 'completed',
    image: placeholders.dsa,
    completedOn: '2023-10-28T16:45:00Z',
    grade: 'A',
    modules: [
      { id: 1, title: 'Arrays & Strings', progress: 100 },
      { id: 2, title: 'Linked Lists', progress: 100 },
      { id: 3, title: 'Trees & Graphs', progress: 100 },
      { id: 4, title: 'Sorting & Searching', progress: 100 },
    ]
  },
  {
    id: 4,
    title: 'Database Systems',
    instructor: 'Dr. Robert Taylor',
    progress: 0,
    credits: 3,
    status: 'not-started',
    image: placeholders.course,
    startDate: '2024-01-10T00:00:00Z',
    modules: [
      { id: 1, title: 'Relational Databases', progress: 0 },
      { id: 2, title: 'SQL Queries', progress: 0 },
      { id: 3, title: 'Database Design', progress: 0 },
      { id: 4, title: 'NoSQL', progress: 0 },
    ]
  }
];

const ProgressTracker = () => {
  const [activeTab, setActiveTab] = useState('current');
  const [isLoading, setIsLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({
    totalCourses: 0,
    completedCourses: 0,
    inProgress: 0,
    totalCredits: 0,
    completionRate: 0
  });

  const fetchProgressData = useCallback(async () => {
    try {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Calculate stats
      const totalCourses = mockCourses.length;
      const completedCourses = mockCourses.filter(course => course.status === 'completed').length;
      const inProgress = mockCourses.filter(course => course.status === 'in-progress').length;
      const totalCredits = mockCourses
        .filter(course => course.status === 'completed')
        .reduce((sum, course) => sum + course.credits, 0);
      const completionRate = Math.round((completedCourses / totalCourses) * 100) || 0;
      
      setStats({
        totalCourses,
        completedCourses,
        inProgress,
        totalCredits,
        completionRate
      });
      
      setCourses(mockCourses);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching progress data:', error);
      toast.error('Failed to load progress data');
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProgressData();
  }, [fetchProgressData]);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getDaysRemaining = (dueDate) => {
    if (!dueDate) return null;
    
    const now = new Date();
    const due = new Date(dueDate);
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { text: 'Overdue', class: 'danger' };
    if (diffDays === 0) return { text: 'Due today', class: 'warning' };
    if (diffDays === 1) return { text: 'Due tomorrow', class: 'warning' };
    if (diffDays <= 7) return { text: `Due in ${diffDays} days`, class: 'warning' };
    return { text: `Due in ${diffDays} days`, class: 'info' };
  };

  const filteredCourses = courses.filter(course => {
    if (activeTab === 'current') {
      return course.status === 'in-progress' || course.status === 'not-started';
    } else if (activeTab === 'completed') {
      return course.status === 'completed';
    }
    return true;
  });

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading your progress...</p>
      </div>
    );
  }

  return (
    <div className="progress-tracker">
      <div className="progress-header">
        <div>
          <h1>My Learning Progress</h1>
          <p>Track your courses, monitor your progress, and achieve your learning goals.</p>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)' }}>
            <i className="fas fa-book-open"></i>
          </div>
          <div className="stat-card-info">
            <h3>{stats.totalCourses}</h3>
            <p>Total Courses</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="stat-card-info">
            <h3>{stats.completedCourses}</h3>
            <p>Completed</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }}>
            <i className="fas fa-spinner"></i>
          </div>
          <div className="stat-card-info">
            <h3>{stats.inProgress}</h3>
            <p>In Progress</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: 'rgba(236, 72, 153, 0.1)' }}>
            <i className="fas fa-star"></i>
          </div>
          <div className="stat-card-info">
            <h3>{stats.totalCredits}</h3>
            <p>Credits Earned</p>
          </div>
        </div>
      </div>
      
      <div className="progress-content">
        {/* Progress Overview */}
        <div className="progress-overview card">
          <div className="card-header">
            <h2>Progress Overview</h2>
          </div>
          <div className="card-body">
            <div className="completion-rate">
              <div className="completion-circle">
                <svg className="progress-ring" viewBox="0 0 120 120">
                  <circle
                    className="progress-ring-circle-bg"
                    stroke="#e2e8f0"
                    strokeWidth="10"
                    fill="transparent"
                    r="50"
                    cx="60"
                    cy="60"
                  />
                  <circle
                    className="progress-ring-circle"
                    stroke="#4f46e5"
                    strokeWidth="10"
                    fill="transparent"
                    r="50"
                    cx="60"
                    cy="60"
                    style={{
                      strokeDasharray: '314',
                      strokeDashoffset: 314 - (stats.completionRate * 3.14)
                    }}
                  />
                </svg>
                <div className="completion-percent">{stats.completionRate}%</div>
              </div>
              <div className="completion-details">
                <h3>Overall Completion</h3>
                <p>You've completed {stats.completedCourses} out of {stats.totalCourses} courses.</p>
                
                <div className="progress-bars">
                  <div className="progress-item">
                    <div className="progress-label">
                      <span>In Progress</span>
                      <span>{stats.inProgress} courses</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill in-progress"
                        style={{ width: `${(stats.inProgress / stats.totalCourses) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="progress-item">
                    <div className="progress-label">
                      <span>Completed</span>
                      <span>{stats.completedCourses} courses</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill completed"
                        style={{ width: `${(stats.completedCourses / stats.totalCourses) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="progress-item">
                    <div className="progress-label">
                      <span>Not Started</span>
                      <span>{stats.totalCourses - stats.completedCourses - stats.inProgress} courses</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill not-started"
                        style={{ 
                          width: `${((stats.totalCourses - stats.completedCourses - stats.inProgress) / stats.totalCourses) * 100}%` 
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Course Progress */}
        <div className="course-progress card">
          <div className="card-header">
            <h2>My Courses</h2>
            <div className="tabs">
              <button 
                className={`tab ${activeTab === 'current' ? 'active' : ''}`}
                onClick={() => setActiveTab('current')}
              >
                Current
              </button>
              <button 
                className={`tab ${activeTab === 'completed' ? 'active' : ''}`}
                onClick={() => setActiveTab('completed')}
              >
                Completed
              </button>
              <button 
                className={`tab ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All Courses
              </button>
            </div>
          </div>
          
          <div className="card-body">
            {filteredCourses.length === 0 ? (
              <div className="empty-state">
                <i className="far fa-folder-open"></i>
                <h3>No courses found</h3>
                <p>You don't have any {activeTab === 'completed' ? 'completed' : 'active'} courses yet.</p>
                <Link to="/student/courses" className="btn btn-primary">
                  Browse Courses
                </Link>
              </div>
            ) : (
              <div className="course-list">
                {filteredCourses.map(course => (
                  <div key={course.id} className="course-item">
                    <div className="course-image">
                      <img src={course.image} alt={course.title} />
                      {course.status === 'completed' && (
                        <div className="course-badge completed">
                          <i className="fas fa-check"></i> Completed
                        </div>
                      )}
                      {course.status === 'in-progress' && (
                        <div className="course-badge in-progress">
                          <i className="fas fa-spinner fa-spin"></i> In Progress
                        </div>
                      )}
                      {course.status === 'not-started' && (
                        <div className="course-badge not-started">
                          <i className="far fa-clock"></i> Not Started
                        </div>
                      )}
                    </div>
                    
                    <div className="course-details">
                      <div className="course-header">
                        <h3>{course.title}</h3>
                        <div className="course-meta">
                          <span className="instructor">By {course.instructor}</span>
                          {course.credits && (
                            <span className="credits">
                              <i className="fas fa-star"></i> {course.credits} Credits
                            </span>
                          )}
                          {course.grade && (
                            <span className="grade">Grade: {course.grade}</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="progress-container">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                        <div className="progress-text">{course.progress}% Complete</div>
                      </div>
                      
                      {course.modules && (
                        <div className="module-progress">
                          <h4>Modules</h4>
                          <div className="modules-list">
                            {course.modules.map((module, index) => (
                              <div key={module.id} className="module-item">
                                <div className="module-info">
                                  <span className="module-number">{index + 1}.</span>
                                  <span className="module-title">{module.title}</span>
                                </div>
                                <div className="module-progress-bar">
                                  <div 
                                    className={`progress-fill ${module.progress === 100 ? 'completed' : ''}`}
                                    style={{ width: `${module.progress}%` }}
                                  ></div>
                                  <span className="module-progress-text">{module.progress}%</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <div className="course-footer">
                        <div className="course-actions">
                          <Link 
                            to={`/student/courses/${course.id}`} 
                            className="btn btn-sm btn-primary"
                          >
                            {course.status === 'completed' ? 'View Course' : 'Continue Learning'}
                          </Link>
                          
                          {course.status === 'completed' && (
                            <button className="btn btn-sm btn-outline">
                              <i className="fas fa-certificate"></i> View Certificate
                            </button>
                          )}
                        </div>
                        
                        <div className="course-meta-details">
                          {course.lastAccessed && (
                            <div className="meta-item">
                              <i className="far fa-clock"></i>
                              <span>Last accessed: {formatDate(course.lastAccessed)}</span>
                            </div>
                          )}
                          
                          {course.dueDate && (
                            <div className="meta-item">
                              <i className="far fa-calendar-alt"></i>
                              <span className={getDaysRemaining(course.dueDate)?.class || ''}>
                                {getDaysRemaining(course.dueDate)?.text || 'No due date'}
                              </span>
                            </div>
                          )}
                          
                          {course.completedOn && (
                            <div className="meta-item">
                              <i className="far fa-calendar-check"></i>
                              <span>Completed on {formatDate(course.completedOn)}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        {/* Achievements */}
        <div className="achievements card">
          <div className="card-header">
            <h2>Achievements</h2>
            <Link to="/student/achievements" className="btn btn-sm btn-outline">
              View All
            </Link>
          </div>
          
          <div className="card-body">
            <div className="achievements-grid">
              <div className="achievement-item unlocked">
                <div className="achievement-icon">
                  <i className="fas fa-medal"></i>
                </div>
                <div className="achievement-details">
                  <h4>First Steps</h4>
                  <p>Complete your first lesson</p>
                  <span className="achievement-date">Earned on Oct 15, 2023</span>
                </div>
              </div>
              
              <div className="achievement-item unlocked">
                <div className="achievement-icon">
                  <i className="fas fa-trophy"></i>
                </div>
                <div className="achievement-details">
                  <h4>Course Master</h4>
                  <p>Complete your first course</p>
                  <span className="achievement-date">Earned on Oct 28, 2023</span>
                </div>
              </div>
              
              <div className="achievement-item locked">
                <div className="achievement-icon">
                  <i className="fas fa-award"></i>
                </div>
                <div className="achievement-details">
                  <h4>Perfect Score</h4>
                  <p>Score 100% on a quiz</p>
                  <span className="achievement-progress">3/5 quizzes completed</span>
                </div>
              </div>
              
              <div className="achievement-item locked">
                <div className="achievement-icon">
                  <i className="fas fa-star"></i>
                </div>
                <div className="achievement-details">
                  <h4>Rising Star</h4>
                  <p>Complete 5 courses</p>
                  <span className="achievement-progress">1/5 courses completed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
