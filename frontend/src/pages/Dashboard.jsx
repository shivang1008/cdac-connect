import React, { useState, useEffect } from 'react';
import { studentService } from '../services/studentService';
import { authService } from '../services/authService';
import { BookOpen, ClipboardCheck, Award, Calendar } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = authService.getCurrentUser();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const data = await studentService.getDashboard();
      setDashboard(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  const calculateAvgAttendance = () => {
    if (!dashboard?.attendance?.length) return 0;
    const total = dashboard.attendance.reduce((sum, item) => sum + parseFloat(item.percentage), 0);
    return (total / dashboard.attendance.length).toFixed(2);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user?.firstName}! 👋</h1>
          <p>Here's your academic overview</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon"><BookOpen size={28} /></div>
          <div>
            <p>Total Courses</p>
            <h3>{dashboard?.courses?.length || 0}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><ClipboardCheck size={28} /></div>
          <div>
            <p>Avg Attendance</p>
            <h3>{calculateAvgAttendance()}%</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><Award size={28} /></div>
          <div>
            <p>Semester</p>
            <h3>{user?.semester || 'N/A'}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><Calendar size={28} /></div>
          <div>
            <p>Announcements</p>
            <h3>{dashboard?.announcements?.length || 0}</h3>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h2>Attendance Overview</h2>
          {dashboard?.attendance?.map((item, idx) => (
            <div key={idx} className="attendance-item">
              <span>{item.subjectName}</span>
              <span className="attendance-percentage">{item.percentage}%</span>
            </div>
          ))}
        </div>

        <div className="card">
          <h2>My Courses</h2>
          {dashboard?.courses?.map((course, idx) => (
            <div key={idx} className="course-item">
              <div>
                <h4>{course.subjectName}</h4>
                <p>{course.facultyName}</p>
              </div>
              <span>{course.credits} Credits</span>
            </div>
          ))}
        </div>

        <div className="card">
          <h2>Announcements</h2>
          {dashboard?.announcements?.map((ann, idx) => (
            <div key={idx} className="announcement-item">
              <h4>{ann.title}</h4>
              <p>{ann.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;