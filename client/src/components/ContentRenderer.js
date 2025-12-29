import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import './contentRenderer.css';

const ContentRenderer = ({ lesson, onComplete, onProgress }) => {
  const [content, setContent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [assignmentSubmitted, setAssignmentSubmitted] = useState(false);
  const [assignmentData, setAssignmentData] = useState({
    title: '',
    description: '',
    file: null
  });

  useEffect(() => {
    loadContent();
  }, [lesson]);

  const loadContent = async () => {
    try {
      setIsLoading(true);
      
      // Mock content based on lesson type
      const mockContent = {
        video: {
          type: 'video',
          title: lesson.title,
          description: 'Video lesson with interactive elements',
          videoUrl: 'https://example.com/video.mp4',
          duration: lesson.duration,
          transcript: [
            { time: '0:00', text: 'Welcome to this lesson on ' + lesson.title },
            { time: '0:30', text: 'In this video, we will cover the fundamental concepts...' },
            { time: '1:00', text: 'Let\'s start with the basic principles...' }
          ],
          resources: [
            { type: 'pdf', title: 'Lesson Slides', url: '#', size: '2.5 MB' },
            { type: 'link', title: 'Additional Reading', url: '#' }
          ]
        },
        quiz: {
          type: 'quiz',
          title: lesson.title,
          description: 'Test your understanding of the concepts',
          questions: [
            {
              id: 1,
              question: 'What is the primary purpose of React components?',
              type: 'multiple_choice',
              options: [
                'To style HTML elements',
                'To create reusable UI elements',
                'To manage database connections',
                'To handle HTTP requests'
              ],
              correctAnswer: 1,
              points: 10
            },
            {
              id: 2,
              question: 'Which hook is used to manage state in functional components?',
              type: 'multiple_choice',
              options: [
                'useEffect',
                'useContext',
                'useState',
                'useReducer'
              ],
              correctAnswer: 2,
              points: 10
            },
            {
              id: 3,
              question: 'Explain the concept of virtual DOM in React.',
              type: 'text',
              correctAnswer: 'Virtual DOM is a programming concept where a virtual representation of the UI is kept in memory...',
              points: 20
            }
          ],
          timeLimit: 30, // minutes
          passingScore: 70
        },
        assignment: {
          type: 'assignment',
          title: lesson.title,
          description: 'Complete the following assignment to demonstrate your understanding',
          instructions: [
            'Create a React component that displays a user profile',
            'Include at least 3 different props',
            'Add proper TypeScript types',
            'Include error handling for missing props',
            'Write unit tests for your component'
          ],
          requirements: [
            'Functional component with TypeScript',
            'Proper prop validation',
            'Responsive design',
            'Error boundaries',
            'Test coverage > 80%'
          ],
          submissionFormat: 'Upload a zip file containing your code and tests',
          maxFileSize: '10 MB',
          allowedFileTypes: ['.zip', '.rar', '.tar.gz'],
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          rubric: [
            { criteria: 'Code Quality', maxPoints: 25, description: 'Clean, readable code with proper formatting' },
            { criteria: 'Functionality', maxPoints: 30, description: 'Component works as expected with proper error handling' },
            { criteria: 'TypeScript Usage', maxPoints: 20, description: 'Proper TypeScript types and interfaces' },
            { criteria: 'Testing', maxPoints: 15, description: 'Comprehensive test coverage' },
            { criteria: 'Documentation', maxPoints: 10, description: 'Clear comments and README' }
          ]
        },
        project: {
          type: 'project',
          title: lesson.title,
          description: 'Complete a comprehensive project demonstrating all learned concepts',
          phases: [
            {
              id: 1,
              title: 'Planning and Design',
              description: 'Create project requirements and design mockups',
              tasks: [
                'Define project scope and requirements',
                'Create wireframes and mockups',
                'Set up development environment',
                'Create project structure'
              ],
              estimatedTime: '4-6 hours'
            },
            {
              id: 2,
              title: 'Implementation',
              description: 'Build the core functionality',
              tasks: [
                'Implement core components',
                'Set up state management',
                'Create API integrations',
                'Add routing and navigation'
              ],
              estimatedTime: '8-12 hours'
            },
            {
              id: 3,
              title: 'Testing and Deployment',
              description: 'Test, optimize and deploy the application',
              tasks: [
                'Write comprehensive tests',
                'Optimize performance',
                'Deploy to production',
                'Create documentation'
              ],
              estimatedTime: '4-6 hours'
            }
          ],
          deliverables: [
            'Source code repository',
            'Deployed application URL',
            'Technical documentation',
            'User guide',
            'Test report'
          ],
          evaluationCriteria: [
            'Technical implementation (40%)',
            'User experience (25%)',
            'Code quality (20%)',
            'Documentation (15%)'
          ]
        }
      };

      setContent(mockContent[lesson.type] || null);
      setIsLoading(false);
    } catch (error) {
      console.error('Error loading content:', error);
      toast.error('Failed to load lesson content');
      setIsLoading(false);
    }
  };

  const handleQuizAnswer = (questionId, answer) => {
    setUserAnswers({
      ...userAnswers,
      [questionId]: answer
    });
  };

  const submitQuiz = async () => {
    try {
      let totalScore = 0;
      let totalPoints = 0;

      content.questions.forEach(question => {
        totalPoints += question.points;
        
        if (question.type === 'multiple_choice') {
          if (userAnswers[question.id] === question.correctAnswer) {
            totalScore += question.points;
          }
        } else if (question.type === 'text') {
          // Simple text matching for demo
          const userAnswer = userAnswers[question.id]?.toLowerCase() || '';
          const correctAnswer = question.correctAnswer.toLowerCase();
          if (userAnswer.includes('virtual') && userAnswer.includes('dom')) {
            totalScore += question.points;
          }
        }
      });

      const percentage = Math.round((totalScore / totalPoints) * 100);
      setQuizScore(percentage);
      setQuizSubmitted(true);

      if (percentage >= content.passingScore) {
        toast.success(`Quiz passed! Score: ${percentage}%`);
        if (onComplete) onComplete();
      } else {
        toast.error(`Quiz failed. Score: ${percentage}% (Passing: ${content.passingScore}%)`);
      }

      if (onProgress) onProgress(percentage);
    } catch (error) {
      toast.error('Failed to submit quiz');
    }
  };

  const handleAssignmentSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Mock submission
      setAssignmentSubmitted(true);
      toast.success('Assignment submitted successfully!');
      if (onComplete) onComplete();
    } catch (error) {
      toast.error('Failed to submit assignment');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB
        toast.error('File size exceeds 10MB limit');
        return;
      }
      setAssignmentData({
        ...assignmentData,
        file: file
      });
    }
  };

  const renderVideoContent = () => (
    <div className="video-content">
      <div className="video-player">
        <div className="video-placeholder">
          <i className="fas fa-play-circle"></i>
          <p>Video player would be embedded here</p>
          <small>{content.duration}</small>
        </div>
      </div>
      
      <div className="video-controls">
        <button className="btn btn-primary">
          <i className="fas fa-play"></i> Play
        </button>
        <button className="btn btn-outline">
          <i className="fas fa-closed-captioning"></i> Transcript
        </button>
        <button className="btn btn-outline">
          <i className="fas fa-download"></i> Download
        </button>
      </div>
      
      <div className="video-transcript">
        <h4>Transcript</h4>
        <div className="transcript-content">
          {content.transcript.map((item, index) => (
            <div key={index} className="transcript-item">
              <span className="timestamp">{item.time}</span>
              <span className="text">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="video-resources">
        <h4>Resources</h4>
        <div className="resources-list">
          {content.resources.map((resource, index) => (
            <div key={index} className="resource-item">
              <i className={`fas ${resource.type === 'pdf' ? 'fa-file-pdf' : 'fa-link'}`}></i>
              <span>{resource.title}</span>
              {resource.size && <small>{resource.size}</small>}
              <button className="btn btn-sm btn-outline">Download</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderQuizContent = () => (
    <div className="quiz-content">
      <div className="quiz-header">
        <h3>{content.title}</h3>
        <div className="quiz-info">
          <span><i className="fas fa-question-circle"></i> {content.questions.length} Questions</span>
          <span><i className="fas fa-clock"></i> {content.timeLimit} minutes</span>
          <span><i className="fas fa-percentage"></i> Passing: {content.passingScore}%</span>
        </div>
      </div>
      
      {quizSubmitted ? (
        <div className="quiz-results">
          <div className="score-display">
            <div className="score-circle">
              <span>{quizScore}%</span>
            </div>
            <h4>{quizScore >= content.passingScore ? 'Quiz Passed!' : 'Quiz Failed'}</h4>
            <p>You scored {quizScore}% out of {content.passingScore}% passing score</p>
          </div>
          
          <div className="answer-review">
            <h5>Answer Review</h5>
            {content.questions.map(question => (
              <div key={question.id} className="question-review">
                <p><strong>Q{question.id}:</strong> {question.question}</p>
                <p className="user-answer">
                  Your answer: {userAnswers[question.id] || 'Not answered'}
                </p>
                {question.type === 'multiple_choice' && (
                  <p className="correct-answer">
                    Correct answer: {question.options[question.correctAnswer]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="quiz-questions">
          {content.questions.map((question, index) => (
            <div key={question.id} className="question-card">
              <div className="question-header">
                <span className="question-number">Q{index + 1}</span>
                <span className="question-points">{question.points} points</span>
              </div>
              
              <p className="question-text">{question.question}</p>
              
              {question.type === 'multiple_choice' ? (
                <div className="multiple-choice">
                  {question.options.map((option, optionIndex) => (
                    <label key={optionIndex} className="option">
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={optionIndex}
                        checked={userAnswers[question.id] === optionIndex}
                        onChange={() => handleQuizAnswer(question.id, optionIndex)}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <textarea
                  className="text-answer"
                  placeholder="Type your answer here..."
                  value={userAnswers[question.id] || ''}
                  onChange={(e) => handleQuizAnswer(question.id, e.target.value)}
                  rows="4"
                />
              )}
            </div>
          ))}
          
          <div className="quiz-actions">
            <button className="btn btn-primary" onClick={submitQuiz}>
              Submit Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderAssignmentContent = () => (
    <div className="assignment-content">
      <div className="assignment-header">
        <h3>{content.title}</h3>
        <p>{content.description}</p>
      </div>
      
      <div className="assignment-details">
        <div className="section">
          <h4>Instructions</h4>
          <ol>
            {content.instructions.map((instruction, index) => (
              <li key={index}>{instruction}</li>
            ))}
          </ol>
        </div>
        
        <div className="section">
          <h4>Requirements</h4>
          <ul>
            {content.requirements.map((requirement, index) => (
              <li key={index}>{requirement}</li>
            ))}
          </ul>
        </div>
        
        <div className="section">
          <h4>Submission Details</h4>
          <p><strong>Format:</strong> {content.submissionFormat}</p>
          <p><strong>Max File Size:</strong> {content.maxFileSize}</p>
          <p><strong>Allowed Types:</strong> {content.allowedFileTypes.join(', ')}</p>
          <p><strong>Due Date:</strong> {new Date(content.dueDate).toLocaleDateString()}</p>
        </div>
        
        <div className="section">
          <h4>Grading Rubric</h4>
          <div className="rubric">
            {content.rubric.map((item, index) => (
              <div key={index} className="rubric-item">
                <div className="rubric-header">
                  <span className="criteria">{item.criteria}</span>
                  <span className="points">{item.maxPoints} pts</span>
                </div>
                <p className="description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {assignmentSubmitted ? (
        <div className="submission-success">
          <i className="fas fa-check-circle"></i>
          <h4>Assignment Submitted Successfully!</h4>
          <p>Your assignment has been submitted and is awaiting review.</p>
        </div>
      ) : (
        <form onSubmit={handleAssignmentSubmit} className="assignment-form">
          <div className="form-group">
            <label htmlFor="title">Submission Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={assignmentData.title}
              onChange={(e) => setAssignmentData({...assignmentData, title: e.target.value})}
              className="form-control"
              placeholder="Enter a title for your submission"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={assignmentData.description}
              onChange={(e) => setAssignmentData({...assignmentData, description: e.target.value})}
              className="form-control"
              rows="4"
              placeholder="Briefly describe your submission"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="file">Upload File</label>
            <input
              type="file"
              id="file"
              name="file"
              onChange={handleFileChange}
              className="form-control"
              accept={content.allowedFileTypes.join(',')}
              required
            />
            <small>Max file size: {content.maxFileSize}</small>
          </div>
          
          {assignmentData.file && (
            <div className="file-preview">
              <i className="fas fa-file-archive"></i>
              <span>{assignmentData.file.name}</span>
              <span>({(assignmentData.file.size / 1024 / 1024).toFixed(2)} MB)</span>
            </div>
          )}
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              <i className="fas fa-upload"></i> Submit Assignment
            </button>
          </div>
        </form>
      )}
    </div>
  );

  const renderProjectContent = () => (
    <div className="project-content">
      <div className="project-header">
        <h3>{content.title}</h3>
        <p>{content.description}</p>
      </div>
      
      <div className="project-phases">
        <h4>Project Phases</h4>
        {content.phases.map((phase, index) => (
          <div key={phase.id} className="phase-card">
            <div className="phase-header">
              <span className="phase-number">Phase {index + 1}</span>
              <span className="estimated-time">
                <i className="fas fa-clock"></i> {phase.estimatedTime}
              </span>
            </div>
            <h5>{phase.title}</h5>
            <p>{phase.description}</p>
            <ul className="task-list">
              {phase.tasks.map((task, taskIndex) => (
                <li key={taskIndex}>
                  <input type="checkbox" id={`task-${phase.id}-${taskIndex}`} />
                  <label htmlFor={`task-${phase.id}-${taskIndex}`}>{task}</label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="project-deliverables">
        <h4>Deliverables</h4>
        <ul>
          {content.deliverables.map((deliverable, index) => (
            <li key={index}>{deliverable}</li>
          ))}
        </ul>
      </div>
      
      <div className="evaluation-criteria">
        <h4>Evaluation Criteria</h4>
        <div className="criteria-list">
          {content.evaluationCriteria.map((criteria, index) => (
            <div key={index} className="criteria-item">
              <span>{criteria}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="project-actions">
        <button className="btn btn-primary">
          <i className="fas fa-play"></i> Start Project
        </button>
        <button className="btn btn-outline">
          <i className="fas fa-download"></i> Download Template
        </button>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="content-loading">
        <div className="loading-spinner"></div>
        <p>Loading content...</p>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="content-error">
        <i className="fas fa-exclamation-triangle"></i>
        <h3>Content Not Available</h3>
        <p>This lesson content is currently not available.</p>
      </div>
    );
  }

  return (
    <div className="content-renderer">
      <div className="content-header">
        <h2>{content.title}</h2>
        <p>{content.description}</p>
      </div>
      
      <div className="content-body">
        {content.type === 'video' && renderVideoContent()}
        {content.type === 'quiz' && renderQuizContent()}
        {content.type === 'assignment' && renderAssignmentContent()}
        {content.type === 'project' && renderProjectContent()}
      </div>
    </div>
  );
};

export default ContentRenderer;
