import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard,
  School,
  MessageSquare,
  Map,
  Layers,  // For Content Hub
  Lightbulb,
  CheckCircle,
  Send,
  TrendingUp,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Settings,
  User,
  BarChart3
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  // Navigation Items - All 10 Modules
  const navItems = [
    { path: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Overview' },
    { path: '/content-hub', icon: <Layers size={20} />, label: 'SCERT Content Hub' },
    { path: '/schools', icon: <School size={20} />, label: 'Schools & Clusters' },
    { path: '/feedback', icon: <MessageSquare size={20} />, label: 'Feedback Engine' },
    { path: '/heatmap', icon: <Map size={20} />, label: 'Problem Heatmap' }, // NEW!
    { path: '/training', icon: <Lightbulb size={20} />, label: 'Training Generator' },
    { path: '/review', icon: <CheckCircle size={20} />, label: 'Review & Approval' },
    { path: '/distribution', icon: <Send size={20} />, label: 'Distribution Tracker' },
    { path: '/analytics', icon: <TrendingUp size={20} />, label: 'Impact Analytics' },
  ];

  // ... rest of the Sidebar code remains same

  const adminItems = [
    { path: '/profile', icon: <User size={20} />, label: 'Profile' },
    { path: '/reports', icon: <BarChart3 size={20} />, label: 'Reports' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    window.location.href = '/';
  };

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        {!collapsed ? (
          <div className="logo">
            <div className="logo-icon">DIET</div>
            <div className="logo-text">
              <span className="logo-primary">DIET</span>
              <span className="logo-secondary">Dashboard</span>
            </div>
          </div>
        ) : (
          <div className="logo-collapsed">
            <div className="logo-icon">D</div>
          </div>
        )}
        <button className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-nav">
        <div className="nav-section">
          <div className="nav-section-title">Dashboard</div>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
              title={collapsed ? item.label : ''}
            >
              <div className="nav-icon">{item.icon}</div>
              {!collapsed && <span className="nav-label">{item.label}</span>}
            </NavLink>
          ))}
        </div>

        <div className="sidebar-divider"></div>

        <div className="nav-section">
          <div className="nav-section-title">Administration</div>
          {adminItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
              title={collapsed ? item.label : ''}
            >
              <div className="nav-icon">{item.icon}</div>
              {!collapsed && <span className="nav-label">{item.label}</span>}
            </NavLink>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="user-profile">
          {!collapsed && (
            <div className="user-info">
              <div className="user-name">Dr. Ramesh Kumar</div>
              <div className="user-role">DIET Principal</div>
            </div>
          )}
          <div className="user-avatar">RK</div>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
