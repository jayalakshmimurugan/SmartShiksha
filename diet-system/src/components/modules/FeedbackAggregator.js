import React from 'react';
import { MessageSquare, TrendingUp, AlertTriangle } from 'lucide-react';

const FeedbackAggregator = () => {
  const feedbackStats = [
    { category: 'Language Issues', percentage: 68, count: 1287 },
    { category: 'Absenteeism', percentage: 21, count: 397 },
    { category: 'Resource Shortage', percentage: 11, count: 208 },
  ];

  return (
    <div className="feedback-aggregator">
      <div className="module-header">
        <MessageSquare size={24} />
        <h3>Feedback Aggregation Engine</h3>
      </div>
      <div className="aggregation-stats">
        {feedbackStats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-header">
              <span className="stat-category">{stat.category}</span>
              <span className="stat-percentage">{stat.percentage}%</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${stat.percentage}%` }}
              ></div>
            </div>
            <div className="stat-footer">
              <span className="stat-count">{stat.count} reports</span>
              {stat.percentage > 50 && (
                <span className="alert-badge">
                  <AlertTriangle size={14} />
                  <span>High Priority</span>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="insights">
        <div className="insight-item">
          <TrendingUp size={18} />
          <span><strong>Top Insight:</strong> 68% of teachers report language barrier as primary challenge</span>
        </div>
      </div>
    </div>
  );
};

export default FeedbackAggregator;
