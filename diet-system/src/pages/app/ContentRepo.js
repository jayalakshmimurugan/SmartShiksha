import React from 'react';
import { BookOpen, FileText, Download, Eye } from 'lucide-react';

const ContentRepo = () => {
  const modules = [
    { title: 'Language Contextualization', type: 'Language', duration: '4 hours' },
    { title: 'Low-Resource Teaching Methods', type: 'Resources', duration: '3 hours' },
    { title: 'Student Engagement Strategies', type: 'Pedagogy', duration: '2.5 hours' },
    { title: 'Digital Literacy Basics', type: 'Technology', duration: '3.5 hours' },
    { title: 'Classroom Management', type: 'Management', duration: '3 hours' },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <BookOpen size={28} />
            <span>Content Repository</span>
          </h1>
          <p className="page-subtitle">SCERT Base Training Modules</p>
        </div>
      </div>
      <div className="card">
        <h3>Training Modules Library</h3>
        <div className="modules-list" style={{marginTop: '20px'}}>
          {modules.map((module, i) => (
            <div key={i} style={{
              padding: '15px',
              borderBottom: '1px solid #e9ecef',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                  <FileText size={20} />
                  <h4 style={{margin: 0}}>{module.title}</h4>
                </div>
                <div style={{display: 'flex', gap: '20px', marginTop: '8px'}}>
                  <span>Type: {module.type}</span>
                  <span>Duration: {module.duration}</span>
                </div>
              </div>
              <div style={{display: 'flex', gap: '10px'}}>
                <button className="btn btn-outline">
                  <Eye size={16} />
                  <span>View</span>
                </button>
                <button className="btn btn-primary">
                  <Download size={16} />
                  <span>Download</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentRepo;
