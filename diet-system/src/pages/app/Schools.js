import React from 'react';
import { School, MapPin, Users, Phone, Mail, Filter, Download } from 'lucide-react';
import './Schools.css';

const Schools = () => {
  const schools = [
    { id: 1, name: 'Govt. Primary', cluster: 'A', teachers: 24, students: 320, status: 'active' },
    { id: 2, name: 'Govt. High School', cluster: 'B', teachers: 42, students: 580, status: 'active' },
    { id: 4, name: 'Urban Primary School', cluster: 'D', teachers: 32, students: 420, status: 'active' },
    { id: 5, name: 'Govt. Girls School', cluster: 'A', teachers: 28, students: 350, status: 'inactive' },
    { id: 6, name: 'Model School', cluster: 'E', teachers: 56, students: 720, status: 'active' },
  ];

  const clusters = [
    { name: 'Cluster A', schools: 15, teachers: 320, priority: 'high' },
    { name: 'Cluster B', schools: 12, teachers: 280, priority: 'medium' },
    { name: 'Cluster C', schools: 8, teachers: 150, priority: 'critical' },
    { name: 'Cluster D', schools: 10, teachers: 210, priority: 'low' },
    { name: 'Cluster E', schools: 18, teachers: 420, priority: 'medium' },
  ];

  return (
    <div className="schools">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <School size={28} />
            <span>School & Cluster Management</span>
          </h1>
          
        </div>
        <div className="header-actions">
          
          <button className="btn btn-primary">
            <Download size={18} />
            <span>Download</span>
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="section-header">
            <h3>School Directory</h3>
            <input type="text" placeholder="Search schools..." className="search-input" />
          </div>
          <div className="schools-table">
            <div className="table-header">
              <div className="table-col">School Name</div>
              <div className="table-col">Cluster</div>
              <div className="table-col">Teachers</div>
              <div className="table-col">Students</div>
              <div className="table-col">Status</div>
              <div className="table-col">Actions</div>
            </div>
            <div className="table-body">
              {schools.map((school) => (
                <div key={school.id} className="table-row">
                  <div className="table-col">
                    <div className="school-info">
                      <School size={16} />
                      <span>{school.name}</span>
                    </div>
                  </div>
                  <div className="table-col">
                    <span className="cluster-badge">Cluster {school.cluster}</span>
                  </div>
                  <div className="table-col">
                    <div className="teacher-count">
                      <Users size={14} />
                      <span>{school.teachers}</span>
                    </div>
                  </div>
                  <div className="table-col">{school.students}</div>
                  <div className="table-col">
                    <span className={`status-badge status-${school.status}`}>
                      {school.status === 'active' ? 'Active' : 
                       school.status === 'needs-attention' ? 'Needs Attention' : 'Inactive'}
                    </span>
                  </div>
                  <div className="table-col">
                    <button className="action-btn">View</button>
                    
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="section-header">
            <h3>
              <MapPin size={20} />
              <span>Cluster Overview</span>
            </h3>
            <span className="badge badge-info">5 Clusters</span>
          </div>
          <div className="clusters-list">
            {clusters.map((cluster, index) => (
              <div key={index} className={`cluster-card cluster-${cluster.priority}`}>
                <div className="cluster-header">
                  <h4>{cluster.name}</h4>
                  <span className={`priority-badge priority-${cluster.priority}`}>
                    {cluster.priority} priority
                  </span>
                </div>
                <div className="cluster-stats">
                  <div className="stat">
                    <div className="stat-label">Schools</div>
                    <div className="stat-value">{cluster.schools}</div>
                  </div>
                  <div className="stat">
                    <div className="stat-label">Teachers</div>
                    <div className="stat-value">{cluster.teachers}</div>
                  </div>
                  <div className="stat">
                    <div className="stat-label">Avg. Issues</div>
                    <div className="stat-value">24%</div>
                  </div>
                </div>
                <div className="cluster-actions">
                  <button className="btn btn-outline btn-sm">View Details</button>
                  <button className="btn btn-primary btn-sm">Plan Training</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


    </div>
  );
};

export default Schools;
