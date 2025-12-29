import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { placeholders } from '../../utils/placeholders';
import { toast } from 'react-hot-toast';
import './coursesList.css';

const CoursesList = () => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setIsLoading(true);
      
      // Mock data - in a real app, this would be an API call
      setTimeout(() => {
        setCourses([
          {
            id: 1,
            title: 'Advanced Web Development',
            instructor: 'Dr. Sarah Johnson',
            description: 'Master modern web development with React, Node.js, and modern JavaScript.',
            category: 'Web Development',
            duration: '12 weeks',
            level: 'Advanced',
            rating: 4.8,
            students: 1245,
            lessons: 48,
            progress: 75,
            image: placeholders.webDev
          },
          {
            id: 2,
            title: 'Machine Learning Basics',
            instructor: 'Prof. Michael Chen',
            description: 'Introduction to machine learning concepts and algorithms.',
            category: 'Data Science',
            duration: '10 weeks',
            level: 'Beginner',
            rating: 4.6,
            students: 892,
            lessons: 36,
            progress: 30,
            image: placeholders.mlBasics
          },
          {
            id: 3,
            title: 'Data Structures & Algorithms',
            instructor: 'Dr. Emily Wilson',
            description: 'Learn fundamental data structures and algorithms in Python.',
            category: 'Computer Science',
            duration: '8 weeks',
            level: 'Intermediate',
            rating: 4.7,
            students: 1543,
            lessons: 42,
            progress: 15,
            image: placeholders.dsa
          },
          {
            id: 4,
            title: 'Mobile App Development with React Native',
            instructor: 'Alex Johnson',
            description: 'Build cross-platform mobile apps using React Native.',
            category: 'Mobile Development',
            duration: '10 weeks',
            level: 'Intermediate',
            rating: 4.5,
            students: 723,
            lessons: 40,
            progress: 0,
            image: placeholders.course
          },
          {
            id: 5,
            title: 'Cloud Computing with AWS',
            instructor: 'Sarah Williams',
            description: 'Learn cloud computing concepts and AWS services.',
            category: 'Cloud Computing',
            duration: '8 weeks',
            level: 'Intermediate',
            rating: 4.6,
            students: 567,
            lessons: 32,
            progress: 0,
            image: placeholders.course
          },
          {
            id: 6,
            title: 'UI/UX Design Fundamentals',
            instructor: 'Michael Brown',
            description: 'Learn the principles of user interface and experience design.',
            category: 'Design',
            duration: '6 weeks',
            level: 'Beginner',
            rating: 4.4,
            students: 432,
            lessons: 24,
            progress: 0,
            image: placeholders.course
          }
        ]);
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching courses:', error);
      toast.error('Failed to load courses');
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading courses...</p>
      </div>
    );
  }

  return (
    <div className="courses-list-container">
      <div className="courses-header">
        <h1>My Courses</h1>
        <p>Continue learning and track your progress</p>
      </div>
      
      <div className="courses-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <div 
              className="course-image" 
              style={{ backgroundImage: `url(${course.image})` }}
            >
              <div className="course-category">{course.category}</div>
              <div className="course-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
                <span>{course.progress}%</span>
              </div>
            </div>
            <div className="course-content">
              <h3>{course.title}</h3>
              <p className="instructor">By {course.instructor}</p>
              <p className="description">{course.description}</p>
              <div className="course-meta">
                <span><i className="fas fa-clock"></i> {course.duration}</span>
                <span><i className="fas fa-book"></i> {course.lessons} lessons</span>
                <span><i className="fas fa-star"></i> {course.rating}</span>
              </div>
              <div className="course-actions">
                {course.progress > 0 ? (
                  <Link to={`/student/courses/${course.id}`} className="btn btn-primary">
                    Continue Learning
                  </Link>
                ) : (
                  <Link to={`/student/courses/${course.id}`} className="btn btn-outline">
                    Start Course
                  </Link>
                )}
                <div className="course-status">
                  {course.progress > 0 ? (
                    <span className="in-progress">In Progress</span>
                  ) : (
                    <span className="not-started">Not Started</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesList;
