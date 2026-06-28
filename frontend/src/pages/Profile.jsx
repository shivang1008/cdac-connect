import React, { useState, useEffect } from 'react';
import { studentService } from '../services/studentService';
import { User, Mail, Phone, MapPin, Calendar, BookOpen, GraduationCap, Edit2, Save, X, Camera, Award, Droplet } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await studentService.getProfile();
      setProfile(data);
      setFormData(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditing(true);
    setFormData(profile);
  };

  const handleCancel = () => {
    setEditing(false);
    setFormData(profile);
  };

  const handleSave = async () => {
    try {
      const updatedProfile = await studentService.updateProfile(formData);
      setProfile(updatedProfile);
      setEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div>
          <h1>👤 My Profile</h1>
          <p>View and manage your personal information</p>
        </div>
        {!editing ? (
          <button className="edit-btn" onClick={handleEdit}>
            <Edit2 size={18} />
            Edit Profile
          </button>
        ) : (
          <div className="action-buttons">
            <button className="save-btn" onClick={handleSave}>
              <Save size={18} />
              Save Changes
            </button>
            <button className="cancel-btn" onClick={handleCancel}>
              <X size={18} />
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="profile-content">
        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-banner">
            <div className="banner-gradient"></div>
          </div>
          
          <div className="profile-avatar-section">
            <div className="avatar-container">
              <div className="avatar-circle">
                <User size={64} />
              </div>
              {editing && (
                <button className="change-photo-btn">
                  <Camera size={16} />
                </button>
              )}
            </div>
            <div className="profile-name-section">
              <h2>{profile.firstName} {profile.lastName}</h2>
              <p className="enrollment-number">{profile.enrollmentNumber}</p>
              <div className="profile-badges">
                <span className="badge active">Active Student</span>
                <span className="badge semester">Semester {profile.semester}</span>
              </div>
            </div>
          </div>

          <div className="quick-stats">
            <div className="quick-stat-item">
              <GraduationCap size={24} />
              <div>
                <span className="stat-label">Course</span>
                <span className="stat-value">{profile.course}</span>
              </div>
            </div>
            <div className="quick-stat-item">
              <BookOpen size={24} />
              <div>
                <span className="stat-label">Branch</span>
                <span className="stat-value">{profile.branch}</span>
              </div>
            </div>
            <div className="quick-stat-item">
              <Calendar size={24} />
              <div>
                <span className="stat-label">Batch</span>
                <span className="stat-value">{profile.batchYear}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="info-section">
          <h3>📋 Personal Information</h3>
          <div className="info-grid">
            <div className="info-field">
              <label>
                <User size={18} />
                First Name
              </label>
              {editing ? (
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName || ''}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile.firstName}</p>
              )}
            </div>

            <div className="info-field">
              <label>
                <User size={18} />
                Last Name
              </label>
              {editing ? (
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName || ''}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile.lastName}</p>
              )}
            </div>

            <div className="info-field">
              <label>
                <Mail size={18} />
                Email Address
              </label>
              {editing ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email || ''}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile.email}</p>
              )}
            </div>

            <div className="info-field">
              <label>
                <Phone size={18} />
                Mobile Number
              </label>
              {editing ? (
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile || ''}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile.mobile || 'Not provided'}</p>
              )}
            </div>

            <div className="info-field">
              <label>
                <Calendar size={18} />
                Date of Birth
              </label>
              {editing ? (
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth || ''}
                  onChange={handleChange}
                />
              ) : (
                <p>{formatDate(profile.dateOfBirth)}</p>
              )}
            </div>

            <div className="info-field">
              <label>
                <Droplet size={18} />
                Blood Group
              </label>
              {editing ? (
                <input
                  type="text"
                  name="bloodGroup"
                  value={formData.bloodGroup || ''}
                  onChange={handleChange}
                  placeholder="e.g., O+, A+, B+"
                />
              ) : (
                <p>{profile.bloodGroup || 'Not provided'}</p>
              )}
            </div>

            <div className="info-field full-width">
              <label>
                <MapPin size={18} />
                Address
              </label>
              {editing ? (
                <textarea
                  name="address"
                  value={formData.address || ''}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Enter your complete address"
                />
              ) : (
                <p>{profile.address || 'Not provided'}</p>
              )}
            </div>
          </div>
        </div>

        {/* Academic Information */}
        <div className="info-section">
          <h3>🎓 Academic Information</h3>
          <div className="info-grid">
            <div className="info-field">
              <label>
                <Award size={18} />
                Enrollment Number
              </label>
              <p className="readonly">{profile.enrollmentNumber}</p>
            </div>

            <div className="info-field">
              <label>
                <GraduationCap size={18} />
                Course
              </label>
              <p className="readonly">{profile.course}</p>
            </div>

            <div className="info-field">
              <label>
                <BookOpen size={18} />
                Branch/Specialization
              </label>
              <p className="readonly">{profile.branch}</p>
            </div>

            <div className="info-field">
              <label>
                <Calendar size={18} />
                Current Semester
              </label>
              <p className="readonly">Semester {profile.semester}</p>
            </div>

            <div className="info-field">
              <label>
                <Calendar size={18} />
                Batch Year
              </label>
              <p className="readonly">{profile.batchYear}</p>
            </div>

            <div className="info-field">
              <label>
                <Calendar size={18} />
                Enrollment Date
              </label>
              <p className="readonly">{formatDate(profile.createdAt)}</p>
            </div>
          </div>
        </div>

        {/* Account Information */}
        <div className="info-section">
          <h3>🔒 Account Information</h3>
          <div className="account-info">
            <div className="account-item">
              <div className="account-icon">
                <User size={24} />
              </div>
              <div className="account-details">
                <h4>Account Status</h4>
                <p className={profile.isActive ? 'status-active' : 'status-inactive'}>
                  {profile.isActive ? '✓ Active' : '✗ Inactive'}
                </p>
              </div>
            </div>

            <div className="account-item">
              <div className="account-icon">
                <Award size={24} />
              </div>
              <div className="account-details">
                <h4>Role</h4>
                <p>{profile.role}</p>
              </div>
            </div>

            <div className="account-item">
              <div className="account-icon">
                <Calendar size={24} />
              </div>
              <div className="account-details">
                <h4>Last Updated</h4>
                <p>{formatDate(profile.updatedAt)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;