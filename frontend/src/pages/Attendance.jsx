import React, { useState, useEffect } from 'react';
import { studentService } from '../services/studentService';
import { ClipboardCheck, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Calendar, BarChart3 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import './Attendance.css';

const Attendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'chart'

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const data = await studentService.getAttendance();
      setAttendance(data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading attendance...</p>
      </div>
    );
  }

  const calculateOverallAttendance = () => {
    if (attendance.length === 0) return 0;
    const total = attendance.reduce((sum, item) => sum + parseFloat(item.percentage), 0);
    return (total / attendance.length).toFixed(2);
  };

  const getAttendanceStatus = (percentage) => {
    if (percentage >= 75) return 'excellent';
    if (percentage >= 60) return 'warning';
    return 'danger';
  };

  const getStatusIcon = (percentage) => {
    if (percentage >= 75) return <CheckCircle size={20} />;
    if (percentage >= 60) return <TrendingDown size={20} />;
    return <AlertTriangle size={20} />;
  };

  const getStatusText = (percentage) => {
    if (percentage >= 75) return 'Good Standing';
    if (percentage >= 60) return 'Below Target';
    return 'Critical';
  };

  const overallPercentage = calculateOverallAttendance();
  const totalClasses = attendance.reduce((sum, item) => sum + item.totalClasses, 0);
  const attendedClasses = attendance.reduce((sum, item) => sum + item.attendedClasses, 0);

  const COLORS = ['#667eea', '#764ba2', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

  const pieChartData = attendance.map(item => ({
    name: item.subjectName,
    value: parseFloat(item.percentage)
  }));

  const barChartData = attendance.map(item => ({
    subject: item.subjectCode,
    attended: item.attendedClasses,
    total: item.totalClasses,
    percentage: parseFloat(item.percentage)
  }));

  return (
    <div className="attendance-container">
      <div className="attendance-header">
        <div>
          <h1>📊 Attendance Overview</h1>
          <p>Track your class attendance and maintain good standing</p>
        </div>
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <ClipboardCheck size={18} />
            Grid View
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'chart' ? 'active' : ''}`}
            onClick={() => setViewMode('chart')}
          >
            <BarChart3 size={18} />
            Chart View
          </button>
        </div>
      </div>

      {/* Overall Statistics */}
      <div className="stats-grid">
        <div className={`stat-card overall ${getAttendanceStatus(overallPercentage)}`}>
          <div className="stat-icon">
            <ClipboardCheck size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Overall Attendance</p>
            <h2 className="stat-value">{overallPercentage}%</h2>
            <div className="stat-status">
              {getStatusIcon(overallPercentage)}
              <span>{getStatusText(overallPercentage)}</span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon secondary">
            <Calendar size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Total Classes</p>
            <h2 className="stat-value">{totalClasses}</h2>
            <p className="stat-detail">Across all subjects</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon success">
            <CheckCircle size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Classes Attended</p>
            <h2 className="stat-value">{attendedClasses}</h2>
            <p className="stat-detail">Out of {totalClasses} total</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon warning">
            <TrendingUp size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Target Required</p>
            <h2 className="stat-value">75%</h2>
            <p className="stat-detail">Minimum attendance</p>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        /* Grid View */
        <div className="attendance-grid">
          {attendance.map((item, index) => {
            const status = getAttendanceStatus(item.percentage);
            const classesNeeded = Math.max(0, Math.ceil((0.75 * item.totalClasses - item.attendedClasses) / 0.25));
            
            return (
              <div key={index} className={`attendance-card ${status}`}>
                <div className="card-header">
                  <div className="subject-info">
                    <span className="subject-code">{item.subjectCode}</span>
                    <h3 className="subject-name">{item.subjectName}</h3>
                  </div>
                  <div className={`percentage-badge ${status}`}>
                    {item.percentage}%
                  </div>
                </div>

                <div className="progress-section">
                  <div className="progress-bar-container">
                    <div 
                      className={`progress-bar ${status}`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <div className="progress-labels">
                    <span>0%</span>
                    <span>75%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="class-stats">
                  <div className="stat-item">
                    <span className="label">Attended:</span>
                    <span className="value">{item.attendedClasses}</span>
                  </div>
                  <div className="stat-item">
                    <span className="label">Total:</span>
                    <span className="value">{item.totalClasses}</span>
                  </div>
                  <div className="stat-item">
                    <span className="label">Missed:</span>
                    <span className="value danger">{item.totalClasses - item.attendedClasses}</span>
                  </div>
                </div>

                {item.percentage < 75 && (
                  <div className="alert-message">
                    <AlertTriangle size={16} />
                    <span>Attend next {classesNeeded} classes to reach 75%</span>
                  </div>
                )}

                {item.percentage >= 75 && item.percentage < 85 && (
                  <div className="info-message">
                    <TrendingUp size={16} />
                    <span>Maintain attendance to stay above 75%</span>
                  </div>
                )}

                {item.percentage >= 85 && (
                  <div className="success-message">
                    <CheckCircle size={16} />
                    <span>Excellent attendance! Keep it up!</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Chart View */
        <div className="charts-section">
          <div className="chart-card">
            <h3>Attendance Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h3>Subject-wise Comparison</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="attended" fill="#667eea" name="Attended" />
                <Bar dataKey="total" fill="#cbd5e1" name="Total" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="legend-section">
        <h4>Attendance Status Guide</h4>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color excellent"></div>
            <span><strong>85%+:</strong> Excellent - Keep up the great work!</span>
          </div>
          <div className="legend-item">
            <div className="legend-color warning"></div>
            <span><strong>60-75%:</strong> Warning - Attendance below target</span>
          </div>
          <div className="legend-item">
            <div className="legend-color danger"></div>
            <span><strong>&lt;60%:</strong> Critical - Immediate action required</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;