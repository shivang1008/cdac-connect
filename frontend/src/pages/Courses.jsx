import React, { useState, useEffect } from 'react';
import { studentService } from '../services/studentService';
import { BookOpen, User, Award, Clock, BookMarked, GraduationCap, Star, Calendar } from 'lucide-react';
import './Courses.css';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const [showFaculty, setShowFaculty] = useState(false);

  const facultyList = [
    { id: 1, name: "Mrs. Anu Mehra", email: "anumehra@gmail.com" },
    { id: 2, name: "Mrs- Yogita", email: "yogita12@gmail.com" },
    { id: 3, name: "Mrs. Himani Dhooper", email: "himani@gmail.com" },
    { id: 4, name: "Mrs. Diksha", email: "diksha@gmail.com" }
  ];

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const data = await studentService.getCourses();
      setCourses(data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading courses...</p>
      </div>
    );
  }

  const totalCredits = courses.reduce((sum, course) => sum + (course.credits || 0), 0);

  const sortedCourses = [...courses].sort((a, b) => {
    if (sortBy === 'name') {
      return a.subjectName.localeCompare(b.subjectName);
    } else if (sortBy === 'code') {
      return a.subjectCode.localeCompare(b.subjectCode);
    } else if (sortBy === 'credits') {
      return (b.credits || 0) - (a.credits || 0);
    }
    return 0;
  });

  const getCourseColor = (index) => {
    const colors = [
      { primary: '#667eea', secondary: '#764ba2' },
      { primary: '#f59e0b', secondary: '#d97706' },
      { primary: '#10b981', secondary: '#059669' },
      { primary: '#ec4899', secondary: '#db2777' },
      { primary: '#8b5cf6', secondary: '#7c3aed' },
      { primary: '#06b6d4', secondary: '#0891b2' },
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="courses-container">
      <div className="courses-header">
        <div>
          <h1>📚 My Courses</h1>
          <p>View all your enrolled courses and academic information</p>
        </div>
        <div className="header-actions">
          <div className="sort-dropdown">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Course Name</option>
              <option value="code">Course Code</option>
              <option value="credits">Credits</option>
            </select>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <BookOpen size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Total Courses</p>
            <h2 className="stat-value">{courses.length}</h2>
            <p className="stat-detail">Enrolled this semester</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon credits">
            <Award size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Total Credits</p>
            <h2 className="stat-value">{totalCredits}</h2>
            <p className="stat-detail">Credit hours registered</p>
          </div>
        </div>

        <div
          className="stat-card faculty-dropdown-container"
          onClick={() => setShowFaculty(!showFaculty)}
        >
          <div className="stat-icon faculty">
            <User size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Faculty Members</p>
            <h2 className="stat-value">{new Set(courses.map(c => c.facultyName)).size}</h2>
            <p className="stat-detail">Tap to view details ▾</p>
          </div>

          {showFaculty && (
            <div className="faculty-dropdown" onClick={(e) => e.stopPropagation()}>
              {facultyList.map((faculty, index) => (
                <div key={faculty.id} className="faculty-item">
                  <div className="faculty-name">
                    <span className="faculty-number">{index + 1}</span>
                    {faculty.name}
                  </div>
                  <div className="faculty-email">{faculty.email}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="stat-card">
          <div className="stat-icon semester">
            <Calendar size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Current Semester</p>
            <h2 className="stat-value">{courses[0]?.semester || 'N/A'}</h2>
            <p className="stat-detail">Academic term</p>
          </div>
        </div>
      </div>

      {/* Course Cards */}
      {sortedCourses.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={64} />
          <h3>No Courses Found</h3>
          <p>You are not enrolled in any courses yet</p>
        </div>
      ) : (
        <div className="courses-grid">
          {sortedCourses.map((course, index) => {
            const colors = getCourseColor(index);
            return (
              <div
                key={course.id || index}
                className="course-card"
                style={{ '--primary-color': colors.primary, '--secondary-color': colors.secondary }}
              >
                <div className="course-header">
                  <div
                    className="course-icon"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`
                    }}
                  >
                    <BookMarked size={28} />
                  </div>
                  <div className="course-code-badge">
                    {course.subjectCode}
                  </div>
                </div>

                <div className="course-content">
                  <h3 className="course-title">{course.subjectName}</h3>

                  <div className="course-info-grid">
                    <div className="info-item">
                      <User size={16} />
                      <div>
                        <span className="info-label">Instructor</span>
                        <span className="info-value">{course.facultyName || 'TBA'}</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <Award size={16} />
                      <div>
                        <span className="info-label">Credits</span>
                        <span className="info-value">{course.credits || 0} Credits</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <Clock size={16} />
                      <div>
                        <span className="info-label">Semester</span>
                        <span className="info-value">Semester {course.semester}</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <GraduationCap size={16} />
                      <div>
                        <span className="info-label">Level</span>
                        <span className="info-value">
                          {course.credits >= 4 ? 'Core' : 'Elective'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="course-footer">
                    <button className="action-btn primary">
                      <BookOpen size={16} />
                      View Details
                    </button>
                    <button className="action-btn secondary">
                      <Star size={16} />
                      Materials
                    </button>
                  </div>
                </div>

                <div
                  className="course-accent"
                  style={{
                    background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`
                  }}
                ></div>
              </div>
            );
          })}
        </div>
      )}

      {/* Course Summary */}
      <div className="course-summary">
        <h3>📊 Course Summary</h3>
        <div className="summary-grid">
          <div className="summary-item">
            <div className="summary-label">Total Enrolled</div>
            <div className="summary-value">{courses.length} courses</div>
          </div>
          <div className="summary-item">
            <div className="summary-label">Credit Load</div>
            <div className="summary-value">{totalCredits} credits</div>
          </div>
          <div className="summary-item">
            <div className="summary-label">Core Courses</div>
            <div className="summary-value">
              {courses.filter(c => (c.credits || 0) >= 4).length} courses
            </div>
          </div>
          <div className="summary-item">
            <div className="summary-label">Elective Courses</div>
            <div className="summary-value">
              {courses.filter(c => (c.credits || 0) < 4).length} courses
            </div>
          </div>
        </div>
      </div>

      {/* Credit Distribution */}
      <div className="credit-distribution">
        <h3>💳 Credit Distribution</h3>
        <div className="credit-bars">
          {sortedCourses.map((course, index) => {
            const percentage = ((course.credits || 0) / totalCredits) * 100;
            const colors = getCourseColor(index);
            return (
              <div key={index} className="credit-bar-item">
                <div className="credit-bar-label">
                  <span className="credit-course-name">{course.subjectCode}</span>
                  <span className="credit-value">{course.credits || 0} credits</span>
                </div>
                <div className="credit-bar-container">
                  <div
                    className="credit-bar-fill"
                    style={{
                      width: `${percentage}%`,
                      background: `linear-gradient(90deg, ${colors.primary} 0%, ${colors.secondary} 100%)`
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Courses;