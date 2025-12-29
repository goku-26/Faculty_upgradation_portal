import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import './studentAnalytics.css';

const StudentAnalytics = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [students, setStudents] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalStudents: 0,
    averageProgress: 0,
    lowPerformers: [],
    highPerformers: [],
    atRiskStudents: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    progressThreshold: 50,
    engagementThreshold: 60,
    sortBy: 'progress'
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      fetchStudentAnalytics();
    }
  }, [selectedCourse, filters]);

  const fetchCourses = async () => {
    try {
      setIsLoading(true);
      // Mock courses data
      setTimeout(() => {
        setCourses([
          { id: 1, title: 'Advanced Web Development', students: 45 },
          { id: 2, title: 'Machine Learning Basics', students: 32 },
          { id: 3, title: 'Data Structures & Algorithms', students: 28 }
        ]);
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching courses:', error);
      toast.error('Failed to load courses');
      setIsLoading(false);
    }
  };

  const fetchStudentAnalytics = async () => {
    try {
      setIsLoading(true);
      // Mock student analytics data
      setTimeout(() => {
        const mockStudents = [
          {
            id: 1,
            name: 'Alice Johnson',
            email: 'alice@example.com',
            progress: 85,
            engagement: 92,
            lastActive: '2023-11-20',
            assignmentsCompleted: 8,
            assignmentsTotal: 10,
            quizScores: [88, 92, 85, 90],
            averageScore: 89,
            riskLevel: 'low',
            flags: []
          },
          {
            id: 2,
            name: 'Bob Smith',
            email: 'bob@example.com',
            progress: 45,
            engagement: 38,
            lastActive: '2023-11-10',
            assignmentsCompleted: 3,
            assignmentsTotal: 10,
            quizScores: [65, 58, 62, 60],
            averageScore: 61,
            riskLevel: 'high',
            flags: ['low_progress', 'low_engagement', 'inactive']
          },
          {
            id: 3,
            name: 'Carol Davis',
            email: 'carol@example.com',
            progress: 72,
            engagement: 78,
            lastActive: '2023-11-18',
            assignmentsCompleted: 6,
            assignmentsTotal: 10,
            quizScores: [75, 80, 72, 78],
            averageScore: 76,
            riskLevel: 'medium',
            flags: ['late_assignments']
          },
          {
            id: 4,
            name: 'David Wilson',
            email: 'david@example.com',
            progress: 95,
            engagement: 98,
            lastActive: '2023-11-22',
            assignmentsCompleted: 10,
            assignmentsTotal: 10,
            quizScores: [95, 98, 92, 96],
            averageScore: 95,
            riskLevel: 'low',
            flags: ['top_performer']
          },
          {
            id: 5,
            name: 'Emma Brown',
            email: 'emma@example.com',
            progress: 30,
            engagement: 25,
            lastActive: '2023-11-05',
            assignmentsCompleted: 2,
            assignmentsTotal: 10,
            quizScores: [45, 48, 42, 40],
            averageScore: 44,
            riskLevel: 'critical',
            flags: ['low_progress', 'low_engagement', 'inactive', 'failing']
          }
        ];

        setStudents(mockStudents);
        
        // Calculate analytics
        const totalStudents = mockStudents.length;
        const averageProgress = Math.round(
          mockStudents.reduce((sum, student) => sum + student.progress, 0) / totalStudents
        );
        
        const lowPerformers = mockStudents.filter(
          student => student.progress < filters.progressThreshold
        );
        
        const highPerformers = mockStudents.filter(
          student => student.progress >= 85 && student.averageScore >= 85
        );
        
        const atRiskStudents = mockStudents.filter(
          student => student.riskLevel === 'high' || student.riskLevel === 'critical'
        );

        setAnalytics({
          totalStudents,
          averageProgress,
          lowPerformers,
          highPerformers,
          atRiskStudents
        });
        
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      toast.error('Failed to load student analytics');
      setIsLoading(false);
    }
  };

  const handleFilterChange = (filterName, value) => {
    setFilters({
      ...filters,
      [filterName]: value
    });
  };

  const getRiskLevelColor = (riskLevel) => {
    const colors = {
      low: 'success',
      medium: 'warning',
      high: 'danger',
      critical: 'danger'
    };
    return colors[riskLevel] || 'secondary';
  };

  const getFlagColor = (flag) => {
    const colors = {
      low_progress: 'warning',
      low_engagement: 'danger',
      inactive: 'danger',
      late_assignments: 'warning',
      failing: 'danger',
      top_performer: 'success'
    };
    return colors[flag] || 'secondary';
  };

  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getDaysSinceActive = (lastActive) => {
    const now = new Date();
    const last = new Date(lastActive);
    const diffTime = Math.abs(now - last);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const sendReminder = async (studentId) => {
    try {
      toast.success('Reminder sent to student');
      // In real app, this would call an API
    } catch (error) {
      toast.error('Failed to send reminder');
    }
  };

  const exportAnalytics = () => {
    // Export functionality
    toast.success('Analytics exported successfully');
  };

  if (isLoading && !selectedCourse) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading courses...</p>
      </div>
    );
  }

  return (
    <div className="student-analytics">
      <div className="page-header">
        <div>
          <h1>Student Analytics</h1>
          <p>Monitor student performance and identify those who need support</p>
        </div>
        <button className="btn btn-primary" onClick={exportAnalytics}>
          <i className="fas fa-download"></i> Export Report
        </button>
      </div>

      {/* Course Selection */}
      <div className="course-selection card">
        <h2>Select Course</h2>
        <div className="course-grid">
          {courses.map(course => (
            <button
              key={course.id}
              className={`course-card ${selectedCourse?.id === course.id ? 'active' : ''}`}
              onClick={() => setSelectedCourse(course)}
            >
              <h3>{course.title}</h3>
              <p>{course.students} students enrolled</p>
            </button>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <>
          {/* Analytics Overview */}
          <div className="analytics-overview">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="stat-content">
                  <h3>{analytics.totalStudents}</h3>
                  <p>Total Students</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-chart-line"></i>
                </div>
                <div className="stat-content">
                  <h3>{analytics.averageProgress}%</h3>
                  <p>Average Progress</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-exclamation-triangle"></i>
                </div>
                <div className="stat-content">
                  <h3>{analytics.lowPerformers.length}</h3>
                  <p>Low Performers</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-user-clock"></i>
                </div>
                <div className="stat-content">
                  <h3>{analytics.atRiskStudents.length}</h3>
                  <p>At Risk Students</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="filters-section card">
            <h3>Filters & Settings</h3>
            <div className="filters-grid">
              <div className="filter-group">
                <label>Progress Threshold (%)</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={filters.progressThreshold}
                  onChange={(e) => handleFilterChange('progressThreshold', parseInt(e.target.value))}
                  className="range-slider"
                />
                <span>{filters.progressThreshold}%</span>
              </div>
              
              <div className="filter-group">
                <label>Engagement Threshold (%)</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={filters.engagementThreshold}
                  onChange={(e) => handleFilterChange('engagementThreshold', parseInt(e.target.value))}
                  className="range-slider"
                />
                <span>{filters.engagementThreshold}%</span>
              </div>
              
              <div className="filter-group">
                <label>Sort By</label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  className="form-control"
                >
                  <option value="progress">Progress</option>
                  <option value="engagement">Engagement</option>
                  <option value="name">Name</option>
                  <option value="risk">Risk Level</option>
                </select>
              </div>
            </div>
          </div>

          {/* At Risk Students Alert */}
          {analytics.atRiskStudents.length > 0 && (
            <div className="at-risk-alert card alert-danger">
              <div className="alert-header">
                <i className="fas fa-exclamation-triangle"></i>
                <h3>At Risk Students Detected</h3>
              </div>
              <p>{analytics.atRiskStudents.length} students require immediate attention</p>
              <button className="btn btn-danger" onClick={() => {
                // Scroll to at risk students section
                document.getElementById('at-risk-students').scrollIntoView({ behavior: 'smooth' });
              }}>
                View At Risk Students
              </button>
            </div>
          )}

          {/* Students Table */}
          <div className="students-table card">
            <div className="table-header">
              <h3>Student Performance</h3>
              <div className="table-actions">
                <input
                  type="text"
                  placeholder="Search students..."
                  className="search-input"
                />
              </div>
            </div>
            
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Progress</th>
                    <th>Engagement</th>
                    <th>Assignments</th>
                    <th>Avg Score</th>
                    <th>Risk Level</th>
                    <th>Flags</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.id} className={student.riskLevel === 'critical' ? 'critical-row' : ''}>
                      <td>
                        <div className="student-info">
                          <div className="student-avatar">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="student-details">
                            <h4>{student.name}</h4>
                            <p>{student.email}</p>
                            <small>Last active: {formatDate(student.lastActive)} ({getDaysSinceActive(student.lastActive)} days ago)</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="progress-cell">
                          <div className="progress-bar">
                            <div 
                              className={`progress-fill ${student.progress < 50 ? 'danger' : student.progress < 75 ? 'warning' : 'success'}`}
                              style={{ width: `${student.progress}%` }}
                            ></div>
                          </div>
                          <span>{student.progress}%</span>
                        </div>
                      </td>
                      <td>
                        <div className="engagement-cell">
                          <div className="engagement-bar">
                            <div 
                              className={`engagement-fill ${student.engagement < 50 ? 'danger' : student.engagement < 75 ? 'warning' : 'success'}`}
                              style={{ width: `${student.engagement}%` }}
                            ></div>
                          </div>
                          <span>{student.engagement}%</span>
                        </div>
                      </td>
                      <td>
                        <span className="assignment-count">
                          {student.assignmentsCompleted}/{student.assignmentsTotal}
                        </span>
                      </td>
                      <td>
                        <span className={`score ${student.averageScore < 60 ? 'danger' : student.averageScore < 75 ? 'warning' : 'success'}`}>
                          {student.averageScore}%
                        </span>
                      </td>
                      <td>
                        <span className={`risk-badge ${getRiskLevelColor(student.riskLevel)}`}>
                          {student.riskLevel}
                        </span>
                      </td>
                      <td>
                        <div className="flags">
                          {student.flags.map((flag, index) => (
                            <span key={index} className={`flag ${getFlagColor(flag)}`}>
                              {flag.replace('_', ' ')}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-icon" title="View Details">
                            <i className="fas fa-eye"></i>
                          </button>
                          <button className="btn-icon" title="Send Message">
                            <i className="fas fa-envelope"></i>
                          </button>
                          {student.riskLevel === 'high' || student.riskLevel === 'critical' ? (
                            <button 
                              className="btn-icon text-danger" 
                              title="Send Reminder"
                              onClick={() => sendReminder(student.id)}
                            >
                              <i className="fas fa-bell"></i>
                            </button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* At Risk Students Section */}
          {analytics.atRiskStudents.length > 0 && (
            <div id="at-risk-students" className="at-risk-section card">
              <h3>At Risk Students - Immediate Action Required</h3>
              <div className="at-risk-grid">
                {analytics.atRiskStudents.map(student => (
                  <div key={student.id} className="at-risk-student-card">
                    <div className="student-header">
                      <div className="student-avatar">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="student-info">
                        <h4>{student.name}</h4>
                        <span className={`risk-badge ${getRiskLevelColor(student.riskLevel)}`}>
                          {student.riskLevel} risk
                        </span>
                      </div>
                    </div>
                    
                    <div className="risk-metrics">
                      <div className="metric">
                        <span className="label">Progress:</span>
                        <span className="value danger">{student.progress}%</span>
                      </div>
                      <div className="metric">
                        <span className="label">Engagement:</span>
                        <span className="value danger">{student.engagement}%</span>
                      </div>
                      <div className="metric">
                        <span className="label">Last Active:</span>
                        <span className="value">{getDaysSinceActive(student.lastActive)} days ago</span>
                      </div>
                    </div>
                    
                    <div className="recommended-actions">
                      <h4>Recommended Actions:</h4>
                      <ul>
                        {student.flags.includes('inactive') && <li>Send engagement reminder</li>}
                        {student.flags.includes('low_progress') && <li>Schedule one-on-one meeting</li>}
                        {student.flags.includes('failing') && <li>Offer additional tutoring</li>}
                        {student.flags.includes('late_assignments') && <li>Review assignment deadlines</li>}
                      </ul>
                    </div>
                    
                    <div className="action-buttons">
                      <button className="btn btn-primary btn-sm" onClick={() => sendReminder(student.id)}>
                        Send Reminder
                      </button>
                      <button className="btn btn-outline btn-sm">
                        View Profile
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default StudentAnalytics;
