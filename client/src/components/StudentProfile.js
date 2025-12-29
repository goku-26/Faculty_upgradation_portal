import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import './studentProfile.css';

const StudentProfile = ({ studentId = null }) => {
  const [profileData, setProfileData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    fetchProfileData();
  }, [studentId]);

  const fetchProfileData = async () => {
    try {
      setIsLoading(true);
      
      // Mock API call
      setTimeout(() => {
        const mockProfileData = {
          id: studentId || 6,
          name: 'David Lee',
          email: 'david.l@university.edu',
          avatar: 'DL',
          bio: 'Passionate learner focused on web development and modern JavaScript frameworks. Always eager to take on new challenges and expand my knowledge.',
          level: 8,
          xp: 1720,
          totalXp: 2000,
          streak: 22,
          longestStreak: 45,
          joinDate: new Date('2023-01-15'),
          lastActive: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
          department: 'Computer Science',
          year: 'Junior',
          gpa: 3.8,
          credits: 45,
          totalCredits: 120,
          
          stats: {
            coursesCompleted: 4,
            coursesInProgress: 2,
            totalAssignments: 28,
            completedAssignments: 24,
            averageScore: 81,
            totalTimeSpent: 156, // hours
            weeklyHours: 12
          },
          
          achievements: [
            {
              id: 1,
              name: 'Fast Learner',
              description: 'Complete 5 courses in one month',
              icon: 'fa-rocket',
              color: 'blue',
              earnedDate: new Date('2024-11-15'),
              rarity: 'common'
            },
            {
              id: 2,
              name: 'Problem Solver',
              description: 'Solve 100 coding challenges',
              icon: 'fa-lightbulb',
              color: 'purple',
              earnedDate: new Date('2024-10-20'),
              rarity: 'rare'
            },
            {
              id: 3,
              name: 'Consistent',
              description: 'Maintain a 30-day learning streak',
              icon: 'fa-check-circle',
              color: 'green',
              earnedDate: new Date('2024-09-10'),
              rarity: 'common'
            },
            {
              id: 4,
              name: 'Perfect Score',
              description: 'Score 100% on 5 assignments',
              icon: 'fa-star',
              color: 'yellow',
              earnedDate: new Date('2024-08-25'),
              rarity: 'epic'
            },
            {
              id: 5,
              name: 'Team Player',
              description: 'Complete 10 group projects',
              icon: 'fa-users',
              color: 'indigo',
              earnedDate: new Date('2024-07-15'),
              rarity: 'common'
            },
            {
              id: 6,
              name: 'Dedicated',
              description: 'Study for 100+ hours',
              icon: 'fa-heart',
              color: 'red',
              earnedDate: new Date('2024-06-30'),
              rarity: 'rare'
            }
          ],
          
          skills: [
            { name: 'JavaScript', level: 85, category: 'programming' },
            { name: 'React', level: 78, category: 'framework' },
            { name: 'HTML/CSS', level: 92, category: 'web' },
            { name: 'Node.js', level: 65, category: 'backend' },
            { name: 'Python', level: 70, category: 'programming' },
            { name: 'Database Design', level: 60, category: 'database' }
          ],
          
          courses: [
            {
              id: 1,
              title: 'Advanced React Concepts',
              progress: 75,
              grade: 'A-',
              instructor: 'Dr. Sarah Johnson',
              lastAccessed: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
              xp: 320
            },
            {
              id: 2,
              title: 'Web Development Fundamentals',
              progress: 100,
              grade: 'A',
              instructor: 'Prof. Michael Chen',
              completedDate: new Date('2024-10-15'),
              xp: 280
            },
            {
              id: 3,
              title: 'JavaScript Mastery',
              progress: 90,
              grade: 'B+',
              instructor: 'Dr. Emily Davis',
              lastAccessed: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
              xp: 250
            },
            {
              id: 4,
              title: 'Database Design',
              progress: 60,
              grade: 'In Progress',
              instructor: 'Prof. James Wilson',
              lastAccessed: new Date(Date.now() - 1000 * 60 * 60 * 72), // 3 days ago
              xp: 180
            }
          ],
          
          activity: [
            {
              type: 'course_completion',
              title: 'Completed "JavaScript Mastery"',
              timestamp: new Date('2024-11-20'),
              xp: 50
            },
            {
              type: 'assignment',
              title: 'Submitted "React Hooks Project"',
              timestamp: new Date('2024-11-18'),
              xp: 25
            },
            {
              type: 'achievement',
              title: 'Earned "Fast Learner" badge',
              timestamp: new Date('2024-11-15'),
              xp: 100
            },
            {
              type: 'streak',
              title: '22-day learning streak!',
              timestamp: new Date('2024-11-14'),
              xp: 30
            },
            {
              type: 'course_start',
              title: 'Started "Advanced React Concepts"',
              timestamp: new Date('2024-11-10'),
              xp: 10
            }
          ],
          
          social: {
            followers: 45,
            following: 32,
            studyGroups: 3,
            mentorships: 1
          }
        };

        setProfileData(mockProfileData);
        setEditForm({
          name: mockProfileData.name,
          bio: mockProfileData.bio,
          department: mockProfileData.department,
          year: mockProfileData.year
        });
        setIsLoading(false);
      }, 1000);

    } catch (error) {
      console.error('Error fetching profile data:', error);
      toast.error('Failed to load profile data');
      setIsLoading(false);
    }
  };

  const handleEditToggle = () => {
    if (isEditing) {
      // Reset form if canceling
      setEditForm({
        name: profileData.name,
        bio: profileData.bio,
        department: profileData.department,
        year: profileData.year
      });
    }
    setIsEditing(!isEditing);
  };

  const handleSaveProfile = async () => {
    try {
      // Mock API call to save profile
      setTimeout(() => {
        setProfileData(prev => ({
          ...prev,
          ...editForm
        }));
        setIsEditing(false);
        toast.success('Profile updated successfully');
      }, 500);
    } catch (error) {
      console.error('Error saving profile:', error);
      toast.error('Failed to update profile');
    }
  };

  const handleInputChange = (field, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getLevelProgress = () => {
    if (!profileData) return 0;
    return (profileData.xp / profileData.totalXp) * 100;
  };

  const getSkillColor = (level) => {
    if (level >= 80) return 'text-green-600';
    if (level >= 60) return 'text-blue-600';
    if (level >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'border-gray-400';
      case 'rare': return 'border-blue-500';
      case 'epic': return 'border-purple-500';
      case 'legendary': return 'border-yellow-500';
      default: return 'border-gray-400';
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes} minutes ago`;
    if (hours < 24) return `${hours} hours ago`;
    if (days < 30) return `${days} days ago`;
    return formatDate(date);
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'course_completion': return 'fa-graduation-cap';
      case 'assignment': return 'fa-file-alt';
      case 'achievement': return 'fa-trophy';
      case 'streak': return 'fa-fire';
      case 'course_start': return 'fa-play-circle';
      default: return 'fa-circle';
    }
  };

  if (isLoading) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="profile-error">
        <i className="fas fa-exclamation-circle"></i>
        <h3>Profile not found</h3>
        <p>Unable to load profile data.</p>
      </div>
    );
  }

  return (
    <div className="student-profile">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar-section">
          <div className="profile-avatar">
            {profileData.avatar}
          </div>
          <div className="profile-level">
            <span className="level-number">Level {profileData.level}</span>
            <div className="level-progress">
              <div 
                className="level-progress-bar"
                style={{ width: `${getLevelProgress()}%` }}
              ></div>
            </div>
            <span className="level-xp">{profileData.xp} / {profileData.totalXp} XP</span>
          </div>
        </div>

        <div className="profile-info">
          {isEditing ? (
            <div className="profile-edit-form">
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="edit-input"
                placeholder="Name"
              />
              <textarea
                value={editForm.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                className="edit-textarea"
                placeholder="Bio"
                rows={3}
              />
              <div className="edit-row">
                <input
                  type="text"
                  value={editForm.department}
                  onChange={(e) => handleInputChange('department', e.target.value)}
                  className="edit-input small"
                  placeholder="Department"
                />
                <input
                  type="text"
                  value={editForm.year}
                  onChange={(e) => handleInputChange('year', e.target.value)}
                  className="edit-input small"
                  placeholder="Year"
                />
              </div>
              <div className="edit-actions">
                <button className="btn btn-primary btn-sm" onClick={handleSaveProfile}>
                  <i className="fas fa-save"></i>
                  Save
                </button>
                <button className="btn btn-outline btn-sm" onClick={handleEditToggle}>
                  <i className="fas fa-times"></i>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="profile-name-section">
                <h1 className="profile-name">{profileData.name}</h1>
                <button className="btn btn-outline btn-sm" onClick={handleEditToggle}>
                  <i className="fas fa-edit"></i>
                  Edit Profile
                </button>
              </div>
              
              <p className="profile-email">{profileData.email}</p>
              <p className="profile-bio">{profileData.bio}</p>
              
              <div className="profile-meta">
                <div className="meta-item">
                  <i className="fas fa-building"></i>
                  <span>{profileData.department}</span>
                </div>
                <div className="meta-item">
                  <i className="fas fa-calendar"></i>
                  <span>{profileData.year} Year</span>
                </div>
                <div className="meta-item">
                  <i className="fas fa-chart-line"></i>
                  <span>GPA: {profileData.gpa}</span>
                </div>
                <div className="meta-item">
                  <i className="fas fa-award"></i>
                  <span>{profileData.credits} Credits</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="profile-stats">
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-fire"></i>
            </div>
            <div className="stat-info">
              <span className="stat-value">{profileData.streak}</span>
              <span className="stat-label">Day Streak</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-trophy"></i>
            </div>
            <div className="stat-info">
              <span className="stat-value">{profileData.achievements.length}</span>
              <span className="stat-label">Achievements</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-clock"></i>
            </div>
            <div className="stat-info">
              <span className="stat-value">{profileData.stats.weeklyHours}h</span>
              <span className="stat-label">This Week</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="profile-tabs">
        <button 
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`tab ${activeTab === 'achievements' ? 'active' : ''}`}
          onClick={() => setActiveTab('achievements')}
        >
          Achievements
        </button>
        <button 
          className={`tab ${activeTab === 'skills' ? 'active' : ''}`}
          onClick={() => setActiveTab('skills')}
        >
          Skills
        </button>
        <button 
          className={`tab ${activeTab === 'courses' ? 'active' : ''}`}
          onClick={() => setActiveTab('courses')}
        >
          Courses
        </button>
        <button 
          className={`tab ${activeTab === 'activity' ? 'active' : ''}`}
          onClick={() => setActiveTab('activity')}
        >
          Activity
        </button>
      </div>

      {/* Tab Content */}
      <div className="profile-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            <div className="overview-grid">
              <div className="overview-section">
                <h3>Learning Statistics</h3>
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-label">Courses Completed</span>
                    <span className="stat-value">{profileData.stats.coursesCompleted}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Courses In Progress</span>
                    <span className="stat-value">{profileData.stats.coursesInProgress}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Assignments Completed</span>
                    <span className="stat-value">{profileData.stats.completedAssignments}/{profileData.stats.totalAssignments}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Average Score</span>
                    <span className="stat-value">{profileData.stats.averageScore}%</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Total Study Time</span>
                    <span className="stat-value">{profileData.stats.totalTimeSpent} hours</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Longest Streak</span>
                    <span className="stat-value">{profileData.longestStreak} days</span>
                  </div>
                </div>
              </div>

              <div className="overview-section">
                <h3>Recent Achievements</h3>
                <div className="achievements-preview">
                  {profileData.achievements.slice(0, 3).map(achievement => (
                    <div key={achievement.id} className="achievement-card">
                      <div className={`achievement-icon ${achievement.color}`}>
                        <i className={`fas ${achievement.icon}`}></i>
                      </div>
                      <div className="achievement-info">
                        <h4>{achievement.name}</h4>
                        <p>{achievement.description}</p>
                        <span className="achievement-date">{formatDate(achievement.earnedDate)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overview-section">
                <h3>Social Activity</h3>
                <div className="social-stats">
                  <div className="social-item">
                    <i className="fas fa-users"></i>
                    <div>
                      <span className="social-value">{profileData.social.followers}</span>
                      <span className="social-label">Followers</span>
                    </div>
                  </div>
                  <div className="social-item">
                    <i className="fas fa-user-friends"></i>
                    <div>
                      <span className="social-value">{profileData.social.following}</span>
                      <span className="social-label">Following</span>
                    </div>
                  </div>
                  <div className="social-item">
                    <i className="fas fa-users-cog"></i>
                    <div>
                      <span className="social-value">{profileData.social.studyGroups}</span>
                      <span className="social-label">Study Groups</span>
                    </div>
                  </div>
                  <div className="social-item">
                    <i className="fas fa-chalkboard-teacher"></i>
                    <div>
                      <span className="social-value">{profileData.social.mentorships}</span>
                      <span className="social-label">Mentorships</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="achievements-tab">
            <div className="achievements-header">
              <h3>Achievements ({profileData.achievements.length})</h3>
              <div className="achievement-filters">
                <button className="filter-btn active">All</button>
                <button className="filter-btn">Recent</button>
                <button className="filter-btn">Rare</button>
              </div>
            </div>
            
            <div className="achievements-grid">
              {profileData.achievements.map(achievement => (
                <div key={achievement.id} className={`achievement-card ${getRarityColor(achievement.rarity)}`}>
                  <div className={`achievement-icon ${achievement.color}`}>
                    <i className={`fas ${achievement.icon}`}></i>
                  </div>
                  <div className="achievement-info">
                    <h4>{achievement.name}</h4>
                    <p>{achievement.description}</p>
                    <div className="achievement-meta">
                      <span className="achievement-date">{formatDate(achievement.earnedDate)}</span>
                      <span className="achievement-rarity">{achievement.rarity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="skills-tab">
            <div className="skills-header">
              <h3>Skills & Expertise</h3>
              <p className="skills-description">Your proficiency levels in different technologies and subjects</p>
            </div>
            
            <div className="skills-grid">
              {profileData.skills.map((skill, index) => (
                <div key={index} className="skill-card">
                  <div className="skill-header">
                    <h4 className="skill-name">{skill.name}</h4>
                    <span className={`skill-level ${getSkillColor(skill.level)}`}>
                      {skill.level}%
                    </span>
                  </div>
                  <div className="skill-progress">
                    <div 
                      className="skill-progress-bar"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <span className="skill-category">{skill.category}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'courses' && (
          <div className="courses-tab">
            <div className="courses-header">
              <h3>Course History</h3>
              <div className="course-stats">
                <span>{profileData.stats.coursesCompleted} Completed</span>
                <span>{profileData.stats.coursesInProgress} In Progress</span>
              </div>
            </div>
            
            <div className="courses-list">
              {profileData.courses.map(course => (
                <div key={course.id} className="course-card">
                  <div className="course-info">
                    <h4 className="course-title">{course.title}</h4>
                    <p className="course-instructor">Instructor: {course.instructor}</p>
                    <div className="course-meta">
                      <span className="course-grade">Grade: {course.grade}</span>
                      <span className="course-xp">XP: {course.xp}</span>
                    </div>
                  </div>
                  
                  <div className="course-progress">
                    <div className="progress-info">
                      <span className="progress-label">Progress</span>
                      <span className="progress-value">{course.progress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="course-timeline">
                    {course.completedDate ? (
                      <span className="completed-date">
                        <i className="fas fa-check-circle"></i>
                        Completed {formatDate(course.completedDate)}
                      </span>
                    ) : (
                      <span className="last-accessed">
                        <i className="fas fa-clock"></i>
                        Last accessed {formatTimeAgo(course.lastAccessed)}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="activity-tab">
            <div className="activity-header">
              <h3>Recent Activity</h3>
              <p className="activity-description">Your latest learning activities and accomplishments</p>
            </div>
            
            <div className="activity-timeline">
              {profileData.activity.map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-icon">
                    <i className={`fas ${getActivityIcon(activity.type)}`}></i>
                  </div>
                  <div className="activity-content">
                    <h4 className="activity-title">{activity.title}</h4>
                    <span className="activity-time">{formatTimeAgo(activity.timestamp)}</span>
                    {activity.xp && (
                      <span className="activity-xp">+{activity.xp} XP</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentProfile;
