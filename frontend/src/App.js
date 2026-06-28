import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { authService } from './services/authService';
import Login from './pages/login';
import Dashboard from './pages/Dashboard';
import Announcements from './pages/Announcements';
import Attendance from './pages/Attendance';
import Courses from './pages/Courses';
import FeeDetails from './pages/FeeDetails';
import Marks from './pages/Marks';
import Timetable from './pages/Timetable';
import Profile from './pages/Profile';
import Sidebar from './components/Sidebar';
import './assets/styles/App.css';

const ProtectedRoute = ({ children }) => {
  return authService.isAuthenticated() ? children : <Navigate to="/" />;
};

const MainLayout = ({ children }) => {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{ marginLeft: '280px', width: 'calc(100% - 280px)', padding: '40px', minHeight: '100vh', background: '#f1f5f9' }}>
        {children}
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><MainLayout><Dashboard /></MainLayout></ProtectedRoute>} />
        <Route path="/courses" element={<ProtectedRoute><MainLayout><Courses /></MainLayout></ProtectedRoute>} />
        <Route path="/attendance" element={<ProtectedRoute><MainLayout><Attendance /></MainLayout></ProtectedRoute>} />
        <Route path="/marks" element={<ProtectedRoute><MainLayout><Marks /></MainLayout></ProtectedRoute>} />
        <Route path="/timetable" element={<ProtectedRoute><MainLayout><Timetable /></MainLayout></ProtectedRoute>} />
        <Route path="/fee-details" element={<ProtectedRoute><MainLayout><FeeDetails /></MainLayout></ProtectedRoute>} />
        <Route path="/announcements" element={<ProtectedRoute><MainLayout><Announcements /></MainLayout></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><MainLayout><Profile /></MainLayout></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;