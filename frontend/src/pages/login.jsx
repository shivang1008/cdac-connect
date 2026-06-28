import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { GraduationCap, Lock, User, Eye, EyeOff, BookOpen, ClipboardCheck, Award, Calendar, CreditCard, Bell } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    enrollmentNumber: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.login(formData);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response));
      navigate('/dashboard');
    } catch (err) {
      console.error("Login failed:", err);
      // Show the actual error message if available, otherwise fallback
      const errorMsg = err.response?.data?.message || err.message || 'Invalid enrollment number or password';
      setError(`Login Failed: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: BookOpen, text: "Course Management", color: "#3b82f6" },
    { icon: ClipboardCheck, text: "Attendance Tracking", color: "#10b981" },
    { icon: Award, text: "Academic Results", color: "#f59e0b" },
    { icon: Calendar, text: "Class Timetable", color: "#8b5cf6" },
    { icon: CreditCard, text: "Fee Details", color: "#ec4899" },
    { icon: Bell, text: "Announcements", color: "#ef4444" },
  ];

  return (
    <div className="login-container">
      <div className="login-bg">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      <div className="login-card">
        <div className="login-header">
          <div className="logo-container">
            <GraduationCap size={48} />
          </div>
          <h1>CDAC-Connect</h1>
          <p>Student Portal</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label><User size={18} /> Enrollment Number</label>
            <input
              type="text"
              name="enrollmentNumber"
              value={formData.enrollmentNumber}
              onChange={handleChange}
              placeholder="Enter enrollment number"
              required
            />
          </div>

          <div className="form-group">
            <label><Lock size={18} /> Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="password-toggle"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>


      </div>

      <div className="info-card">
        <div className="info-header">
          <h2>Welcome Back! 👋</h2>
          <p>Your complete academic companion</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-item">
              <div className="feature-icon" style={{ backgroundColor: `${feature.color}15`, color: feature.color }}>
                <feature.icon size={20} />
              </div>
              <span>{feature.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Login;