import React from 'react';
import { TrendingUp, BarChart3, TrendingDown } from 'lucide-react';

const Analytics = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <TrendingUp size={28} />
            <span>Impact Analytics</span>
          </h1>
        </div>
      </div>
      <div className="kpi-grid">
        <div className="card">
          <h4>Language Issues Reduction</h4>
          <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px'}}>
            <TrendingDown size={24} color="#10b981" />
            <span style={{fontSize: '32px', fontWeight: 'bold'}}>45%</span>
          </div>
          <p style={{color: '#6c757d', marginTop: '10px'}}>Post-training improvement</p>
        </div>
        <div className="card">
          <h4>Attendance Improvement</h4>
          <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px'}}>
            <TrendingUp size={24} color="#10b981" />
            <span style={{fontSize: '32px', fontWeight: 'bold'}}>32%</span>
          </div>
          <p style={{color: '#6c757d', marginTop: '10px'}}>Better engagement</p>
        </div>
        <div className="card">
          <h4>Resource Utilization</h4>
          <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px'}}>
            <BarChart3 size={24} color="#3b82f6" />
            <span style={{fontSize: '32px', fontWeight: 'bold'}}>68%</span>
          </div>
          <p style={{color: '#6c757d', marginTop: '10px'}}>Optimal usage</p>
        </div>
      </div>
      <div className="card" style={{marginTop: '30px'}}>
        <h3>Training Impact Over Time</h3>
        <div style={{
          height: '200px',
          background: '#f8f9fa',
          borderRadius: '12px',
          marginTop: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <TrendingUp size={48} opacity={0.3} />
          <p style={{marginLeft: '20px', color: '#6c757d'}}>
            Chart showing improvement trends across training cycles
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
