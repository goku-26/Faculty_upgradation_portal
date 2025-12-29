import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { placeholders } from '../../utils/placeholders';
import './studentDashboard.css';

const StudentDashboard = () => {
  const [stats, setStats] = useState({
    enrolledCourses: 0,
    completedCourses: 0,
    inProgress: 0,
    creditsEarned: 0,
  });
  
  const [recentCourses, setRecentCourses] = useState([]);
  const [upcomingDeadlines, setUpcomingDeadlines] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      
      // Mock data
      setTimeout(() => {
        setStats({
          enrolledCourses: 5,
          completedCourses: 2,
          inProgress: 3,
          creditsEarned: 15,
        });
        
        setRecentCourses([
          { 
            id: 1, 
            title: 'Advanced Web Development', 
            instructor: 'Dr. Sarah Johnson',
            progress: 75,
            nextLesson: 'React Hooks',
            dueDate: '2023-12-15',
            image: placeholders.webDev
          },
          { 
            id: 2, 
            title: 'Machine Learning Basics', 
            instructor: 'Prof. Michael Chen',
            progress: 30,
            nextLesson: 'Neural Networks',
            dueDate: '2023-12-20',
            image: placeholders.mlBasics
          },
          { 
            id: 3, 
            title: 'Data Structures & Algorithms', 
            instructor: 'Dr. Emily Wilson',
            progress: 15,
            nextLesson: 'Binary Trees',
            dueDate: '2023-12-10',
            image: placeholders.dsa
          },
        ]);
        
        setUpcomingDeadlines([
          {
            id: 1,
            courseId: 1,
            title: 'Final Project Submission',
            dueDate: '2023-12-15T23:59:00',
            type: 'assignment',
            course: 'Advanced Web Development'
          },
          {
            id: 2,
            courseId: 2,
            title: 'Quiz 3: Machine Learning',
            dueDate: '2023-12-10T12:00:00',
            type: 'quiz',
            course: 'Machine Learning Basics'
          },
          {
            id: 3,
            courseId: 3,
            title: 'Assignment 2: Binary Trees',
            dueDate: '2023-12-08T23:59:00',
            type: 'assignment',
            course: 'Data Structures & Algorithms'
          }
        ]);
        
        setIsLoading(false);
      }, 800);
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
      setIsLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getDaysRemaining = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `Due in ${diffDays} days`;
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard student-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, Student!</h1>
          <p>Here's what's happening with your learning journey.</p>
        </div>
        <Link to="/student/courses" className="btn btn-primary">
          Browse Courses
        </Link>
      </div>
      
      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)' }}>
            <i className="fas fa-book-open"></i>
          </div>
          <div className="stat-card-info">
            <h3>{stats.enrolledCourses}</h3>
            <p>Enrolled Courses</p>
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
            <h3>{stats.creditsEarned}</h3>
            <p>Credits Earned</p>
          </div>
        </div>
      </div>
      
      <div className="dashboard-content">
        {/* Recent Courses */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Continue Learning</h2>
            <Link to="/student/courses" className="btn btn-outline">View All Courses</Link>
          </div>
          
          <div className="courses-grid">
            {recentCourses.map((course) => (
              <div key={course.id} className="course-card">
                <div 
                  className="course-card-image"
                  style={{ 
                    backgroundImage: `url(${course.image || placeholders.course})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                >
                  <div className="course-progress">
                    <div className="progress-circle">
                      <svg className="progress-ring" viewBox="0 0 36 36">
                        <circle
                          className="progress-ring-circle"
                          stroke="#4f46e5"
                          strokeWidth="3"
                          fill="transparent"
                          r="16"
                          cx="18"
                          cy="18"
                          style={{
                            strokeDasharray: '100.48',
                            strokeDashoffset: `${100.48 - (course.progress * 1.0048)}`
                          }}
                        />
                      </svg>
                      <span>{course.progress}%</span>
                    </div>
                  </div>
                </div>
                <div className="course-card-content">
                  <h3>{course.title}</h3>
                  <p className="instructor">Instructor: {course.instructor}</p>
                  
                  <div className="course-meta">
                    <div className="meta-item">
                      <i className="fas fa-bookmark"></i>
                      <span>Next: {course.nextLesson}</span>
                    </div>
                    <div className="meta-item">
                      <i className="far fa-calendar-alt"></i>
                      <span>Due: {new Date(course.dueDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{course.progress}% Complete</span>
                  </div>
                  
                  <Link 
                    to={`/student/courses/${course.id}`} 
                    className="btn btn-primary btn-block"
                  >
                    Continue
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="dashboard-columns">
          {/* Upcoming Deadlines */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Upcoming Deadlines</h2>
              <Link to="/student/calendar" className="btn btn-outline">View Calendar</Link>
            </div>
            
            <div className="deadlines-list">
              {upcomingDeadlines.length === 0 ? (
                <div className="empty-state">
                  <i className="far fa-calendar-check"></i>
                  <p>No upcoming deadlines</p>
                </div>
              ) : (
                <ul>
                  {upcomingDeadlines.map((deadline) => (
                    <li key={deadline.id} className="deadline-item">
                      <div className={`deadline-icon ${deadline.type}`}>
                        {deadline.type === 'assignment' ? (
                          <i className="fas fa-pen-fancy"></i>
                        ) : (
                          <i className="fas fa-question-circle"></i>
                        )}
                      </div>
                      <div className="deadline-details">
                        <h4>{deadline.title}</h4>
                        <p className="deadline-course">{deadline.course}</p>
                        <p className="deadline-date">
                          <i className="far fa-clock"></i>
                          {formatDate(deadline.dueDate)}
                          <span className={`badge ${getDaysRemaining(deadline.dueDate).toLowerCase().includes('overdue') ? 'danger' : 'info'}`}>
                            {getDaysRemaining(deadline.dueDate)}
                          </span>
                        </p>
                      </div>
                      <div className="deadline-actions">
                        <Link 
                          to={`/student/courses/${deadline.courseId}/assignment/${deadline.id}`}
                          className="btn btn-sm btn-outline"
                        >
                          View
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          
          {/* Recent Activity */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Recent Activity</h2>
            </div>
            
            <div className="activity-feed">
              <div className="activity-item">
                <div className="activity-icon success">
                  <i className="fas fa-check"></i>
                </div>
                <div className="activity-content">
                  <p><strong>You completed</strong> "React Components" quiz</p>
                  <span className="activity-time">2 hours ago</span>
                </div>
              </div>
              
              <div className="activity-item">
                <div className="activity-icon primary">
                  <i className="fas fa-comment"></i>
                </div>
                <div className="activity-content">
                  <p><strong>New comment</strong> on your submission for Assignment 2</p>
                  <span className="activity-time">5 hours ago</span>
                </div>
              </div>
              
              <div className="activity-item">
                <div className="activity-icon info">
                  <i className="fas fa-book"></i>
                </div>
                <div className="activity-content">
                  <p><strong>New material added</strong> to "Machine Learning Basics"</p>
                  <span className="activity-time">1 day ago</span>
                </div>
              </div>
              
              <div className="activity-item">
                <div className="activity-icon warning">
                  <i className="fas fa-bell"></i>
                </div>
                <div className="activity-content">
                  <p><strong>Reminder:</strong> "Final Project" due in 3 days</p>
                  <span className="activity-time">2 days ago</span>
                </div>
              </div>
              
              <div className="activity-item">
                <div className="activity-icon success">
                  <i className="fas fa-trophy"></i>
                </div>
                <div className="activity-content">
                  <p><strong>Congratulations!</strong> You earned the "Web Development Pro" badge</p>
                  <span className="activity-time">3 days ago</span>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-3">
              <Link to="/student/activity" className="btn btn-sm btn-outline">
                View All Activity
              </Link>
            </div>
          </div>
        </div>
        
        {/* Recommended Courses */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recommended For You</h2>
            <Link to="/student/courses/browse" className="btn btn-outline">Browse More</Link>
          </div>
          
          <div className="recommended-courses">
            {[1, 2, 3].map((item) => (
              <div key={item} className="recommended-course">
                <div className="recommended-course-image">
                  <img 
                    src={placeholders.course} 
                    alt="Course thumbnail"
                  />
                </div>
                <div className="recommended-course-content">
                  <h4>Advanced React Patterns</h4>
                  <p className="instructor">By Dr. Sarah Johnson</p>
                  <div className="course-rating">
                    <div className="stars">
                      {[1, 2, 3, 4].map((star) => (
                        <i key={star} className="fas fa-star filled"></i>
                      ))}
                      <i className="fas fa-star"></i>
                      <span className="rating-text">4.8 (124 reviews)</span>
                    </div>
                  </div>
                  <div className="course-meta">
                    <span><i className="far fa-clock"></i> 12 hours</span>
                    <span><i className="fas fa-layer-group"></i> Advanced</span>
                  </div>
                  <button className="btn btn-primary btn-sm">Enroll Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
