import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import './notifications.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [unreadCount, setUnreadCount] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    lowProgressAlerts: true,
    levelUpAlerts: true,
    assignmentReminders: true,
    courseUpdates: true,
    achievementAlerts: true,
    weeklyReports: false
  });

  useEffect(() => {
    fetchNotifications();
  }, []);

  useEffect(() => {
    updateUnreadCount();
  }, [notifications]);

  const fetchNotifications = async () => {
    try {
      setIsLoading(true);
      
      // Mock API call
      setTimeout(() => {
        const mockNotifications = [
          {
            id: 1,
            type: 'achievement',
            title: 'Level Up!',
            message: 'Congratulations! You\'ve reached Level 8. Keep up the great work!',
            timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
            read: false,
            priority: 'high',
            icon: 'fa-trophy',
            color: 'yellow',
            action: {
              text: 'View Profile',
              link: '/profile'
            }
          },
          {
            id: 2,
            type: 'progress',
            title: 'Low Progress Alert',
            message: 'Your progress in "Advanced React Concepts" is below 60%. Consider reviewing recent materials.',
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
            read: false,
            priority: 'medium',
            icon: 'fa-exclamation-triangle',
            color: 'orange',
            action: {
              text: 'Continue Learning',
              link: '/courses/advanced-react'
            }
          },
          {
            id: 3,
            type: 'assignment',
            title: 'Assignment Due Soon',
            message: 'Your "React Hooks Project" assignment is due in 2 days. Don\'t forget to submit!',
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
            read: true,
            priority: 'high',
            icon: 'fa-calendar-check',
            color: 'red',
            action: {
              text: 'View Assignment',
              link: '/assignments/react-hooks-project'
            }
          },
          {
            id: 4,
            type: 'course',
            title: 'New Course Available',
            message: 'Check out the new "TypeScript Fundamentals" course now available in your learning path.',
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
            read: true,
            priority: 'low',
            icon: 'fa-book-open',
            color: 'blue',
            action: {
              text: 'Explore Course',
              link: '/courses/typescript-fundamentals'
            }
          },
          {
            id: 5,
            type: 'achievement',
            title: 'Badge Earned!',
            message: 'You\'ve earned the "Fast Learner" badge for completing 5 courses this month!',
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
            read: true,
            priority: 'medium',
            icon: 'fa-medal',
            color: 'purple',
            action: {
              text: 'View Badges',
              link: '/profile/badges'
            }
          },
          {
            id: 6,
            type: 'streak',
            title: 'Learning Streak!',
            message: 'You\'ve maintained a 15-day learning streak! Keep the momentum going!',
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
            read: false,
            priority: 'medium',
            icon: 'fa-fire',
            color: 'green',
            action: {
              text: 'View Progress',
              link: '/progress'
            }
          },
          {
            id: 7,
            type: 'reminder',
            title: 'Weekly Progress Report',
            message: 'Your weekly progress report is ready. See how you performed this week!',
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
            read: true,
            priority: 'low',
            icon: 'fa-chart-line',
            color: 'indigo',
            action: {
              text: 'View Report',
              link: '/reports/weekly'
            }
          },
          {
            id: 8,
            type: 'social',
            title: 'New Follower',
            message: 'Sarah Johnson started following your learning journey.',
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4), // 4 days ago
            read: true,
            priority: 'low',
            icon: 'fa-user-plus',
            color: 'gray',
            action: {
              text: 'View Profile',
              link: '/users/sarah-johnson'
            }
          }
        ];

        setNotifications(mockNotifications);
        setIsLoading(false);
      }, 1000);

    } catch (error) {
      console.error('Error fetching notifications:', error);
      toast.error('Failed to load notifications');
      setIsLoading(false);
    }
  };

  const updateUnreadCount = () => {
    const unread = notifications.filter(n => !n.read).length;
    setUnreadCount(unread);
  };

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    toast.success('Notification deleted');
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    toast.success('All notifications cleared');
  };

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
    
    if (notification.action?.link) {
      // In a real app, this would navigate to the link
      console.log('Navigate to:', notification.action.link);
    }
  };

  const handleActionClick = (e, notification) => {
    e.stopPropagation();
    handleNotificationClick(notification);
  };

  const getFilteredNotifications = () => {
    switch (filter) {
      case 'unread':
        return notifications.filter(n => !n.read);
      case 'important':
        return notifications.filter(n => n.priority === 'high');
      case 'achievements':
        return notifications.filter(n => n.type === 'achievement');
      case 'progress':
        return notifications.filter(n => n.type === 'progress' || n.type === 'streak');
      case 'assignments':
        return notifications.filter(n => n.type === 'assignment');
      default:
        return notifications;
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
    return timestamp.toLocaleDateString();
  };

  const getNotificationIcon = (notification) => {
    const iconClass = `fas ${notification.icon}`;
    const colorClass = `notification-icon ${notification.color}`;
    
    return (
      <div className={colorClass}>
        <i className={iconClass}></i>
      </div>
    );
  };

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const saveSettings = () => {
    // Mock API call to save settings
    toast.success('Notification settings saved successfully');
    setShowSettings(false);
  };

  if (isLoading) {
    return (
      <div className="notifications-loading">
        <div className="loading-spinner"></div>
        <p>Loading notifications...</p>
      </div>
    );
  }

  const filteredNotifications = getFilteredNotifications();

  return (
    <div className="notifications">
      <div className="notifications-header">
        <div className="header-left">
          <h2>Notifications</h2>
          {unreadCount > 0 && (
            <span className="unread-badge">{unreadCount} unread</span>
          )}
        </div>
        
        <div className="header-actions">
          <button 
            className="btn btn-outline btn-sm"
            onClick={() => setShowSettings(!showSettings)}
          >
            <i className="fas fa-cog"></i>
            Settings
          </button>
          
          {notifications.length > 0 && (
            <button 
              className="btn btn-outline btn-sm"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              <i className="fas fa-check-double"></i>
              Mark All Read
            </button>
          )}
          
          {notifications.length > 0 && (
            <button 
              className="btn btn-outline btn-sm btn-danger"
              onClick={clearAllNotifications}
            >
              <i className="fas fa-trash"></i>
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Notification Settings */}
      {showSettings && (
        <div className="notification-settings">
          <div className="settings-header">
            <h3>Notification Settings</h3>
            <button 
              className="btn btn-sm btn-outline"
              onClick={() => setShowSettings(false)}
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          <div className="settings-content">
            <div className="settings-grid">
              <div className="setting-item">
                <label className="setting-label">
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                  />
                  <span>Email Notifications</span>
                </label>
                <p className="setting-description">Receive notifications via email</p>
              </div>
              
              <div className="setting-item">
                <label className="setting-label">
                  <input
                    type="checkbox"
                    checked={settings.pushNotifications}
                    onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
                  />
                  <span>Push Notifications</span>
                </label>
                <p className="setting-description">Receive browser push notifications</p>
              </div>
              
              <div className="setting-item">
                <label className="setting-label">
                  <input
                    type="checkbox"
                    checked={settings.lowProgressAlerts}
                    onChange={(e) => handleSettingChange('lowProgressAlerts', e.target.checked)}
                  />
                  <span>Low Progress Alerts</span>
                </label>
                <p className="setting-description">Alert when course progress falls below 60%</p>
              </div>
              
              <div className="setting-item">
                <label className="setting-label">
                  <input
                    type="checkbox"
                    checked={settings.levelUpAlerts}
                    onChange={(e) => handleSettingChange('levelUpAlerts', e.target.checked)}
                  />
                  <span>Level Up Notifications</span>
                </label>
                <p className="setting-description">Notify when you reach a new level</p>
              </div>
              
              <div className="setting-item">
                <label className="setting-label">
                  <input
                    type="checkbox"
                    checked={settings.assignmentReminders}
                    onChange={(e) => handleSettingChange('assignmentReminders', e.target.checked)}
                  />
                  <span>Assignment Reminders</span>
                </label>
                <p className="setting-description">Remind about upcoming assignment deadlines</p>
              </div>
              
              <div className="setting-item">
                <label className="setting-label">
                  <input
                    type="checkbox"
                    checked={settings.courseUpdates}
                    onChange={(e) => handleSettingChange('courseUpdates', e.target.checked)}
                  />
                  <span>Course Updates</span>
                </label>
                <p className="setting-description">Notify about new courses and content</p>
              </div>
              
              <div className="setting-item">
                <label className="setting-label">
                  <input
                    type="checkbox"
                    checked={settings.achievementAlerts}
                    onChange={(e) => handleSettingChange('achievementAlerts', e.target.checked)}
                  />
                  <span>Achievement Alerts</span>
                </label>
                <p className="setting-description">Notify when you earn badges and achievements</p>
              </div>
              
              <div className="setting-item">
                <label className="setting-label">
                  <input
                    type="checkbox"
                    checked={settings.weeklyReports}
                    onChange={(e) => handleSettingChange('weeklyReports', e.target.checked)}
                  />
                  <span>Weekly Progress Reports</span>
                </label>
                <p className="setting-description">Receive weekly learning progress summaries</p>
              </div>
            </div>
            
            <div className="settings-actions">
              <button className="btn btn-primary" onClick={saveSettings}>
                <i className="fas fa-save"></i>
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="notification-filters">
        <button 
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({notifications.length})
        </button>
        <button 
          className={`filter-tab ${filter === 'unread' ? 'active' : ''}`}
          onClick={() => setFilter('unread')}
        >
          Unread ({unreadCount})
        </button>
        <button 
          className={`filter-tab ${filter === 'important' ? 'active' : ''}`}
          onClick={() => setFilter('important')}
        >
          Important
        </button>
        <button 
          className={`filter-tab ${filter === 'achievements' ? 'active' : ''}`}
          onClick={() => setFilter('achievements')}
        >
          Achievements
        </button>
        <button 
          className={`filter-tab ${filter === 'progress' ? 'active' : ''}`}
          onClick={() => setFilter('progress')}
        >
          Progress
        </button>
        <button 
          className={`filter-tab ${filter === 'assignments' ? 'active' : ''}`}
          onClick={() => setFilter('assignments')}
        >
          Assignments
        </button>
      </div>

      {/* Notifications List */}
      <div className="notifications-list">
        {filteredNotifications.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-bell-slash"></i>
            <h3>No notifications</h3>
            <p>
              {filter === 'all' 
                ? "You're all caught up! No new notifications."
                : `No ${filter} notifications found.`
              }
            </p>
          </div>
        ) : (
          filteredNotifications.map(notification => (
            <div 
              key={notification.id}
              className={`notification-item ${!notification.read ? 'unread' : ''} priority-${notification.priority}`}
              onClick={() => handleNotificationClick(notification)}
            >
              <div className="notification-content">
                {getNotificationIcon(notification)}
                
                <div className="notification-details">
                  <div className="notification-header">
                    <h4 className="notification-title">{notification.title}</h4>
                    <span className="notification-time">
                      {formatTimestamp(notification.timestamp)}
                    </span>
                  </div>
                  
                  <p className="notification-message">{notification.message}</p>
                  
                  {notification.action && (
                    <button 
                      className="notification-action"
                      onClick={(e) => handleActionClick(e, notification)}
                    >
                      {notification.action.text}
                      <i className="fas fa-arrow-right"></i>
                    </button>
                  )}
                </div>
              </div>
              
              <div className="notification-actions">
                {!notification.read && (
                  <button 
                    className="action-btn mark-read"
                    onClick={(e) => {
                      e.stopPropagation();
                      markAsRead(notification.id);
                    }}
                    title="Mark as read"
                  >
                    <i className="fas fa-envelope-open"></i>
                  </button>
                )}
                
                <button 
                  className="action-btn delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteNotification(notification.id);
                  }}
                  title="Delete notification"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
