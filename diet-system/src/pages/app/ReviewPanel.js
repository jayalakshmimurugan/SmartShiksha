import React from 'react';
import { CheckCircle, XCircle, Eye, Edit } from 'lucide-react';

const ReviewPanel = () => {
  const pendingItems = [
    { id: 1, school: 'Cluster C Schools', type: 'Language Training', status: 'pending' },
    { id: 2, school: 'Govt. Primary A', type: 'Resource Training', status: 'approved' },
    { id: 3, school: 'Rural Middle School', type: 'Attendance Program', status: 'rejected' },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <CheckCircle size={28} />
            <span>Review & Approval Panel</span>
          </h1>
        </div>
      </div>
      <div className="card">
        <h3>Pending Approvals</h3>
        <div style={{marginTop: '20px'}}>
          {pendingItems.map((item) => (
            <div key={item.id} style={{
              padding: '15px',
              borderBottom: '1px solid #e9ecef',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <h4 style={{margin: 0}}>{item.school}</h4>
                <p style={{margin: '5px 0 0 0', color: '#6c757d'}}>{item.type}</p>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                <span className={`badge ${
                  item.status === 'approved' ? 'badge-success' :
                  item.status === 'rejected' ? 'badge-danger' : 'badge-warning'
                }`}>
                  {item.status}
                </span>
                <button className="btn btn-outline">
                  <Eye size={16} />
                </button>
                <button className="btn btn-outline">
                  <Edit size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewPanel;
