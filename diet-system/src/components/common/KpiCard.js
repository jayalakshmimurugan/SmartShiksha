import React from 'react';
import './KpiCard.css';

const KpiCard = ({ title, value, change, icon, color, trend, status }) => {
  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <div className="kpi-icon" style={{ backgroundColor: `${color}20`, color: color }}>
          {icon}
        </div>
        {change && (
          <div className={`kpi-change ${trend === 'up' ? 'positive' : 'negative'}`}>
            {change}
          </div>
        )}
      </div>
      <div className="kpi-content">
        <div className="kpi-value">{value}</div>
        <div className="kpi-title">{title}</div>
        {status && <div className="kpi-status">{status}</div>}
      </div>
    </div>
  );
};

export default KpiCard;
