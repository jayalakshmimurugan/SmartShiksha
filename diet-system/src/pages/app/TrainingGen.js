import React, { useState } from 'react';
import { Sparkles, Zap, Brain, Settings } from 'lucide-react';

const TrainingGen = () => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <Sparkles size={28} />
            <span>Adaptive Training Generator</span>
          </h1>
        </div>
        <div className="badge badge-info">
          <Brain size={16} />
          <span>AI Engine Active</span>
        </div>
      </div>
      <div className="dashboard-grid">
        <div className="card">
          <div className="section-header">
            <h3>
              <Settings size={20} />
              <span>Configuration</span>
            </h3>
          </div>
          <div style={{margin: '30px 0'}}>
            <label>Select School/Cluster</label>
            <select className="select-control" style={{width: '100%', marginTop: '10px'}}>
              <option>Govt. Primary School A</option>
              <option>Cluster B High School</option>
              <option>Rural Middle School</option>
            </select>
          </div>
          <button 
            className="btn btn-primary" 
            onClick={handleGenerate}
            style={{width: '100%', padding: '15px'}}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <div className="spinner"></div>
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Zap size={20} />
                <span>Generate Custom Training</span>
              </>
            )}
          </button>
        </div>
        <div className="card">
          <h3>Generated Training Plan</h3>
          <div style={{
            padding: '40px',
            textAlign: 'center',
            background: '#f8f9fa',
            borderRadius: '12px',
            marginTop: '20px'
          }}>
            <Sparkles size={48} style={{marginBottom: '20px', opacity: 0.5}} />
            <h4>Custom Training Ready</h4>
            <p>Language Simplified Module + Low-resource Activities</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingGen;
