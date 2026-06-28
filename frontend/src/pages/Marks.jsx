import React, { useState, useEffect } from 'react';
import { studentService } from '../services/studentService';
import { Award, TrendingUp, Target, Medal, BarChart3, Star, Download, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import './Marks.css';

const Marks = () => {
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('cards');

  useEffect(() => {
    fetchMarks();
  }, []);

  const fetchMarks = async () => {
    try {
      const data = await studentService.getMarks();
      setMarks(data);
    } catch (error) {
      console.error('Error fetching marks:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading marks...</p>
      </div>
    );
  }

  const calculatePercentage = (obtained, total) => {
    return total > 0 ? ((obtained / total) * 100).toFixed(2) : 0;
  };

  const getGradeColor = (grade) => {
    const gradeColors = {
      'A+': '#10b981',
      'A': '#059669',
      'B+': '#3b82f6',
      'B': '#2563eb',
      'C+': '#f59e0b',
      'C': '#d97706',
      'D': '#ef4444',
      'F': '#dc2626'
    };
    return gradeColors[grade] || '#64748b';
  };

  const getGradeIcon = (grade) => {
    if (grade === 'A+' || grade === 'A') return <Medal size={20} />;
    if (grade === 'B+' || grade === 'B') return <Award size={20} />;
    if (grade === 'C+' || grade === 'C') return <Star size={20} />;
    return <Target size={20} />;
  };

  const calculateOverallStats = () => {
    const totalObtained = marks.reduce((sum, item) => sum + parseFloat(item.marksObtained || 0), 0);
    const totalMarks = marks.reduce((sum, item) => sum + parseFloat(item.totalMarks || 0), 0);
    const percentage = totalMarks > 0 ? ((totalObtained / totalMarks) * 100).toFixed(2) : 0;
    
    const gradeDistribution = marks.reduce((acc, item) => {
      const grade = item.grade || 'N/A';
      acc[grade] = (acc[grade] || 0) + 1;
      return acc;
    }, {});

    return {
      totalObtained,
      totalMarks,
      percentage,
      averagePercentage: marks.length > 0 ? (marks.reduce((sum, item) => 
        sum + parseFloat(calculatePercentage(item.marksObtained, item.totalMarks)), 0
      ) / marks.length).toFixed(2) : 0,
      gradeDistribution,
      totalExams: marks.length
    };
  };

  const stats = calculateOverallStats();

  const examTypes = [...new Set(marks.map(m => m.examType))];
  const filteredMarks = filter === 'all' ? marks : marks.filter(m => m.examType === filter);

  const barChartData = marks.map(item => ({
    subject: item.subjectCode,
    obtained: parseFloat(item.marksObtained),
    total: parseFloat(item.totalMarks),
    percentage: parseFloat(calculatePercentage(item.marksObtained, item.totalMarks))
  }));

  const radarChartData = marks.map(item => ({
    subject: item.subjectCode,
    score: parseFloat(calculatePercentage(item.marksObtained, item.totalMarks))
  }));

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="marks-container">
      <div className="marks-header">
        <div>
          <h1>🎯 Academic Performance</h1>
          <p>View your exam results and grades</p>
        </div>
        <div className="header-actions">
          <button className="download-btn">
            <Download size={18} />
            Download Report
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card overall">
          <div className="stat-icon">
            <Award size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Overall Percentage</p>
            <h2 className="stat-value">{stats.percentage}%</h2>
            <p className="stat-detail">{stats.totalObtained} / {stats.totalMarks} marks</p>
          </div>
          <div className="stat-decoration"></div>
        </div>

        <div className="stat-card average">
          <div className="stat-icon">
            <BarChart3 size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Average Score</p>
            <h2 className="stat-value">{stats.averagePercentage}%</h2>
            <p className="stat-detail">Across all subjects</p>
          </div>
          <div className="stat-decoration"></div>
        </div>

        <div className="stat-card exams">
          <div className="stat-icon">
            <Target size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Total Exams</p>
            <h2 className="stat-value">{stats.totalExams}</h2>
            <p className="stat-detail">Evaluations completed</p>
          </div>
          <div className="stat-decoration"></div>
        </div>

        <div className="stat-card highest">
          <div className="stat-icon">
            <TrendingUp size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Best Performance</p>
            <h2 className="stat-value">
              {Math.max(...marks.map(m => parseFloat(calculatePercentage(m.marksObtained, m.totalMarks)))).toFixed(1)}%
            </h2>
            <p className="stat-detail">Highest score achieved</p>
          </div>
          <div className="stat-decoration"></div>
        </div>
      </div>

      {/* View Toggle and Filter */}
      <div className="controls-section">
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
          >
            <Award size={18} />
            Cards
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'charts' ? 'active' : ''}`}
            onClick={() => setViewMode('charts')}
          >
            <BarChart3 size={18} />
            Charts
          </button>
        </div>

        <div className="filter-section">
          <Filter size={18} />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Exam Types</option>
            {examTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      {viewMode === 'cards' ? (
        /* Cards View */
        <div className="marks-grid">
          {filteredMarks.map((mark, index) => {
            const percentage = calculatePercentage(mark.marksObtained, mark.totalMarks);
            const gradeColor = getGradeColor(mark.grade);
            
            return (
              <div key={index} className="mark-card" style={{ '--grade-color': gradeColor }}>
                <div className="mark-card-header">
                  <div className="subject-info">
                    <span className="subject-code">{mark.subjectCode}</span>
                    <h3>{mark.subjectName}</h3>
                  </div>
                  <div className="grade-badge" style={{ background: gradeColor }}>
                    {getGradeIcon(mark.grade)}
                    <span>{mark.grade}</span>
                  </div>
                </div>

                <div className="marks-display">
                  <div className="marks-obtained">
                    <span className="marks-value">{mark.marksObtained}</span>
                    <span className="marks-total">/ {mark.totalMarks}</span>
                  </div>
                  <div className="percentage-display">
                    {percentage}%
                  </div>
                </div>

                <div className="progress-section">
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar"
                      style={{ 
                        width: `${percentage}%`,
                        background: `linear-gradient(90deg, ${gradeColor}dd 0%, ${gradeColor} 100%)`
                      }}
                    ></div>
                  </div>
                </div>

                <div className="mark-details">
                  <div className="detail-item">
                    <span className="detail-label">Exam Type:</span>
                    <span className="detail-value">{mark.examType}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Date:</span>
                    <span className="detail-value">{formatDate(mark.examDate)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Semester:</span>
                    <span className="detail-value">Semester {mark.semester}</span>
                  </div>
                </div>

                <div className="card-footer">
                  <div className="performance-indicator">
                    {percentage >= 90 && <span className="indicator excellent">🎉 Excellent!</span>}
                    {percentage >= 75 && percentage < 90 && <span className="indicator good">✨ Good Job!</span>}
                    {percentage >= 60 && percentage < 75 && <span className="indicator average">💪 Keep Going!</span>}
                    {percentage < 60 && <span className="indicator improve">📚 Needs Improvement</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Charts View */
        <div className="charts-section">
          <div className="chart-card">
            <h3>📊 Subject-wise Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="obtained" fill="#667eea" name="Marks Obtained" />
                <Bar dataKey="total" fill="#cbd5e1" name="Total Marks" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h3>🎯 Performance Radar</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarChartData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Score %" dataKey="score" stroke="#667eea" fill="#667eea" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Grade Distribution */}
      <div className="grade-distribution-section">
        <h3>🏆 Grade Distribution</h3>
        <div className="grade-bars">
          {Object.entries(stats.gradeDistribution).map(([grade, count]) => {
            const percentage = ((count / stats.totalExams) * 100).toFixed(1);
            const gradeColor = getGradeColor(grade);
            
            return (
              <div key={grade} className="grade-bar-item">
                <div className="grade-bar-header">
                  <div className="grade-info">
                    <span className="grade-label" style={{ color: gradeColor }}>
                      {getGradeIcon(grade)}
                      Grade {grade}
                    </span>
                    <span className="grade-count">{count} exam{count !== 1 ? 's' : ''}</span>
                  </div>
                  <span className="grade-percentage">{percentage}%</span>
                </div>
                <div className="grade-bar-container">
                  <div 
                    className="grade-bar-fill"
                    style={{ 
                      width: `${percentage}%`,
                      background: gradeColor
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Performance Tips */}
      <div className="tips-section">
        <h3>💡 Performance Tips</h3>
        <div className="tips-grid">
          <div className="tip-card">
            <div className="tip-icon">📚</div>
            <h4>Consistent Study</h4>
            <p>Maintain regular study schedule for better retention and understanding</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">🎯</div>
            <h4>Focus on Weak Areas</h4>
            <p>Identify subjects with lower scores and allocate extra time for improvement</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">👥</div>
            <h4>Group Study</h4>
            <p>Collaborate with peers to understand difficult concepts better</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">✅</div>
            <h4>Practice Tests</h4>
            <p>Take mock tests regularly to improve exam performance</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marks;