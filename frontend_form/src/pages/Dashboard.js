import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiUser, FiMail, FiCalendar, FiGrid, FiSettings, FiBell } from 'react-icons/fi';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <span className="logo-icon">◆</span>
            <span className="logo-text">Softerio Solutions</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-item active">
            <FiGrid />
            <span>Dashboard</span>
          </a>
          <a href="#profile" className="nav-item">
            <FiUser />
            <span>Profile</span>
          </a>
          <a href="#settings" className="nav-item">
            <FiSettings />
            <span>Settings</span>
          </a>
          <a href="#notifications" className="nav-item">
            <FiBell />
            <span>Notifications</span>
            <span className="badge">3</span>
          </a>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <FiLogOut />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="dashboard-header">
          <div className="header-left">
            <h1>Dashboard</h1>
            <p>Welcome back, {user?.name?.split(' ')[0] || 'User'}! 👋</p>
          </div>
          <div className="header-right">
            <div className="user-menu">
              <div className="user-avatar">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="user-info">
                <span className="user-name">{user?.name || 'User'}</span>
                <span className="user-email">{user?.email || 'user@example.com'}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <FiUser />
              </div>
              <div className="stat-info">
                <h3>Profile</h3>
                <p>Complete</p>
              </div>
              <div className="stat-badge success">Active</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FiMail />
              </div>
              <div className="stat-info">
                <h3>Email</h3>
                <p className="email-text">{user?.email || 'Not set'}</p>
              </div>
              <div className="stat-badge">Verified</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FiCalendar />
              </div>
              <div className="stat-info">
                <h3>Member Since</h3>
                <p>{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Welcome Card */}
          <div className="welcome-card">
            <div className="welcome-content">
              <h2>🎉 Welcome!</h2>
              <p>
                You have successfully logged in. This is your personal dashboard where you can 
                manage your account, view notifications, and access all features.
              </p>
              <div className="welcome-actions">
                <button className="btn-primary">Explore Features</button>
                <button className="btn-secondary">View Profile</button>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="actions-grid">
              <button className="action-card">
                <span className="action-icon">📝</span>
                <span>Edit Profile</span>
              </button>
              <button className="action-card">
                <span className="action-icon">🔐</span>
                <span>Security</span>
              </button>
              <button className="action-card">
                <span className="action-icon">📊</span>
                <span>Analytics</span>
              </button>
              <button className="action-card">
                <span className="action-icon">💬</span>
                <span>Support</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
