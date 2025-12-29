const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

// Mock student data - replace with actual database queries
const mockEnrolledCourses = [
  {
    id: 1,
    title: 'Advanced Web Development',
    instructor: 'Dr. Sarah Johnson',
    description: 'Master modern web development with React and Node.js',
    category: 'Web Development',
    duration: 12,
    level: 'advanced',
    progress: 75,
    status: 'in-progress',
    enrolledDate: '2023-09-01',
    lastAccessed: '2023-11-15T14:30:00Z',
    image: 'web-dev',
    modules: [
      { id: 1, title: 'Introduction', progress: 100 },
      { id: 2, title: 'React Fundamentals', progress: 80 },
      { id: 3, title: 'State Management', progress: 60 },
      { id: 4, title: 'Advanced Patterns', progress: 0 }
    ]
  },
  {
    id: 2,
    title: 'Machine Learning Basics',
    instructor: 'Prof. Michael Chen',
    description: 'Introduction to machine learning concepts and algorithms',
    category: 'Data Science',
    duration: 10,
    level: 'intermediate',
    progress: 30,
    status: 'in-progress',
    enrolledDate: '2023-10-01',
    lastAccessed: '2023-11-10T09:15:00Z',
    image: 'ml-basics',
    modules: [
      { id: 1, title: 'Introduction to ML', progress: 100 },
      { id: 2, title: 'Supervised Learning', progress: 50 },
      { id: 3, title: 'Unsupervised Learning', progress: 0 },
      { id: 4, title: 'Neural Networks', progress: 0 }
    ]
  }
];

const mockProgress = {
  overall: {
    totalCourses: 2,
    completedCourses: 0,
    inProgressCourses: 2,
    averageProgress: 52.5,
    totalTimeSpent: 156, // hours
    weeklyHours: 12,
    streak: 22,
    xp: 1720,
    level: 8,
    badges: 15
  },
  courses: [
    {
      courseId: 1,
      progress: 75,
      timeSpent: 98,
      lastAccessed: '2023-11-15T14:30:00Z',
      modulesCompleted: 1,
      lessonsCompleted: 12,
      assignmentsCompleted: 8,
      quizScores: [85, 92, 78, 88]
    },
    {
      courseId: 2,
      progress: 30,
      timeSpent: 58,
      lastAccessed: '2023-11-10T09:15:00Z',
      modulesCompleted: 0,
      lessonsCompleted: 4,
      assignmentsCompleted: 2,
      quizScores: [75, 82]
    }
  ]
};

const mockLeaderboard = [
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
    change: 0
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
    change: 1
  },
  {
    id: 3,
    name: 'David Lee',
    avatar: 'DL',
    email: 'david.l@university.edu',
    level: 8,
    xp: 1720,
    badges: 10,
    streak: 22,
    coursesCompleted: 4,
    averageScore: 81,
    rank: 3,
    change: -1
  }
];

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
    title: 'Course Progress Alert',
    message: 'You\'re making great progress in Advanced Web Development! Keep it up!',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    read: false,
    priority: 'medium',
    icon: 'fa-chart-line',
    color: 'blue',
    action: {
      text: 'View Course',
      link: '/courses/1'
    }
  },
  {
    id: 3,
    type: 'system',
    title: 'New Course Available',
    message: 'Check out our new course on Data Structures & Algorithms!',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    read: true,
    priority: 'low',
    icon: 'fa-book',
    color: 'green',
    action: {
      text: 'Browse Courses',
      link: '/courses'
    }
  }
];

exports.getEnrolledCourses = catchAsync(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
    results: mockEnrolledCourses.length,
    data: {
      courses: mockEnrolledCourses
    }
  });
});

exports.getCourseContent = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { moduleId, lessonId } = req.query;

  const course = mockEnrolledCourses.find(c => c.id === parseInt(id));
  if (!course) {
    return next(new AppError('Course not found or you are not enrolled', 404));
  }

  // Return course structure with content
  let content = {
    course: {
      id: course.id,
      title: course.title,
      description: course.description,
      instructor: course.instructor,
      progress: course.progress,
      modules: course.modules
    }
  };

  // If specific module requested, include module content
  if (moduleId) {
    const module = course.modules.find(m => m.id === parseInt(moduleId));
    if (module) {
      content.module = module;
      // Mock lesson content
      content.lessons = [
        {
          id: 1,
          title: 'Introduction to React',
          type: 'video',
          duration: '45 min',
          completed: true,
          contentUrl: 'https://example.com/video1'
        },
        {
          id: 2,
          title: 'React Components',
          type: 'video',
          duration: '30 min',
          completed: true,
          contentUrl: 'https://example.com/video2'
        },
        {
          id: 3,
          title: 'State Management Quiz',
          type: 'quiz',
          duration: '20 min',
          completed: false,
          questions: 10
        }
      ];
    }
  }

  res.status(200).json({
    status: 'success',
    data: content
  });
});

