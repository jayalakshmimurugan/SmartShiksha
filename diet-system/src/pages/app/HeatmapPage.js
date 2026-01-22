import React from 'react';
import { Map, AlertTriangle } from 'lucide-react';

const HeatmapPage = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <Map size={28} />
            <span>Problem Heatmap</span>
          </h1>
        </div>
      </div>
      <div className="card">
        <h3>Priority Heatmap Visualization</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
          marginTop: '30px'
        }}>
          {['Cluster A', 'Cluster B', 'Cluster C', 'Cluster D', 'Cluster E', 'Cluster F'].map((cluster, i) => (
            <div key={i} className="card" style={{
              background: i < 2 ? '#fee2e2' : i < 4 ? '#fef3c7' : '#d1fae5',
              textAlign: 'center',
              padding: '30px'
            }}>
              <AlertTriangle size={32} style={{marginBottom: '15px'}} />
              <h4>{cluster}</h4>
              <p>Priority: {i < 2 ? 'High' : i < 4 ? 'Medium' : 'Low'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeatmapPage;
