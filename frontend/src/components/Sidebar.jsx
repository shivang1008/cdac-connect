import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Calendar, ClipboardCheck, Award, CreditCard, User, Bell, LogOut, GraduationCap } from 'lucide-react';
import { authService } from '../services/authService';
import './Sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/courses', icon: BookOpen, label: 'My Courses' },
    { path: '/attendance', icon: ClipboardCheck, label: 'Attendance' },
    { path: '/marks', icon: Award, label: 'Marks' },
    { path: '/timetable', icon: Calendar, label: 'Timetable' },
    { path: '/fee-details', icon: CreditCard, label: 'Fee Details' },
    { path: '/announcements', icon: Bell, label: 'Announcements' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  const handleLogout = () => {
    if (window.confirm('Logout?')) {
      authService.logout();
      navigate('/');
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <GraduationCap size={32} />
          <span>CDAC-Connect</span>
        </div>
        <div className="sidebar-user">
          <div className="user-avatar">{user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}</div>
          <div className="user-info">
            <h3>{user?.firstName} {user?.lastName}</h3>
            <p>{user?.enrollmentNumber}</p>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;