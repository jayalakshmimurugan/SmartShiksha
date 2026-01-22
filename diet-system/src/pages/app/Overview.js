import React from 'react';
import { TrendingUp, Users, School, MessageSquare, CheckCircle, AlertTriangle, BarChart3, Calendar } from 'lucide-react';
import KpiCard from '../../components/common/KpiCard';
import './Overview.css';

const Overview = () => {
  const kpiData = [
    { 
      title: 'Schools Onboarded', 
      value: '247', 
      change: '+12%', 
      icon: <School size={24} />,
      color: '#4361ee',
      trend: 'up'
    },
    { 
      title: 'Active Teachers', 
      value: '2,148', 
      change: '+8%', 
      icon: <Users size={24} />,
      color: '#4cc9f0',
      trend: 'up'
    },
    { 
      title: 'Feedbacks Received', 
      value: '1,892', 
      change: '+23%', 
      icon: <MessageSquare size={24} />,
      color: '#f72585',
      trend: 'up'
    },
    { 
      title: 'Training Cycles', 
      value: '4', 
      change: '2 Active', 
      icon: <Calendar size={24} />,
      color: '#7209b7',
      status: 'active'
    },
  ];

  const recentActivities = [
    { school: 'Govt. Primary School, Cluster A', action: 'Training Module Delivered', time: '2 hours ago', status: 'success' },
    { school: 'Cluster B Schools', action: 'Feedback Analysis Complete', time: '4 hours ago', status: 'success' },
    { school: 'DIET Faculty', action: 'Custom Training Generated', time: '1 day ago', status: 'info' },
    { school: 'Cluster C', action: 'Urgent Attention Required', time: '2 days ago', status: 'warning' },
  ];

  const priorityAlerts = [
    { type: 'critical', title: 'Cluster C - Language Barrier', description: '68% teachers report language issues', count: 15 },
    { type: 'warning', title: 'Cluster A - Absenteeism', description: '21% absenteeism rate detected', count: 8 },
    { type: 'info', title: 'Training Feedback Pending', description: '15 schools awaiting review', count: 15 },
  ];

  return (
    <div className="overview">
      <div className="page-header">
        <div>
          <h1 className="page-title">DIET Overview Dashboard</h1>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline">
            <Calendar size={18} />
            <span>Cycle: Jan-Mar 2024</span>
          </button>
          <button className="btn btn-primary">
            <TrendingUp size={18} />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      <div className="kpi-grid">
        {kpiData.map((kpi, index) => (
          <KpiCard key={index} {...kpi} />
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="chart-section card">
          <div className="section-header">
            <h3>
              <BarChart3 size={20} />
              <span>Problem Distribution</span>
            </h3>
            <select className="select-control">
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>This year</option>
            </select>
          </div>
          <div className="chart-placeholder">
            <div className="chart-bars">
              <div className="chart-bar" style={{ height: '60%', background: '#ef4444' }}>
                <span>Language</span>
                <span>45%</span>
              </div>
              <div className="chart-bar" style={{ height: '40%', background: '#f59e0b' }}>
                <span>Absenteeism</span>
                <span>25%</span>
              </div>
              <div className="chart-bar" style={{ height: '30%', background: '#3b82f6' }}>
                <span>Resources</span>
                <span>18%</span>
              </div>
              <div className="chart-bar" style={{ height: '20%', background: '#10b981' }}>
                <span>Infrastructure</span>
                <span>12%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="chart-section card">
          <div className="section-header">
            <h3>
              <TrendingUp size={20} />
              <span>Training Status</span>
            </h3>
          </div>
          <div className="donut-container">
            <div className="donut-chart">
              <div className="donut-segment" style={{ '--size': '45%', '--color': '#10b981' }}></div>
              <div className="donut-segment" style={{ '--size': '30%', '--color': '#3b82f6' }}></div>
              <div className="donut-segment" style={{ '--size': '15%', '--color': '#f59e0b' }}></div>
              <div className="donut-segment" style={{ '--size': '10%', '--color': '#ef4444' }}></div>
              <div className="donut-center">
                <span className="donut-percent">100%</span>
                <span className="donut-label">Total</span>
              </div>
            </div>
            <div className="donut-legend">
              <div className="legend-item">
                <div className="legend-color" style={{ background: '#10b981' }}></div>
                <span className="legend-label">Completed</span>
                <span className="legend-value">45%</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ background: '#3b82f6' }}></div>
                <span className="legend-label">In Progress</span>
                <span className="legend-value">30%</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ background: '#f59e0b' }}></div>
                <span className="legend-label">Pending</span>
                <span className="legend-value">15%</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ background: '#ef4444' }}></div>
                <span className="legend-label">Needs Review</span>
                <span className="legend-value">10%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="section-header">
            <h3>Recent Activities</h3>
            <button className="btn-text">View All →</button>
          </div>
          <div className="activity-list">
            {recentActivities.map((activity, index) => (
              <div key={index} className={`activity-item activity-${activity.status}`}>
                <div className="activity-icon">
                  {activity.status === 'success' && <CheckCircle size={16} />}
                  {activity.status === 'warning' && <AlertTriangle size={16} />}
                  {activity.status === 'info' && <TrendingUp size={16} />}
                </div>
                <div className="activity-content">
                  <div className="activity-title">{activity.school}</div>
                  <div className="activity-desc">{activity.action}</div>
                </div>
                <div className="activity-time">{activity.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="section-header">
            <h3>Priority Alerts</h3>
            <span className="badge badge-danger">3 Critical</span>
          </div>
          <div className="alerts-list">
            {priorityAlerts.map((alert, index) => (
              <div key={index} className={`alert-item alert-${alert.type}`}>
                <div className="alert-header">
                  <div className="alert-icon">
                    {alert.type === 'critical' && '!'}
                    {alert.type === 'warning' && '⚠'}
                    {alert.type === 'info' && 'i'}
                  </div>
                  <div className="alert-content">
                    <div className="alert-title">{alert.title}</div>
                    <div className="alert-desc">{alert.description}</div>
                  </div>
                </div>
                <div className="alert-count">{alert.count} schools</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
