import React from 'react';
import { Search, Bell, HelpCircle, Sun, Filter, Download } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search schools, teachers, or feedback..." 
            className="search-input"
          />
        </div>
      </div>

      <div className="header-right">
       
        
        <button className="header-btn">
          <Download size={18} />
          <span className="btn-label">Download</span>
        </button>
        
        <button className="header-btn icon-only">
          <Bell size={18} />
          <span className="notification-badge">3</span>
        </button>
        
        
        
        <button className="header-btn icon-only">
          <Sun size={18} />
        </button>
        
        <div className="header-divider"></div>
        
        <div className="user-menu">
          <div className="user-greeting">
            <div className="greeting-text">Welcome back!</div>
            <div className="user-name">Dr. Ramesh Kumar</div>
          </div>
          <div className="user-avatar">RK</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
