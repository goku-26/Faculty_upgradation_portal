import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import './performanceReport.css';

const PerformanceReport = () => {
  const [reports, setReports] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    type: 'quarterly',
    period: '',
    courses: [],
    metrics: ['student_progress', 'teaching_effectiveness', 'engagement'],
    achievements: '',
    challenges: '',
    improvements: '',
    goals: '',
    additional_notes: '',
    isDraft: true
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setIsLoading(true);
      // Mock reports data
      setTimeout(() => {
        setReports([
          {
            id: 1,
            title: 'Q3 2023 Performance Report',
            type: 'quarterly',
            period: '2023-Q3',
            status: 'submitted',
            submittedDate: '2023-10-15',
            reviewedBy: 'Department Head',
            reviewDate: '2023-10-20',
            courses: ['Advanced Web Development', 'Machine Learning Basics'],
            metrics: {
              student_progress: 85,
              teaching_effectiveness: 92,
              engagement: 88,
              innovation_hours: 12
            },
            summary: 'Strong performance in student engagement and teaching effectiveness with notable improvements in course delivery methods.',
            achievements: 'Implemented flipped classroom methodology, increased student participation by 25%',
            challenges: 'Time management with large class sizes, adapting to new technology requirements',
            improvements: 'Developed new assessment rubrics, integrated interactive learning tools',
            goals: 'Increase student satisfaction scores, complete advanced certification in educational technology'
          },
          {
            id: 2,
            title: 'Mid-Year Review 2023',
            type: 'mid_year',
            period: '2023-Mid',
            status: 'draft',
            lastModified: '2023-11-10',
            courses: ['Data Structures & Algorithms'],
            metrics: {
              student_progress: 78,
              teaching_effectiveness: 85,
              engagement: 80,
              innovation_hours: 8
            },
            summary: 'Progress made in curriculum development with focus on practical applications.',
            achievements: 'Redesigned course curriculum to include more hands-on projects',
            challenges: 'Balancing theoretical concepts with practical implementation',
            improvements: 'Added weekly coding challenges, peer review sessions',
            goals: 'Complete course material updates, improve student feedback mechanisms'
          }
        ]);
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching reports:', error);
      toast.error('Failed to load performance reports');
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'metrics') {
      const updatedMetrics = checked 
        ? [...formData.metrics, value]
        : formData.metrics.filter(metric => metric !== value);
      setFormData({
        ...formData,
        metrics: updatedMetrics
      });
    } else if (name === 'courses') {
      const updatedCourses = checked 
        ? [...formData.courses, value]
        : formData.courses.filter(course => course !== value);
      setFormData({
        ...formData,
        courses: updatedCourses
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === 'checkbox' ? checked : value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const newReport = {
        id: Math.floor(Math.random() * 1000),
        ...formData,
        status: formData.isDraft ? 'draft' : 'submitted',
        submittedDate: formData.isDraft ? null : new Date().toISOString().split('T')[0],
        lastModified: new Date().toISOString().split('T')[0]
      };
      
      setReports([newReport, ...reports]);
      toast.success(`Performance report ${formData.isDraft ? 'saved as draft' : 'submitted'} successfully!`);
      setShowForm(false);
      
      setFormData({
        title: '',
        type: 'quarterly',
        period: '',
        courses: [],
        metrics: ['student_progress', 'teaching_effectiveness', 'engagement'],
        achievements: '',
        challenges: '',
        improvements: '',
        goals: '',
        additional_notes: '',
        isDraft: true
      });
    } catch (error) {
      console.error('Error submitting report:', error);
      toast.error('Failed to submit performance report');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      submitted: 'success',
      draft: 'warning',
      under_review: 'info',
      approved: 'success',
      rejected: 'danger'
    };
    return colors[status] || 'secondary';
  };

  const getTypeIcon = (type) => {
    const icons = {
      quarterly: 'fa-calendar-alt',
      mid_year: 'fa-calendar-week',
      annual: 'fa-calendar',
      special: 'fa-star'
    };
    return icons[type] || 'fa-file-alt';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const deleteReport = async (reportId) => {
    try {
      setReports(reports.filter(report => report.id !== reportId));
      toast.success('Report deleted successfully');
    } catch (error) {
      toast.error('Failed to delete report');
    }
  };

  const submitReport = async (reportId) => {
    try {
      setReports(reports.map(report => 
        report.id === reportId 
          ? { ...report, status: 'submitted', submittedDate: new Date().toISOString().split('T')[0] }
          : report
      ));
      toast.success('Report submitted for review');
    } catch (error) {
      toast.error('Failed to submit report');
    }
  };

  const exportReport = async (reportId) => {
    try {
      toast.success('Report exported successfully');
    } catch (error) {
      toast.error('Failed to export report');
    }
  };

  const availableCourses = [
    'Advanced Web Development',
    'Machine Learning Basics',
    'Data Structures & Algorithms',
    'Database Systems',
    'Mobile App Development',
    'Cloud Computing'
  ];

  const availableMetrics = [
    { id: 'student_progress', label: 'Student Progress', description: 'Overall student learning outcomes' },
    { id: 'teaching_effectiveness', label: 'Teaching Effectiveness', description: 'Teaching methodology and delivery' },
    { id: 'engagement', label: 'Student Engagement', description: 'Class participation and interaction' },
    { id: 'innovation_hours', label: 'Innovation Hours', description: 'Teaching innovation and development' },
    { id: 'research_contributions', label: 'Research Contributions', description: 'Academic research and publications' },
    { id: 'professional_development', label: 'Professional Development', description: 'Skills enhancement and training' }
  ];

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading performance reports...</p>
      </div>
    );
  }

  return (
    <div className="performance-report">
      <div className="page-header">
        <div>
          <h1>Performance Reports</h1>
          <p>Submit and track your teaching performance evaluations</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Create Report'}
        </button>
      </div>

      {/* Report Form */}
      {showForm && (
        <div className="report-form card">
          <h2>Create Performance Report</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Report Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="e.g., Q3 2023 Performance Report"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="type">Report Type</label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                >
                  <option value="quarterly">Quarterly Report</option>
                  <option value="mid_year">Mid-Year Review</option>
                  <option value="annual">Annual Report</option>
                  <option value="special">Special Report</option>
                </select>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="period">Reporting Period</label>
                <input
                  type="text"
                  id="period"
                  name="period"
                  value={formData.period}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="e.g., 2023-Q3, 2023-Mid"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Courses Covered</label>
                <div className="checkbox-grid">
                  {availableCourses.map(course => (
                    <div key={course} className="checkbox-item">
                      <input
                        type="checkbox"
                        id={`course-${course}`}
                        name="courses"
                        value={course}
                        checked={formData.courses.includes(course)}
                        onChange={handleInputChange}
                      />
                      <label htmlFor={`course-${course}`}>{course}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="form-group">
              <label>Performance Metrics</label>
              <div className="checkbox-grid">
                {availableMetrics.map(metric => (
                  <div key={metric.id} className="checkbox-item">
                    <input
                      type="checkbox"
                      id={`metric-${metric.id}`}
                      name="metrics"
                      value={metric.id}
                      checked={formData.metrics.includes(metric.id)}
                      onChange={handleInputChange}
                    />
                    <label htmlFor={`metric-${metric.id}`}>
                      <strong>{metric.label}</strong>
                      <small>{metric.description}</small>
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="achievements">Achievements</label>
              <textarea
                id="achievements"
                name="achievements"
                value={formData.achievements}
                onChange={handleInputChange}
                className="form-control"
                rows="3"
                placeholder="Highlight your key accomplishments and successes"
                required
              ></textarea>
            </div>
            
            <div className="form-group">
              <label htmlFor="challenges">Challenges Faced</label>
              <textarea
                id="challenges"
                name="challenges"
                value={formData.challenges}
                onChange={handleInputChange}
                className="form-control"
                rows="3"
                placeholder="Describe challenges encountered and how you addressed them"
                required
              ></textarea>
            </div>
            
            <div className="form-group">
              <label htmlFor="improvements">Areas of Improvement</label>
              <textarea
                id="improvements"
                name="improvements"
                value={formData.improvements}
                onChange={handleInputChange}
                className="form-control"
                rows="3"
                placeholder="Identify areas for professional growth and development"
                required
              ></textarea>
            </div>
            
            <div className="form-group">
              <label htmlFor="goals">Future Goals</label>
              <textarea
                id="goals"
                name="goals"
                value={formData.goals}
                onChange={handleInputChange}
                className="form-control"
                rows="3"
                placeholder="Set specific, measurable goals for the next period"
                required
              ></textarea>
            </div>
            
            <div className="form-group">
              <label htmlFor="additional_notes">Additional Notes</label>
              <textarea
                id="additional_notes"
                name="additional_notes"
                value={formData.additional_notes}
                onChange={handleInputChange}
                className="form-control"
                rows="2"
                placeholder="Any additional information or comments"
              ></textarea>
            </div>
            
            <div className="form-group">
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="isDraft"
                  name="isDraft"
                  checked={formData.isDraft}
                  onChange={handleInputChange}
                />
                <label htmlFor="isDraft">Save as draft (can be edited and submitted later)</label>
              </div>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {formData.isDraft ? 'Save Draft' : 'Submit Report'}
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

      {/* Reports List */}
      <div className="reports-container">
        <div className="reports-header">
          <h2>My Reports</h2>
          <div className="filter-controls">
            <select className="form-control">
              <option value="all">All Reports</option>
              <option value="submitted">Submitted</option>
              <option value="draft">Drafts</option>
              <option value="under_review">Under Review</option>
            </select>
          </div>
        </div>
        
        {reports.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-file-alt"></i>
            <h3>No performance reports yet</h3>
            <p>Create your first performance report to track your teaching achievements and goals</p>
            <button 
              className="btn btn-primary"
              onClick={() => setShowForm(true)}
            >
              Create Report
            </button>
          </div>
        ) : (
          <div className="reports-grid">
            {reports.map(report => (
              <div key={report.id} className="report-card">
                <div className="report-header">
                  <div className="report-icon">
                    <i className={`fas ${getTypeIcon(report.type)}`}></i>
                  </div>
                  <div className="report-title">
                    <h3>{report.title}</h3>
                    <div className="report-meta">
                      <span className="report-type">{report.type.replace('_', ' ')}</span>
                      <span className="report-period">{report.period}</span>
                    </div>
                  </div>
                  <div className="report-status">
                    <span className={`status-badge ${getStatusColor(report.status)}`}>
                      {report.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
                
                <div className="report-content">
                  <div className="report-summary">
                    <h4>Summary</h4>
                    <p>{report.summary}</p>
                  </div>
                  
                  <div className="report-metrics">
                    <h4>Key Metrics</h4>
                    <div className="metrics-grid">
                      {Object.entries(report.metrics).map(([key, value]) => (
                        <div key={key} className="metric-item">
                          <span className="metric-label">
                            {key.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </span>
                          <span className="metric-value">{value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="report-details">
                    <div className="detail-item">
                      <strong>Courses:</strong> {report.courses.join(', ')}
                    </div>
                    <div className="detail-item">
                      <strong>Submitted:</strong> {formatDate(report.submittedDate)}
                    </div>
                    {report.reviewedBy && (
                      <div className="detail-item">
                        <strong>Reviewed by:</strong> {report.reviewedBy} on {formatDate(report.reviewDate)}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="report-actions">
                  <button 
                    className="btn btn-sm btn-outline"
                    onClick={() => setSelectedReport(report)}
                  >
                    <i className="fas fa-eye"></i> View
                  </button>
                  {report.status === 'draft' && (
                    <button 
                      className="btn btn-sm btn-primary"
                      onClick={() => submitReport(report.id)}
                    >
                      <i className="fas fa-paper-plane"></i> Submit
                    </button>
                  )}
                  <button 
                    className="btn btn-sm btn-outline"
                    onClick={() => exportReport(report.id)}
                  >
                    <i className="fas fa-download"></i> Export
                  </button>
                  {report.status === 'draft' && (
                    <button 
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => deleteReport(report.id)}
                    >
                      <i className="fas fa-trash"></i> Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="modal-overlay" onClick={() => setSelectedReport(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedReport.title}</h2>
              <button 
                className="close-btn"
                onClick={() => setSelectedReport(null)}
              >
                &times;
              </button>
            </div>
            
            <div className="modal-body">
              <div className="report-detail-section">
                <h3>Report Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <label>Type:</label>
                    <span>{selectedReport.type.replace('_', ' ')}</span>
                  </div>
                  <div className="info-item">
                    <label>Period:</label>
                    <span>{selectedReport.period}</span>
                  </div>
                  <div className="info-item">
                    <label>Status:</label>
                    <span className={`status-badge ${getStatusColor(selectedReport.status)}`}>
                      {selectedReport.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="info-item">
                    <label>Submitted:</label>
                    <span>{formatDate(selectedReport.submittedDate)}</span>
                  </div>
                </div>
              </div>
              
              <div className="report-detail-section">
                <h3>Summary</h3>
                <p>{selectedReport.summary}</p>
              </div>
              
              <div className="report-detail-section">
                <h3>Achievements</h3>
                <p>{selectedReport.achievements}</p>
              </div>
              
              <div className="report-detail-section">
                <h3>Challenges</h3>
                <p>{selectedReport.challenges}</p>
              </div>
              
              <div className="report-detail-section">
                <h3>Improvements</h3>
                <p>{selectedReport.improvements}</p>
              </div>
              
              <div className="report-detail-section">
                <h3>Goals</h3>
                <p>{selectedReport.goals}</p>
              </div>
              
              <div className="report-detail-section">
                <h3>Performance Metrics</h3>
                <div className="metrics-chart">
                  {Object.entries(selectedReport.metrics).map(([key, value]) => (
                    <div key={key} className="metric-bar">
                      <div className="metric-info">
                        <span className="metric-label">
                          {key.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </span>
                        <span className="metric-value">{value}%</span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill"
                          style={{ width: `${value}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button 
                className="btn btn-outline"
                onClick={() => setSelectedReport(null)}
              >
                Close
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => exportReport(selectedReport.id)}
              >
                <i className="fas fa-download"></i> Export PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PerformanceReport;
