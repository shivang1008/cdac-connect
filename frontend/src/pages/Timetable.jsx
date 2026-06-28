import React, { useState, useEffect } from 'react';
import { studentService } from '../services/studentService';
import { Calendar, Clock, MapPin, User, BookOpen, Download, Filter } from 'lucide-react';
import './Timetable.css';

const Timetable = () => {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('week'); // 'week' or 'list'
  const [selectedDay, setSelectedDay] = useState('all');

  useEffect(() => {
    fetchTimetable();
  }, []);

  const fetchTimetable = async () => {
    try {
      const data = await studentService.getTimetable();
      setTimetable(data);
    } catch (error) {
      console.error('Error fetching timetable:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading timetable...</p>
      </div>
    );
  }

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const timeSlots = [...new Set(timetable.map(t => t.timeSlot))].sort();

  const getTimetableForDay = (day) => {
    return timetable.filter(t => t.dayOfWeek === day);
  };

  const getTimetableForSlot = (day, slot) => {
    return timetable.find(t => t.dayOfWeek === day && t.timeSlot === slot);
  };

  const getDayColor = (index) => {
    const colors = [
      { bg: '#dbeafe', text: '#1e40af', border: '#3b82f6' },
      { bg: '#d1fae5', text: '#065f46', border: '#10b981' },
      { bg: '#fef3c7', text: '#92400e', border: '#f59e0b' },
      { bg: '#fce7f3', text: '#9f1239', border: '#ec4899' },
      { bg: '#e0e7ff', text: '#3730a3', border: '#6366f1' },
      { bg: '#fce7f3', text: '#831843', border: '#db2777' },
    ];
    return colors[index % colors.length];
  };

  const getTodayDay = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[new Date().getDay()];
  };

  const todayClasses = getTimetableForDay(getTodayDay());
  const totalClassesPerWeek = timetable.length;
  const uniqueSubjects = [...new Set(timetable.map(t => t.subjectName))].length;

  const filteredTimetable = selectedDay === 'all' 
    ? timetable 
    : timetable.filter(t => t.dayOfWeek === selectedDay);

  return (
    <div className="timetable-container">
      <div className="timetable-header">
        <div>
          <h1>📅 Class Schedule</h1>
          <p>View your weekly timetable and class timings</p>
        </div>
        <button className="download-btn">
          <Download size={18} />
          Download Schedule
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card today">
          <div className="stat-icon">
            <Calendar size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Today's Classes</p>
            <h2 className="stat-value">{todayClasses.length}</h2>
            <p className="stat-detail">{getTodayDay()}</p>
          </div>
        </div>

        <div className="stat-card weekly">
          <div className="stat-icon">
            <Clock size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Weekly Classes</p>
            <h2 className="stat-value">{totalClassesPerWeek}</h2>
            <p className="stat-detail">Total per week</p>
          </div>
        </div>

        <div className="stat-card subjects">
          <div className="stat-icon">
            <BookOpen size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Total Subjects</p>
            <h2 className="stat-value">{uniqueSubjects}</h2>
            <p className="stat-detail">Unique courses</p>
          </div>
        </div>
      </div>

      {/* View Toggle and Filter */}
      <div className="controls-section">
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'week' ? 'active' : ''}`}
            onClick={() => setViewMode('week')}
          >
            <Calendar size={18} />
            Week View
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <BookOpen size={18} />
            List View
          </button>
        </div>

        {viewMode === 'list' && (
          <div className="filter-section">
            <Filter size={18} />
            <select value={selectedDay} onChange={(e) => setSelectedDay(e.target.value)}>
              <option value="all">All Days</option>
              {daysOfWeek.map(day => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {viewMode === 'week' ? (
        /* Week View */
        <div className="timetable-grid-container">
          <div className="timetable-grid">
            {/* Header Row */}
            <div className="grid-header time-header">Time</div>
            {daysOfWeek.map((day, index) => {
              const colors = getDayColor(index);
              const isToday = day === getTodayDay();
              return (
                <div 
                  key={day} 
                  className={`grid-header day-header ${isToday ? 'today' : ''}`}
                  style={{ 
                    background: colors.bg,
                    color: colors.text,
                    borderBottom: `3px solid ${colors.border}`
                  }}
                >
                  {day}
                  {isToday && <span className="today-badge">Today</span>}
                </div>
              );
            })}

            {/* Time Slots */}
            {timeSlots.map(slot => (
              <React.Fragment key={slot}>
                <div className="time-slot">{slot}</div>
                {daysOfWeek.map((day, index) => {
                  const classData = getTimetableForSlot(day, slot);
                  const colors = getDayColor(index);
                  
                  return (
                    <div 
                      key={`${day}-${slot}`} 
                      className={`class-cell ${classData ? 'has-class' : 'empty'}`}
                    >
                      {classData ? (
                        <div 
                          className="class-info"
                          style={{ 
                            background: colors.bg,
                            borderLeft: `4px solid ${colors.border}`
                          }}
                        >
                          <div className="class-code">{classData.subjectCode}</div>
                          <div className="class-name">{classData.subjectName}</div>
                          <div className="class-details">
                            <span>
                              <User size={12} />
                              {classData.facultyName}
                            </span>
                            <span>
                              <MapPin size={12} />
                              {classData.roomNumber}
                            </span>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      ) : (
        /* List View */
        <div className="list-view">
          {daysOfWeek.map((day, dayIndex) => {
            const dayClasses = getTimetableForDay(day);
            if (selectedDay !== 'all' && day !== selectedDay) return null;
            if (dayClasses.length === 0) return null;

            const colors = getDayColor(dayIndex);
            const isToday = day === getTodayDay();

            return (
              <div key={day} className="day-section">
                <div 
                  className={`day-header-list ${isToday ? 'today' : ''}`}
                  style={{ 
                    background: colors.bg,
                    borderLeft: `4px solid ${colors.border}`
                  }}
                >
                  <h3 style={{ color: colors.text }}>
                    {day}
                    {isToday && <span className="today-indicator">• Today</span>}
                  </h3>
                  <span className="class-count">{dayClasses.length} classes</span>
                </div>

                <div className="classes-list">
                  {dayClasses.map((classData, index) => (
                    <div 
                      key={index} 
                      className="class-card"
                      style={{ borderLeft: `4px solid ${colors.border}` }}
                    >
                      <div className="class-card-header">
                        <div className="subject-section">
                          <span className="subject-code">{classData.subjectCode}</span>
                          <h4>{classData.subjectName}</h4>
                        </div>
                        <div className="time-badge">
                          <Clock size={16} />
                          {classData.timeSlot}
                        </div>
                      </div>

                      <div className="class-card-details">
                        <div className="detail-item">
                          <User size={16} />
                          <span>{classData.facultyName}</span>
                        </div>
                        <div className="detail-item">
                          <MapPin size={16} />
                          <span>{classData.roomNumber}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Today's Schedule Highlight */}
      {todayClasses.length > 0 && (
        <div className="today-schedule">
          <h3>🕐 Today's Schedule - {getTodayDay()}</h3>
          <div className="today-classes">
            {todayClasses.map((classData, index) => (
              <div key={index} className="today-class-item">
                <div className="today-time">
                  <Clock size={20} />
                  {classData.timeSlot}
                </div>
                <div className="today-details">
                  <h4>{classData.subjectName}</h4>
                  <p>{classData.facultyName} • {classData.roomNumber}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Timetable;