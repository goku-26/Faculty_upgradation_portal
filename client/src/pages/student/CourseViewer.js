import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { placeholders } from '../../utils/placeholders';
import { toast } from 'react-hot-toast';
import './courseViewer.css';

const CourseViewer = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [currentModule, setCurrentModule] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isEnrolled, setIsEnrolled] = useState(true);
  const [showEnrollModal, setShowEnrollModal] = useState(false);

  // Mock data for demonstration
  const mockCourse = {
    id: id,
    title: 'Advanced Web Development',
    instructor: 'Dr. Sarah Johnson',
    description: 'Master modern web development with React, Node.js, and modern JavaScript. This course covers everything from the basics to advanced concepts.',
    category: 'Web Development',
    duration: '12 weeks',
    level: 'Advanced',
    rating: 4.8,
    students: 1245,
    lessons: 48,
    image: placeholders.course,
    modules: [
      {
        id: 1,
        title: 'Introduction to Modern Web',
        description: 'Get started with modern web development concepts and tools.',
        duration: '2 hours',
        lessons: [
          { id: 1, title: 'Course Overview', duration: '15 min', type: 'video', completed: true },
          { id: 2, title: 'Setting Up Development Environment', duration: '30 min', type: 'video', completed: true },
          { id: 3, title: 'Introduction to React', duration: '45 min', type: 'video', completed: true },
          { id: 4, title: 'Quiz: Getting Started', duration: '20 min', type: 'quiz', completed: false },
        ]
      },
      {
        id: 2,
        title: 'React Fundamentals',
        description: 'Learn the core concepts of React including components, props, and state.',
        duration: '4 hours',
        lessons: [
          { id: 5, title: 'Components & Props', duration: '45 min', type: 'video', completed: true },
          { id: 6, title: 'State & Lifecycle', duration: '1 hour', type: 'video', completed: true },
          { id: 7, title: 'Handling Events', duration: '45 min', type: 'video', completed: false },
          { id: 8, title: 'Assignment: Build a Component', duration: '1.5 hours', type: 'assignment', completed: false },
        ]
      },
      {
        id: 3,
        title: 'Advanced React Patterns',
        description: 'Explore advanced patterns and techniques in React development.',
        duration: '6 hours',
        lessons: [
          { id: 9, title: 'Hooks in Depth', duration: '1.5 hours', type: 'video', completed: false },
          { id: 10, title: 'Context API', duration: '1 hour', type: 'video', completed: false },
          { id: 11, title: 'Performance Optimization', duration: '1.5 hours', type: 'video', completed: false },
          { id: 12, title: 'Project: Advanced Component', duration: '2 hours', type: 'assignment', completed: false },
        ]
      },
      {
        id: 4,
        title: 'Full-Stack Integration',
        description: 'Connect your React frontend with a Node.js backend.',
        duration: '5 hours',
        lessons: [
          { id: 13, title: 'Introduction to Node.js', duration: '1 hour', type: 'video', completed: false },
          { id: 14, title: 'Building a REST API', duration: '1.5 hours', type: 'video', completed: false },
          { id: 15, title: 'Connecting Frontend & Backend', duration: '1.5 hours', type: 'video', completed: false },
          { id: 16, title: 'Final Project', duration: '3 hours', type: 'project', completed: false },
        ]
      }
    ]
  };

  const fetchCourse = useCallback(async () => {
    try {
      setIsLoading(true);
      // const response = await coursesAPI.getCourseById(id);
      // setCourse(response.data);
      
      // Using mock data for now
      setTimeout(() => {
        setCourse(mockCourse);
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching course:', error);
      toast.error('Failed to load course');
      setIsLoading(false);
    }
  }, [mockCourse]);

  // Check if student is enrolled
  const checkEnrollment = useCallback(async () => {
    try {
      // const response = await enrollmentAPI.checkEnrollment(id);
      // setIsEnrolled(response.data.isEnrolled);
      
      // Mock enrollment check
      setTimeout(() => {
        setIsEnrolled(true);
      }, 500);
    } catch (error) {
      console.error('Error checking enrollment:', error);
    }
  }, [id]);

  useEffect(() => {
    fetchCourse();
    checkEnrollment();
  }, [fetchCourse, checkEnrollment]);

  const handleEnroll = async () => {
    try {
      // await enrollmentAPI.enrollInCourse(id);
      // setIsEnrolled(true);
      // setShowEnrollModal(false);
      // toast.success('Successfully enrolled in the course!');
      
      // Mock enrollment
      setIsEnrolled(true);
      setShowEnrollModal(false);
      toast.success('Successfully enrolled in the course!');
    } catch (error) {
      console.error('Error enrolling in course:', error);
      toast.error('Failed to enroll in course');
    }
  };

  const markLessonComplete = (moduleIndex, lessonIndex) => {
    const updatedModules = [...course.modules];
    updatedModules[moduleIndex].lessons[lessonIndex].completed = true;
    setCourse({
      ...course,
      modules: updatedModules
    });
    
    // In a real app, you would update this in the backend
    toast.success('Lesson marked as completed!');
  };

  const calculateProgress = () => {
    if (!course) return 0;
    
    const totalLessons = course.modules.reduce(
      (total, module) => total + module.lessons.length, 0
    );
    
    const completedLessons = course.modules.reduce((total, module) => {
      return total + module.lessons.filter(lesson => lesson.completed).length;
    }, 0);
    
    return Math.round((completedLessons / totalLessons) * 100);
  };

  const progress = calculateProgress();

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading course...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="not-found-container">
        <h2>Course not found</h2>
        <p>The requested course could not be found.</p>
        <Link to="/student/dashboard" className="btn btn-primary">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  if (!isEnrolled) {
    return (
      <div className="enrollment-required">
        <div className="enrollment-content">
          <h2>Enroll in {course.title}</h2>
          <p>You need to enroll in this course to access its content.</p>
          <div className="course-preview">
            <img src={course.image} alt={course.title} className="course-image" />
            <div className="course-details">
              <h3>{course.title}</h3>
              <p className="instructor">By {course.instructor}</p>
              <div className="course-meta">
                <span><i className="fas fa-clock"></i> {course.duration} • {course.lessons} lessons</span>
                <span><i className="fas fa-signal"></i> {course.level}</span>
                <span><i className="fas fa-star"></i> {course.rating} ({course.students} students)</span>
              </div>
              <p className="description">{course.description}</p>
            </div>
          </div>
          <div className="enrollment-actions">
            <button 
              className="btn btn-primary btn-lg"
              onClick={() => setShowEnrollModal(true)}
            >
              Enroll Now
            </button>
            <Link to="/student/courses" className="btn btn-outline">
              Browse Other Courses
            </Link>
          </div>
        </div>

        {/* Enroll Modal */}
        {showEnrollModal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h3>Confirm Enrollment</h3>
                <button 
                  className="close-btn"
                  onClick={() => setShowEnrollModal(false)}
                >
                  &times;
                </button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to enroll in <strong>{course.title}</strong>?</p>
                <p>You'll gain immediate access to all course materials.</p>
              </div>
              <div className="modal-footer">
                <button 
                  className="btn btn-outline"
                  onClick={() => setShowEnrollModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleEnroll}
                >
                  Confirm Enrollment
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="course-viewer">
      {/* Course Header */}
      <div className="course-header">
        <div className="course-header-content">
          <nav className="breadcrumb">
            <Link to="/student/dashboard">My Courses</Link>
            <span> / {course.title}</span>
          </nav>
          <h1>{course.title}</h1>
          <p className="instructor">Instructor: {course.instructor}</p>
          
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="progress-text">{progress}% Complete</div>
          </div>
          
          <div className="course-meta">
            <span><i className="far fa-clock"></i> {course.duration}</span>
            <span><i className="far fa-file-alt"></i> {course.modules.length} Modules</span>
            <span><i className="far fa-star"></i> {course.rating}/5.0</span>
          </div>
        </div>
      </div>
      
      <div className="course-container">
        {/* Sidebar */}
        <div className="course-sidebar">
          <div className="course-modules">
            {course.modules.map((module, moduleIndex) => (
              <div 
                key={module.id} 
                className={`module ${currentModule === moduleIndex ? 'active' : ''}`}
                onClick={() => setCurrentModule(moduleIndex)}
              >
                <div className="module-header">
                  <div className="module-title">
                    <i className="far fa-folder"></i>
                    <h3>{module.title}</h3>
                  </div>
                  <span className="module-duration">{module.duration}</span>
                </div>
                <div className="module-lessons">
                  {module.lessons.map((lesson, lessonIndex) => (
                    <div 
                      key={lesson.id} 
                      className={`lesson ${lesson.completed ? 'completed' : ''} ${currentModule === moduleIndex ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        // In a real app, you would navigate to the lesson
                        // navigate(`/student/courses/${id}/module/${moduleIndex}/lesson/${lessonIndex}`);
                      }}
                    >
                      <div className="lesson-icon">
                        {lesson.type === 'video' && <i className="fas fa-play"></i>}
                        {lesson.type === 'quiz' && <i className="fas fa-question-circle"></i>}
                        {lesson.type === 'assignment' && <i className="fas fa-tasks"></i>}
                        {lesson.type === 'project' && <i className="fas fa-project-diagram"></i>}
                      </div>
                      <div className="lesson-details">
                        <h4>{lesson.title}</h4>
                        <span className="lesson-duration">{lesson.duration}</span>
                      </div>
                      {lesson.completed ? (
                        <span className="lesson-status completed">
                          <i className="fas fa-check-circle"></i>
                        </span>
                      ) : (
                        <button 
                          className="btn btn-sm btn-outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            markLessonComplete(moduleIndex, lessonIndex);
                          }}
                        >
                          Mark Complete
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="course-resources">
            <h3>Course Resources</h3>
            <ul>
              <li><a href="#" download><i className="far fa-file-pdf"></i> Course Syllabus</a></li>
              <li><a href="#" download><i className="far fa-file-code"></i> Starter Code</a></li>
              <li><a href="#" download><i className="far fa-file-alt"></i> Cheat Sheet</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer"><i className="far fa-comments"></i> Discussion Forum</a></li>
            </ul>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="course-content">
          <div className="module-content">
            <h2>{course.modules[currentModule].title}</h2>
            <p className="module-description">{course.modules[currentModule].description}</p>
            
            <div className="video-container">
              <div className="video-placeholder">
                <i className="fas fa-play-circle"></i>
                <p>Video content will be displayed here</p>
              </div>
            </div>
            
            <div className="content-navigation">
              {currentModule > 0 ? (
                <button 
                  className="btn btn-outline"
                  onClick={() => setCurrentModule(currentModule - 1)}
                >
                  <i className="fas fa-arrow-left"></i> Previous Module
                </button>
              ) : (
                <div></div>
              )}
              
              {currentModule < course.modules.length - 1 ? (
                <button 
                  className="btn btn-primary"
                  onClick={() => setCurrentModule(currentModule + 1)}
                >
                  Next Module <i className="fas fa-arrow-right"></i>
                </button>
              ) : (
                <button 
                  className="btn btn-success"
                  onClick={() => toast.success('Course completed! Congratulations!')}
                >
                  Complete Course <i className="fas fa-trophy"></i>
                </button>
              )}
            </div>
            
            <div className="module-notes">
              <h3>Notes</h3>
              <textarea 
                className="form-control" 
                rows="5" 
                placeholder="Take notes here..."
              ></textarea>
              <div className="notes-actions">
                <button className="btn btn-sm btn-primary">Save Notes</button>
                <button className="btn btn-sm btn-outline">Clear</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseViewer;
