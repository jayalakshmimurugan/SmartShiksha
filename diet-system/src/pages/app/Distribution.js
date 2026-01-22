import React from 'react';
import { Send, CheckCircle, Clock, Package } from 'lucide-react';

const Distribution = () => {
  const distributions = [
    { school: 'Cluster A Schools', module: 'Language Training', date: '2024-01-15', status: 'delivered' },
    { school: 'Cluster B Schools', module: 'Resource Guide', date: '2024-01-20', status: 'in-transit' },
    { school: 'Cluster C Schools', module: 'Attendance Program', date: '2024-01-25', status: 'pending' },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <Send size={28} />
            <span>Distribution Tracker</span>
          </h1>
        </div>
      </div>
      <div className="card">
        <h3>Training Distribution Status</h3>
        <div style={{marginTop: '20px'}}>
          {distributions.map((item, i) => (
            <div key={i} style={{
              padding: '15px',
              borderBottom: '1px solid #e9ecef',
              display: 'flex',
              alignItems: 'center',
              gap: '20px'
            }}>
              <Package size={24} />
              <div style={{flex: 1}}>
                <h4 style={{margin: 0}}>{item.school}</h4>
                <p style={{margin: '5px 0 0 0', color: '#6c757d'}}>{item.module}</p>
              </div>
              <div>{item.date}</div>
              <div className={`badge ${
                item.status === 'delivered' ? 'badge-success' :
                item.status === 'in-transit' ? 'badge-warning' : 'badge-info'
              }`}>
                {item.status === 'delivered' ? <CheckCircle size={14} /> :
                 item.status === 'in-transit' ? <Clock size={14} /> : <Package size={14} />}
                <span style={{marginLeft: '5px'}}>{item.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Distribution;
