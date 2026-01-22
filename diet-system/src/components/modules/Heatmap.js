import React from 'react';
import { Map, AlertTriangle } from 'lucide-react';

const Heatmap = () => {
  const heatmapData = [
    { cluster: 'Cluster A', priority: 'critical', issues: 68, color: '#ef4444' },
    { cluster: 'Cluster B', priority: 'high', issues: 45, color: '#f97316' },
    { cluster: 'Cluster C', priority: 'medium', issues: 32, color: '#f59e0b' },
    { cluster: 'Cluster D', priority: 'low', issues: 18, color: '#10b981' },
    { cluster: 'Cluster E', priority: 'high', issues: 52, color: '#f97316' },
  ];

  return (
    <div className="heatmap-module">
      <div className="module-header">
        <Map size={24} />
        <h3>Problem Heatmap Visualization</h3>
      </div>
      <div className="heatmap-grid">
        {heatmapData.map((item, index) => (
          <div 
            key={index} 
            className="heatmap-cell"
            style={{ 
              backgroundColor: item.color,
              opacity: item.issues / 100 + 0.3
            }}
          >
            <div className="cell-content">
              <div className="cluster-name">{item.cluster}</div>
              <div className="issues-count">{item.issues}% issues</div>
              <div className={`priority-badge priority-${item.priority}`}>
                {item.priority.toUpperCase()}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="heatmap-legend">
        <div className="legend-item">
          <div className="legend-color" style={{ background: '#ef4444' }}></div>
          <span>Critical (60%+)</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ background: '#f97316' }}></div>
          <span>High (40-60%)</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ background: '#f59e0b' }}></div>
          <span>Medium (20-40%)</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ background: '#10b981' }}></div>
          <span>Low (0-20%)</span>
        </div>
      </div>
    </div>
  );
};

export default Heatmap;
