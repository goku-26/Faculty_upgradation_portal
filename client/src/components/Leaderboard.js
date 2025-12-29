import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import './leaderboard.css';

const Leaderboard = ({ courseId = null, timeframe = 'weekly' }) => {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState(timeframe);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [userRank, setUserRank] = useState(null);

  useEffect(() => {
    fetchLeaderboardData();
  }, [selectedTimeframe, selectedCategory, courseId]);

  const fetchLeaderboardData = async () => {
    try {
      setIsLoading(true);
      
      // Mock API call
      setTimeout(() => {
        const mockData = [
          {
            id: 1,
            name: 'Sarah Johnson',
            avatar: 'SJ',
            email: 'sarah.j@university.edu',
            level: 12,
            xp: 2450,
            badges: 15,
            streak: 45,
            coursesCompleted: 8,
            averageScore: 92,
            rank: 1,
            change: 0,
            achievements: ['Fast Learner', 'Perfect Score', 'Consistent']
          },
          {
            id: 2,
            name: 'Michael Chen',
            avatar: 'MC',
            email: 'michael.c@university.edu',
            level: 11,
            xp: 2280,
            badges: 13,
            streak: 38,
            coursesCompleted: 7,
            averageScore: 89,
            rank: 2,
            change: 1,
            achievements: ['Problem Solver', 'Team Player']
          },
          {
            id: 3,
            name: 'Emily Davis',
            avatar: 'ED',
            email: 'emily.d@university.edu',
            level: 10,
            xp: 2100,
            badges: 12,
            streak: 32,
            coursesCompleted: 6,
            averageScore: 87,
            rank: 3,
            change: -1,
            achievements: ['Creative Thinker', 'Quick Learner']
          },
          {
            id: 4,
            name: 'James Wilson',
            avatar: 'JW',
            email: 'james.w@university.edu',
            level: 9,
            xp: 1950,
            badges: 10,
            streak: 28,
            coursesCompleted: 5,
            averageScore: 85,
            rank: 4,
            change: 2,
            achievements: ['Dedicated', 'Hard Worker']
          },
          {
            id: 5,
            name: 'Maria Garcia',
            avatar: 'MG',
            email: 'maria.g@university.edu',
            level: 9,
            xp: 1880,
            badges: 11,
            streak: 25,
            coursesCompleted: 5,
            averageScore: 83,
            rank: 5,
            change: -2,
            achievements: ['Persistent', 'Helpful']
          },
          {
            id: 6,
            name: 'David Lee',
            avatar: 'DL',
            email: 'david.l@university.edu',
            level: 8,
            xp: 1720,
            badges: 9,
            streak: 22,
            coursesCompleted: 4,
            averageScore: 81,
            rank: 6,
            change: 0,
            achievements: ['Analytical', 'Detail Oriented']
          },
          {
            id: 7,
            name: 'Lisa Anderson',
            avatar: 'LA',
            email: 'lisa.a@university.edu',
            level: 8,
            xp: 1650,
            badges: 8,
            streak: 20,
            coursesCompleted: 4,
            averageScore: 79,
            rank: 7,
            change: 1,
            achievements: ['Consistent', 'Improving']
          },
          {
            id: 8,
            name: 'Robert Taylor',
            avatar: 'RT',
            email: 'robert.t@university.edu',
            level: 7,
            xp: 1520,
            badges: 7,
            streak: 18,
            coursesCompleted: 3,
            averageScore: 77,
            rank: 8,
            change: -1,
            achievements: ['Steady Progress']
          },
          {
            id: 9,
            name: 'Jennifer Brown',
            avatar: 'JB',
            email: 'jennifer.b@university.edu',
            level: 7,
            xp: 1480,
            badges: 8,
            streak: 15,
            coursesCompleted: 3,
            averageScore: 76,
            rank: 9,
            change: 3,
            achievements: ['Rising Star', 'Enthusiastic']
          },
          {
            id: 10,
            name: 'William Martinez',
            avatar: 'WM',
            email: 'william.m@university.edu',
            level: 6,
            xp: 1350,
            badges: 6,
            streak: 12,
            coursesCompleted: 2,
            averageScore: 74,
            rank: 10,
            change: -3,
            achievements: ['Newcomer', 'Quick Start']
          }
        ];

        // Find current user's rank (mock user is at position 6)
        const currentUserRank = mockData.find(user => user.id === 6);
        setUserRank(currentUserRank);

        setLeaderboardData(mockData);
        setIsLoading(false);
      }, 1000);

    } catch (error) {
      console.error('Error fetching leaderboard data:', error);
      toast.error('Failed to load leaderboard data');
      setIsLoading(false);
    }
  };

  const getTimeframeLabel = (timeframe) => {
    const labels = {
      daily: 'Today',
      weekly: 'This Week',
      monthly: 'This Month',
      allTime: 'All Time'
    };
    return labels[timeframe] || timeframe;
  };

  const getCategoryLabel = (category) => {
    const labels = {
      all: 'All Categories',
      xp: 'XP Points',
      streak: 'Learning Streak',
      courses: 'Courses Completed',
      scores: 'Average Scores'
    };
    return labels[category] || category;
  };

  const getRankChangeIcon = (change) => {
    if (change > 0) return <i className="fas fa-arrow-up text-green-500"></i>;
    if (change < 0) return <i className="fas fa-arrow-down text-red-500"></i>;
    return <i className="fas fa-minus text-gray-400"></i>;
  };

  const getMedalIcon = (rank) => {
    if (rank === 1) return <i className="fas fa-trophy text-yellow-500"></i>;
    if (rank === 2) return <i className="fas fa-medal text-gray-400"></i>;
    if (rank === 3) return <i className="fas fa-medal text-orange-600"></i>;
    return null;
  };

  const getLevelColor = (level) => {
    if (level >= 10) return 'text-purple-600';
    if (level >= 7) return 'text-blue-600';
    if (level >= 5) return 'text-green-600';
    return 'text-gray-600';
  };

  if (isLoading) {
    return (
      <div className="leaderboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading leaderboard...</p>
      </div>
    );
  }

  return (
    <div className="leaderboard">
      <div className="leaderboard-header">
        <h2>Leaderboard</h2>
        <div className="leaderboard-controls">
          <div className="timeframe-selector">
            <label htmlFor="timeframe">Timeframe:</label>
            <select
              id="timeframe"
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="form-control"
            >
              <option value="daily">Today</option>
              <option value="weekly">This Week</option>
              <option value="monthly">This Month</option>
              <option value="allTime">All Time</option>
            </select>
          </div>
          
          <div className="category-selector">
            <label htmlFor="category">Category:</label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="form-control"
            >
              <option value="all">All Categories</option>
              <option value="xp">XP Points</option>
              <option value="streak">Learning Streak</option>
              <option value="courses">Courses Completed</option>
              <option value="scores">Average Scores</option>
            </select>
          </div>
        </div>
      </div>

      {/* Current User's Rank */}
      {userRank && (
        <div className="user-rank-card">
          <div className="user-rank-header">
            <h3>Your Ranking</h3>
            <span className="rank-number">#{userRank.rank}</span>
          </div>
          <div className="user-rank-details">
            <div className="user-info">
              <div className="user-avatar">{userRank.avatar}</div>
              <div className="user-details">
                <h4>{userRank.name}</h4>
                <p className="user-email">{userRank.email}</p>
              </div>
            </div>
            <div className="user-stats">
              <div className="stat">
                <span className="stat-label">Level</span>
                <span className={`stat-value ${getLevelColor(userRank.level)}`}>{userRank.level}</span>
              </div>
              <div className="stat">
                <span className="stat-label">XP</span>
                <span className="stat-value">{userRank.xp.toLocaleString()}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Streak</span>
                <span className="stat-value">{userRank.streak} days</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top 3 Podium */}
      <div className="podium">
        {leaderboardData.slice(0, 3).map((user, index) => (
          <div key={user.id} className={`podium-item position-${index + 1}`}>
            <div className="podium-rank">
              {getMedalIcon(user.rank)}
              <span className="rank-number">#{user.rank}</span>
            </div>
            <div className="podium-avatar">{user.avatar}</div>
            <h4 className="podium-name">{user.name}</h4>
            <div className="podium-stats">
              <div className="podium-xp">
                <i className="fas fa-star"></i>
                <span>{user.xp.toLocaleString()} XP</span>
              </div>
              <div className="podium-level">
                <i className="fas fa-layer-group"></i>
                <span>Level {user.level}</span>
              </div>
            </div>
            <div className="rank-change">
              {getRankChangeIcon(user.change)}
              <span className="change-text">{Math.abs(user.change)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Full Leaderboard List */}
      <div className="leaderboard-list">
        <div className="list-header">
          <h3>Full Rankings</h3>
          <span className="total-players">{leaderboardData.length} students</span>
        </div>
        
        <div className="leaderboard-table">
          <div className="table-header">
            <div className="rank-col">Rank</div>
            <div className="student-col">Student</div>
            <div className="level-col">Level</div>
            <div className="xp-col">XP</div>
            <div className="streak-col">Streak</div>
            <div className="badges-col">Badges</div>
            <div className="change-col">Change</div>
          </div>
          
          <div className="table-body">
            {leaderboardData.map((user) => (
              <div key={user.id} className={`table-row ${userRank?.id === user.id ? 'current-user' : ''}`}>
                <div className="rank-col">
                  <div className="rank-display">
                    {getMedalIcon(user.rank)}
                    <span className="rank-number">#{user.rank}</span>
                  </div>
                </div>
                
                <div className="student-col">
                  <div className="student-info">
                    <div className="student-avatar">{user.avatar}</div>
                    <div className="student-details">
                      <h4 className="student-name">{user.name}</h4>
                      <p className="student-email">{user.email}</p>
                    </div>
                  </div>
                </div>
                
                <div className="level-col">
                  <span className={`level-badge ${getLevelColor(user.level)}`}>
                    Lvl {user.level}
                  </span>
                </div>
                
                <div className="xp-col">
                  <div className="xp-display">
                    <i className="fas fa-star"></i>
                    <span>{user.xp.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="streak-col">
                  <div className="streak-display">
                    <i className="fas fa-fire"></i>
                    <span>{user.streak} days</span>
                  </div>
                </div>
                
                <div className="badges-col">
                  <div className="badges-display">
                    <i className="fas fa-award"></i>
                    <span>{user.badges}</span>
                  </div>
                </div>
                
                <div className="change-col">
                  <div className="rank-change">
                    {getRankChangeIcon(user.change)}
                    <span className="change-text">{Math.abs(user.change)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievements Showcase */}
      <div className="achievements-showcase">
        <h3>Top Achievements</h3>
        <div className="achievements-grid">
          {[
            { name: 'Fast Learner', icon: 'fa-rocket', color: 'blue', count: 5 },
            { name: 'Perfect Score', icon: 'fa-star', color: 'yellow', count: 3 },
            { name: 'Consistent', icon: 'fa-check-circle', color: 'green', count: 7 },
            { name: 'Problem Solver', icon: 'fa-lightbulb', color: 'purple', count: 4 },
            { name: 'Team Player', icon: 'fa-users', color: 'indigo', count: 6 },
            { name: 'Creative Thinker', icon: 'fa-palette', color: 'pink', count: 2 }
          ].map((achievement, index) => (
            <div key={index} className="achievement-card">
              <div className={`achievement-icon ${achievement.color}`}>
                <i className={`fas ${achievement.icon}`}></i>
              </div>
              <div className="achievement-info">
                <h4>{achievement.name}</h4>
                <span className="achievement-count">{achievement.count} students</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
