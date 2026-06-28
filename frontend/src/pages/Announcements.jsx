import React, { useState, useEffect } from 'react';
import { studentService } from '../services/studentService';
import { Bell, Calendar, AlertCircle, Info, Megaphone } from 'lucide-react';
import './Announcements.css';

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const data = await studentService.getAnnouncements();
      setAnnouncements(data);
    } catch (error) {
      console.error('Error fetching announcements:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading announcements...</p>
      </div>
    );
  }

  const getCategoryIcon = (category) => {
    switch (category?.toLowerCase()) {
      case 'academic':
        return <Info size={20} />;
      case 'holiday':
        return <Calendar size={20} />;
      case 'placement':
        return <Megaphone size={20} />;
      default:
        return <Bell size={20} />;
    }
  };

  const getCategoryClass = (category) => {
    switch (category?.toLowerCase()) {
      case 'academic':
        return 'category-academic';
      case 'holiday':
        return 'category-holiday';
      case 'placement':
        return 'category-placement';
      default:
        return 'category-general';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredAnnouncements = filter === 'all' 
    ? announcements 
    : filter === 'important'
    ? announcements.filter(ann => ann.isImportant)
    : announcements.filter(ann => ann.category?.toLowerCase() === filter);

  const categories = ['all', 'important', 'academic', 'holiday', 'placement'];

  return (
    <div className="announcements-container">
      <div className="announcements-header">
        <div>
          <h1>📢 Announcements</h1>
          <p>Stay updated with latest news and notifications</p>
        </div>
        <div className="header-stats">
          <div className="stat-badge">
            <span className="stat-number">{announcements.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-badge important">
            <span className="stat-number">
              {announcements.filter(a => a.isImportant).length}
            </span>
            <span className="stat-label">Important</span>
          </div>
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-buttons">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filteredAnnouncements.length === 0 ? (
        <div className="empty-state">
          <Bell size={64} />
          <h3>No Announcements</h3>
          <p>No announcements found for the selected filter</p>
        </div>
      ) : (
        <div className="announcements-grid">
          {filteredAnnouncements.map((announcement, index) => (
            <div 
              key={announcement.id || index} 
              className={`announcement-card ${announcement.isImportant ? 'important' : ''}`}
            >
              {announcement.isImportant && (
                <div className="important-badge">
                  <AlertCircle size={16} />
                  <span>Important</span>
                </div>
              )}

              <div className="announcement-header-card">
                <div className={`category-badge ${getCategoryClass(announcement.category)}`}>
                  {getCategoryIcon(announcement.category)}
                  <span>{announcement.category || 'General'}</span>
                </div>
                <div className="announcement-date">
                  <Calendar size={14} />
                  <span>{formatDate(announcement.postedDate)}</span>
                </div>
              </div>

              <div className="announcement-content">
                <h3>{announcement.title}</h3>
                <p>{announcement.description}</p>
              </div>

              <div className="announcement-footer">
                <div className="posted-by">
                  <span className="label">Posted by:</span>
                  <span className="value">{announcement.postedBy || 'Administration'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Announcements;