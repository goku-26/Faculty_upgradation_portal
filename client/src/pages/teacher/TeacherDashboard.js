import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { placeholders } from '../../utils/placeholders';
import './teacherDashboard.css';

const TeacherDashboard = () => {
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalCredits: 0,
    pendingTasks: 0,
  });
  const [recentCourses, setRecentCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        // In a real app, you would fetch this data from your API
        // const [coursesRes, creditsRes] = await Promise.all([
        //   coursesAPI.getCourseStats(),
        //   creditsAPI.getCredits()
        // ]);
        
        // Mock data for now
        setTimeout(() => {
          setStats({
            totalCourses: 5,
            totalStudents: 128,
            totalCredits: 42,
            pendingTasks: 3,
          });
          
          setRecentCourses([
            { id: 1, title: 'Advanced Web Development', students: 32, progress: 75 },
            { id: 2, title: 'Machine Learning Basics', students: 28, progress: 45 },
            { id: 3, title: 'Data Structures', students: 45, progress: 90 },
          ]);
          
          setIsLoading(false);
        }, 800);
        
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        toast.error('Failed to load dashboard data');
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Teacher Dashboard</h1>
        <p>Welcome back! Here's what's happening with your courses.</p>
      </div>
      
      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)' }}>
            <i className="fas fa-book"></i>
          </div>
          <div className="stat-card-info">
            <h3>{stats.totalCourses}</h3>
            <p>Total Courses</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
            <i className="fas fa-users"></i>
          </div>
          <div className="stat-card-info">
            <h3>{stats.totalStudents}</h3>
            <p>Total Students</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }}>
            <i className="fas fa-star"></i>
          </div>
          <div className="stat-card-info">
            <h3>{stats.totalCredits}</h3>
            <p>Total Credits</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
            <i className="fas fa-tasks"></i>
          </div>
          <div className="stat-card-info">
            <h3>{stats.pendingTasks}</h3>
            <p>Pending Tasks</p>
          </div>
        </div>
      </div>
      
      {/* Recent Courses */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2>Recent Courses</h2>
          <Link to="/teacher/courses" className="btn btn-outline">View All</Link>
        </div>
        
        <div className="courses-grid">
          {recentCourses.map(course => (
            <div key={course.id} className="course-card">
              <div className="course-card-header">
                <h3>{course.title}</h3>
                <span className="course-students">{course.students} students</span>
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
              <div className="course-card-actions">
                <Link to={`/teacher/courses/${course.id}`} className="btn btn-sm btn-primary">
                  View Course
                </Link>
                <Link to={`/teacher/courses/${course.id}/analytics`} className="btn btn-sm btn-outline">
                  Analytics
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="dashboard-section">
        <h2>Quick Actions</h2>
        <div className="quick-actions">
          <Link to="/teacher/courses/new" className="action-card">
            <div className="action-icon">
              <i className="fas fa-plus"></i>
            </div>
            <h4>Create New Course</h4>
            <p>Start building a new course from scratch</p>
          </Link>
          
          <Link to="/teacher/innovation/new" className="action-card">
            <div className="action-icon">
              <i className="fas fa-lightbulb"></i>
            </div>
            <h4>Log Innovation</h4>
            <p>Record your teaching innovations</p>
          </Link>
          
          <Link to="/teacher/credits" className="action-card">
            <div className="action-icon">
              <i className="fas fa-star"></i>
            </div>
            <h4>View Credits</h4>
            <p>Check your professional development credits</p>
          </Link>
        </div>
      </div>
      
      {/* Recent Activity */}
      <div className="dashboard-section">
        <h2>Recent Activity</h2>
        <div className="activity-feed">
          <div className="activity-item">
            <div className="activity-icon">
              <i className="fas fa-comment-alt"></i>
            </div>
            <div className="activity-content">
              <p><strong>5 new comments</strong> on your Machine Learning course</p>
              <span className="activity-time">2 hours ago</span>
            </div>
          </div>
          
          <div className="activity-item">
            <div className="activity-icon">
              <i className="fas fa-tasks"></i>
            </div>
            <div className="activity-content">
              <p><strong>3 assignments</strong> need grading</p>
              <span className="activity-time">5 hours ago</span>
            </div>
          </div>
          
          <div className="activity-item">
            <div className="activity-icon">
              <i className="fas fa-user-plus"></i>
            </div>
            <div className="activity-content">
              <p><strong>12 new students</strong> enrolled in your Web Development course</p>
              <span className="activity-time">1 day ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
