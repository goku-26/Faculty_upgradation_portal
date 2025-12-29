const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

// Mock analytics data - replace with actual database queries
const mockAnalytics = {
  courses: [
    { id: 1, title: 'Advanced Web Development', students: 45 },
    { id: 2, title: 'Machine Learning Basics', students: 32 },
    { id: 3, title: 'Data Structures & Algorithms', students: 28 }
  ],
  students: [
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice@university.edu',
      progress: 85,
      engagement: 92,
      performance: 88,
      riskLevel: 'low',
      lastActive: '2023-11-15',
      flags: [],
      courseId: 1
    },
    {
      id: 2,
      name: 'Bob Smith',
      email: 'bob@university.edu',
      progress: 45,
      engagement: 38,
      performance: 52,
      riskLevel: 'high',
      lastActive: '2023-11-10',
      flags: ['low_progress', 'low_engagement'],
      courseId: 1
    },
    {
      id: 3,
      name: 'Carol Davis',
      email: 'carol@university.edu',
      progress: 72,
      engagement: 68,
      performance: 75,
      riskLevel: 'medium',
      lastActive: '2023-11-14',
      flags: ['inconsistent_progress'],
      courseId: 2
    }
  ],
  overview: {
    totalStudents: 105,
    averageProgress: 67,
    averageEngagement: 66,
    averagePerformance: 72,
    lowPerformers: 12,
    highPerformers: 8,
    atRiskStudents: 15
  }
};

exports.getStudentAnalytics = catchAsync(async (req, res, next) => {
  const { progressThreshold = 50, engagementThreshold = 60, sortBy = 'progress' } = req.query;

  let filteredStudents = mockAnalytics.students.filter(student => {
    return student.progress < progressThreshold || student.engagement < engagementThreshold;
  });

  // Sort students
  filteredStudents.sort((a, b) => {
    const sortField = sortBy;
    return b[sortField] - a[sortField];
  });

  res.status(200).json({
    status: 'success',
    data: {
      courses: mockAnalytics.courses,
      students: filteredStudents,
      filters: {
        progressThreshold: parseInt(progressThreshold),
        engagementThreshold: parseInt(engagementThreshold),
        sortBy
      }
    }
  });
});

exports.getCourseAnalytics = catchAsync(async (req, res, next) => {
  const { courseId } = req.params;
  const { progressThreshold = 50, engagementThreshold = 60, sortBy = 'progress' } = req.query;

  const course = mockAnalytics.courses.find(c => c.id === parseInt(courseId));
  if (!course) {
    return next(new AppError('Course not found', 404));
  }

  const courseStudents = mockAnalytics.students.filter(student => 
    student.courseId === parseInt(courseId)
  );

  // Apply filters
  let filteredStudents = courseStudents.filter(student => {
    return student.progress < progressThreshold || student.engagement < engagementThreshold;
  });

  // Sort students
  filteredStudents.sort((a, b) => {
    const sortField = sortBy;
    return b[sortField] - a[sortField];
  });

  // Calculate course-specific analytics
  const courseAnalytics = {
    totalStudents: courseStudents.length,
    averageProgress: courseStudents.reduce((sum, s) => sum + s.progress, 0) / courseStudents.length,
    averageEngagement: courseStudents.reduce((sum, s) => sum + s.engagement, 0) / courseStudents.length,
    averagePerformance: courseStudents.reduce((sum, s) => sum + s.performance, 0) / courseStudents.length,
    lowPerformers: courseStudents.filter(s => s.progress < 50).length,
    highPerformers: courseStudents.filter(s => s.progress > 80).length,
    atRiskStudents: courseStudents.filter(s => s.riskLevel === 'high').length
  };

  res.status(200).json({
    status: 'success',
    data: {
      course,
      analytics: courseAnalytics,
      students: filteredStudents,
      filters: {
        progressThreshold: parseInt(progressThreshold),
        engagementThreshold: parseInt(engagementThreshold),
        sortBy
      }
    }
  });
});

exports.getAnalyticsOverview = catchAsync(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
    data: mockAnalytics.overview
  });
});
