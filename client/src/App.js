import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './styles/main.css';
import './styles/animations.css';

// Common Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Common Pages
import Login from './pages/common/Login';
import Register from './pages/common/Register';
import NotFound from './pages/common/NotFound';

// Teacher Pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import CourseBuilder from './pages/teacher/CourseBuilder';
import InnovationLog from './pages/teacher/InnovationLog';
import CreditOverview from './pages/teacher/CreditOverview';
import TrialErrorLog from './pages/teacher/TrialErrorLog';
import StudentAnalytics from './pages/teacher/StudentAnalytics';
import ResourceBooking from './pages/teacher/ResourceBooking';
import PerformanceReport from './pages/teacher/PerformanceReport';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import CoursesList from './pages/student/CoursesList';
import CourseViewer from './pages/student/CourseViewer';
import ProgressTracker from './pages/student/ProgressTracker';

// Student Components
import StudentProfile from './components/StudentProfile';
import Leaderboard from './components/Leaderboard';
import Notifications from './components/Notifications';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Teacher Routes */}
            <Route path="/teacher/dashboard" element={
              <ProtectedRoute role="teacher">
                <TeacherDashboard />
              </ProtectedRoute>
            } />
            <Route path="/teacher/courses" element={
              <ProtectedRoute role="teacher">
                <CourseBuilder />
              </ProtectedRoute>
            } />
            <Route path="/teacher/credits" element={
              <ProtectedRoute role="teacher">
                <CreditOverview />
              </ProtectedRoute>
            } />
            <Route path="/teacher/innovation" element={
              <ProtectedRoute role="teacher">
                <InnovationLog />
              </ProtectedRoute>
            } />
            <Route path="/teacher/trial-error" element={
              <ProtectedRoute role="teacher">
                <TrialErrorLog />
              </ProtectedRoute>
            } />
            <Route path="/teacher/analytics" element={
              <ProtectedRoute role="teacher">
                <StudentAnalytics />
              </ProtectedRoute>
            } />
            <Route path="/teacher/resources" element={
              <ProtectedRoute role="teacher">
                <ResourceBooking />
              </ProtectedRoute>
            } />
            <Route path="/teacher/performance" element={
              <ProtectedRoute role="teacher">
                <PerformanceReport />
              </ProtectedRoute>
            } />
            
            {/* Student Routes */}
            <Route path="/student/dashboard" element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            } />
            <Route path="/student/courses" element={
              <ProtectedRoute role="student">
                <CoursesList />
              </ProtectedRoute>
            } />
            <Route path="/student/courses/:id" element={
              <ProtectedRoute role="student">
                <CourseViewer />
              </ProtectedRoute>
            } />
            <Route path="/student/progress" element={
              <ProtectedRoute role="student">
                <ProgressTracker />
              </ProtectedRoute>
            } />
            <Route path="/student/profile" element={
              <ProtectedRoute role="student">
                <StudentProfile />
              </ProtectedRoute>
            } />
            <Route path="/student/leaderboard" element={
              <ProtectedRoute role="student">
                <Leaderboard />
              </ProtectedRoute>
            } />
            <Route path="/student/notifications" element={
              <ProtectedRoute role="student">
                <Notifications />
              </ProtectedRoute>
            } />
            
            {/* Default Route */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            
            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 5000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              style: {
                background: '#10B981',
                color: '#fff',
              },
            },
            error: {
              duration: 5000,
              style: {
                background: '#EF4444',
                color: '#fff',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;
