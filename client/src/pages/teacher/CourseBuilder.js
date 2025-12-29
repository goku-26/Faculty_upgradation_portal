import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import './courseBuilder.css';

const CourseBuilder = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    category: '',
    duration: '',
    level: 'beginner',
    isPublished: false,
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setIsLoading(true);
      // const response = await coursesAPI.getAllCourses();
      // setCourses(response.data.data);
      
      // Mock data
      setTimeout(() => {
        setCourses([
          {
            id: 1,
            title: 'Advanced Web Development',
            description: 'Learn modern web development with React and Node.js',
            category: 'Web Development',
            duration: 12,
            level: 'advanced',
            isPublished: true,
            students: 45,
            modules: 8,
            createdAt: '2023-10-15T10:30:00Z',
          },
          {
            id: 2,
            title: 'Machine Learning Basics',
            description: 'Introduction to machine learning concepts and algorithms',
            category: 'Data Science',
            duration: 10,
            level: 'intermediate',
            isPublished: true,
            students: 32,
            modules: 6,
            createdAt: '2023-11-02T14:15:00Z',
          },
          {
            id: 3,
            title: 'Data Structures & Algorithms',
            description: 'Master fundamental data structures and algorithms',
            category: 'Computer Science',
            duration: 8,
            level: 'beginner',
            isPublished: false,
            students: 0,
            modules: 5,
            createdAt: '2023-11-20T09:45:00Z',
          },
        ]);
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching courses:', error);
      toast.error('Failed to load courses');
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewCourse({
      ...newCourse,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    
    try {
      // const response = await coursesAPI.createCourse(newCourse);
      // toast.success('Course created successfully!');
      // setShowCreateForm(false);
      // fetchCourses();
      
      // Mock success
      toast.success('Course created successfully!');
      setShowCreateForm(false);
      setNewCourse({
        title: '',
        description: '',
        category: '',
        duration: '',
        level: 'beginner',
        isPublished: false,
      });
      
      // Add the new course to the list (in a real app, this would come from the API)
      const mockNewCourse = {
        id: Math.floor(Math.random() * 1000),
        ...newCourse,
        students: 0,
        modules: 0,
        createdAt: new Date().toISOString(),
      };
      
      setCourses([mockNewCourse, ...courses]);
    } catch (error) {
      console.error('Error creating course:', error);
      toast.error('Failed to create course');
    }
  };

  const handlePublishToggle = async (courseId, currentStatus) => {
    try {
      // await coursesAPI.updateCourse(courseId, { isPublished: !currentStatus });
      // toast.success(`Course ${!currentStatus ? 'published' : 'unpublished'} successfully`);
      // fetchCourses();
      
      // Mock update
      setCourses(courses.map(course => 
        course.id === courseId 
          ? { ...course, isPublished: !currentStatus } 
          : course
      ));
      toast.success(`Course ${!currentStatus ? 'published' : 'unpublished'} successfully`);
    } catch (error) {
      console.error('Error updating course status:', error);
      toast.error('Failed to update course status');
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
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
    <div className="course-builder">
      <div className="page-header">
        <h1>Course Builder</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowCreateForm(!showCreateForm)}
        >
          {showCreateForm ? 'Cancel' : 'Create New Course'}
        </button>
      </div>
      {showCreateForm && (
        <div className="create-course-form card">
          <h2>Create New Course</h2>
          <form onSubmit={handleCreateCourse}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Course Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={newCourse.title}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Enter course title"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <input
                  type="text"
                  id="category"
                  name="category"
                  value={newCourse.category}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="e.g., Web Development"
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="duration">Duration (weeks)</label>
                <input
                  type="number"
                  id="duration"
                  name="duration"
                  value={newCourse.duration}
                  onChange={handleInputChange}
                  className="form-control"
                  min="1"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="level">Level</label>
                <select
                  id="level"
                  name="level"
                  value={newCourse.level}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={newCourse.description}
                onChange={handleInputChange}
                className="form-control"
                rows="4"
                placeholder="Enter course description"
                required
              ></textarea>
            </div>
            
            <div className="form-group">
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="isPublished"
                  name="isPublished"
                  checked={newCourse.isPublished}
                  onChange={handleInputChange}
                />
                <label htmlFor="isPublished">Publish this course</label>
              </div>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Create Course
              </button>
              <button 
                type="button" 
                className="btn btn-outline"
                onClick={() => setShowCreateForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      
      <div className="courses-list">
        {courses.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-book-open"></i>
            <h3>No courses found</h3>
            <p>Get started by creating your first course</p>
            <button 
              className="btn btn-primary"
              onClick={() => setShowCreateForm(true)}
            >
              Create Course
            </button>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="courses-table">
              <thead>
                <tr>
                  <th>Course Title</th>
                  <th>Category</th>
                  <th>Students</th>
                  <th>Modules</th>
                  <th>Created</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course.id}>
                    <td>
                      <div className="course-title">
                        <h4>{course.title}</h4>
                        <p className="course-description">{course.description}</p>
                      </div>
                    </td>
                    <td>{course.category}</td>
                    <td>{course.students}</td>
                    <td>{course.modules}</td>
                    <td>{formatDate(course.createdAt)}</td>
                    <td>
                      <span className={`status-badge ${course.isPublished ? 'published' : 'draft'}`}>
                        {course.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-icon"
                          onClick={() => navigate(`/teacher/courses/${course.id}`)}
                          title="Edit Course"
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button 
                          className={`btn-icon ${course.isPublished ? 'text-warning' : 'text-success'}`}
                          onClick={() => handlePublishToggle(course.id, course.isPublished)}
                          title={course.isPublished ? 'Unpublish' : 'Publish'}
                        >
                          {course.isPublished ? (
                            <i className="fas fa-eye-slash"></i>
                          ) : (
                            <i className="fas fa-eye"></i>
                          )}
                        </button>
                        <button 
                          className="btn-icon text-danger"
                          onClick={() => {/* Handle delete */}}
                          title="Delete Course"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseBuilder;