exports.getProgress = catchAsync(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
    data: mockProgress
  });
});

exports.getCourseProgress = catchAsync(async (req, res, next) => {
  const { courseId } = req.params;

  const courseProgress = mockProgress.courses.find(c => c.courseId === parseInt(courseId));
  if (!courseProgress) {
    return next(new AppError('Course progress not found', 404));
  }

  res.status(200).json({
    status: 'success',
    data: courseProgress
  });
});

exports.updateProgress = catchAsync(async (req, res, next) => {
  const { courseId, lessonId, progress, timeSpent } = req.body;

  // In a real implementation, update progress in database
  // For now, just return success
  res.status(200).json({
    status: 'success',
    message: 'Progress updated successfully',
    data: {
      courseId,
      lessonId,
      progress,
      timeSpent
    }
  });
});

exports.getLeaderboard = catchAsync(async (req, res, next) => {
  const { timeframe = 'all-time', courseId, limit = 50 } = req.query;

  let leaderboard = [...mockLeaderboard];

  // Filter by course if specified
  if (courseId) {
    // In a real implementation, filter by course-specific performance
    leaderboard = leaderboard.slice(0, 10); // Mock filtering
  }

  // Limit results
  leaderboard = leaderboard.slice(0, parseInt(limit));

  res.status(200).json({
    status: 'success',
    results: leaderboard.length,
    data: {
      leaderboard,
      userRank: leaderboard.find(u => u.id === 3)?.rank || null, // Mock current user
      timeframe,
      filters: { courseId, limit }
    }
  });
});

exports.getNotifications = catchAsync(async (req, res, next) => {
  const { type = 'all', limit = 20 } = req.query;

  let notifications = [...mockNotifications];

  // Filter by type
  if (type !== 'all') {
    notifications = notifications.filter(n => n.type === type);
  }

  // Filter unread if specified
  if (type === 'unread') {
    notifications = notifications.filter(n => !n.read);
  }

  // Limit results and sort by timestamp
  notifications = notifications
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, parseInt(limit));

  res.status(200).json({
    status: 'success',
    results: notifications.length,
    data: {
      notifications,
      unreadCount: mockNotifications.filter(n => !n.read).length
    }
  });
});

exports.markNotificationRead = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const notificationIndex = mockNotifications.findIndex(n => n.id === parseInt(id));
  if (notificationIndex === -1) {
    return next(new AppError('Notification not found', 404));
  }

  mockNotifications[notificationIndex].read = true;

  res.status(200).json({
    status: 'success',
    message: 'Notification marked as read',
    data: {
      notification: mockNotifications[notificationIndex]
    }
  });
});

exports.markAllNotificationsRead = catchAsync(async (req, res, next) => {
  mockNotifications.forEach(n => n.read = true);

  res.status(200).json({
    status: 'success',
    message: 'All notifications marked as read'
  });
});

exports.getProfile = catchAsync(async (req, res, next) => {
  // Mock user profile data
  const profile = {
    id: req.user.id,
    name: 'David Lee',
    email: 'david.l@university.edu',
    avatar: 'DL',
    bio: 'Passionate learner focused on web development and modern JavaScript frameworks.',
    level: 8,
    xp: 1720,
    totalXp: 2000,
    streak: 22,
    longestStreak: 45,
    joinDate: '2023-01-15',
    lastActive: new Date(Date.now() - 1000 * 60 * 60 * 2),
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
      totalTimeSpent: 156,
      weeklyHours: 12
    },
    achievements: [
      { id: 1, title: 'Fast Learner', description: 'Complete 5 courses', earned: true, date: '2023-10-15' },
      { id: 2, title: 'Consistent', description: '30-day streak', earned: true, date: '2023-11-01' },
      { id: 3, title: 'High Scorer', description: 'Average score above 80%', earned: true, date: '2023-10-20' }
    ],
    skills: [
      { name: 'JavaScript', level: 85 },
      { name: 'React', level: 78 },
      { name: 'Node.js', level: 72 },
      { name: 'Python', level: 65 }
    ]
  };

  res.status(200).json({
    status: 'success',
    data: { profile }
  });
});

exports.updateProfile = catchAsync(async (req, res, next) => {
  const { name, bio, department, year } = req.body;

  // In a real implementation, update user profile in database
  const updatedProfile = {
    id: req.user.id,
    name: name || 'David Lee',
    bio: bio || 'Passionate learner focused on web development.',
    department: department || 'Computer Science',
    year: year || 'Junior',
    updatedAt: new Date()
  };

  res.status(200).json({
    status: 'success',
    message: 'Profile updated successfully',
    data: { profile: updatedProfile }
  });
});
