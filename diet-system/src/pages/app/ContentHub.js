import React, { useState } from 'react';
import { 
  Layers, Package, Download, Upload, 
  Filter, Search, Eye, Edit3, 
  Sparkles, Zap, Brain, Send,
  CheckCircle, Clock, FileText,
  Smartphone, Mail, Share2, Copy
} from 'lucide-react';
import './ContentHub.css';

const ContentHub = () => {
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [activeTab, setActiveTab] = useState('library');
  const [customizationMode, setCustomizationMode] = useState('ai');

  // SCERT Digital Library
  const scertLibrary = [
    {
      id: 'LANG-001',
      title: 'Language Contextualization',
      category: 'Language',
      format: 'Interactive Module',
      size: '250 MB',
      duration: '4 hours',
      complexity: 'Advanced',
      tags: ['primary', 'language', 'interactive'],
      previewUrl: '#',
      downloadUrl: '#',
      lastUpdated: '2024-01-15',
      version: 'v2.1'
    },
    {
      id: 'MATH-002',
      title: 'Mathematics Pedagogy',
      category: 'Mathematics',
      format: 'Video Series',
      size: '180 MB',
      duration: '3 hours',
      complexity: 'Intermediate',
      tags: ['math', 'pedagogy', 'video'],
      previewUrl: '#',
      downloadUrl: '#',
      lastUpdated: '2024-01-18',
      version: 'v1.3'
    },
    {
      id: 'SCI-003',
      title: 'Science Experiments',
      category: 'Science',
      format: 'PDF + Videos',
      size: '320 MB',
      duration: '2.5 hours',
      complexity: 'Beginner',
      tags: ['science', 'experiments', 'hands-on'],
      previewUrl: '#',
      downloadUrl: '#',
      lastUpdated: '2024-01-20',
      version: 'v3.0'
    },
    {
      id: 'DIGI-004',
      title: 'Digital Literacy',
      category: 'Technology',
      format: 'Interactive Course',
      size: '150 MB',
      duration: '3.5 hours',
      complexity: 'Beginner',
      tags: ['digital', 'ict', 'interactive'],
      previewUrl: '#',
      downloadUrl: '#',
      lastUpdated: '2024-01-22',
      version: 'v1.0'
    },
  ];

  // Schools needing customized content
  const schoolsNeedingContent = [
    {
      id: 'SCH-001',
      name: 'Govt. Primary School A',
      cluster: 'A',
      teachers: 24,
      priority: 'high',
      needs: ['language-simplification', 'low-resource'],
      feedback: '68% language barrier issues'
    },
    {
      id: 'SCH-002',
      name: 'Rural Middle School',
      cluster: 'C',
      teachers: 18,
      priority: 'critical',
      needs: ['local-examples', 'vernacular'],
      feedback: '72% need local context examples'
    },
    {
      id: 'SCH-003',
      name: 'Cluster B High School',
      cluster: 'B',
      teachers: 42,
      priority: 'medium',
      needs: ['digital-adaptation', 'assessment'],
      feedback: '45% need digital format adaptation'
    },
  ];

  // AI Customization Presets
  const aiPresets = [
    {
      id: 'simplify',
      name: 'Language Simplification',
      icon: <FileText size={20} />,
      description: 'Simplify vocabulary and sentence structures',
      appliesTo: ['LANG-001', 'DIGI-004']
    },
    {
      id: 'localize',
      name: 'Local Context Adaptation',
      icon: <Edit3 size={20} />,
      description: 'Add local examples and cultural references',
      appliesTo: ['LANG-001', 'SCI-003', 'MATH-002']
    },
    {
      id: 'low-resource',
      name: 'Low-Resource Version',
      icon: <Zap size={20} />,
      description: 'Create versions for limited infrastructure',
      appliesTo: ['SCI-003', 'DIGI-004']
    },
    {
      id: 'mobile-friendly',
      name: 'Mobile Optimization',
      icon: <Smartphone size={20} />,
      description: 'Optimize for smartphone viewing',
      appliesTo: ['LANG-001', 'MATH-002', 'DIGI-004']
    },
  ];

  // Distribution Methods
  const distributionMethods = [
    {
      id: 'portal',
      name: 'DIET Learning Portal',
      icon: <Layers size={20} />,
      description: 'Upload to central portal for teacher access',
      coverage: '85%',
      speed: 'Instant'
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Broadcast',
      icon: <Send size={20} />,
      description: 'Send via WhatsApp groups by cluster',
      coverage: '95%',
      speed: '5 minutes'
    },
    {
      id: 'email',
      name: 'Bulk Email',
      icon: <Mail size={20} />,
      description: 'Email to school principals for distribution',
      coverage: '65%',
      speed: '15 minutes'
    },
    {
      id: 'direct-link',
      name: 'Shareable Link',
      icon: <Share2 size={20} />,
      description: 'Generate unique links for each school',
      coverage: '100%',
      speed: 'Instant'
    },
  ];

  const handleMaterialSelect = (materialId) => {
    setSelectedMaterials(prev => 
      prev.includes(materialId) 
        ? prev.filter(id => id !== materialId)
        : [...prev, materialId]
    );
  };

  const handleAICustomize = () => {
    // Simulate AI processing
    alert(`AI is customizing ${selectedMaterials.length} materials for ${schoolsNeedingContent.length} schools`);
    // In real app, this would call ML API
  };

  const handleDistribute = () => {
    alert(`Distributing customized content to selected schools`);
  };

  return (
    <div className="content-hub">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <Layers size={28} />
            <span>Digital Content Hub</span>
          </h1>
        </div>
        <div className="header-badges">
          <span className="badge badge-info">
            <Sparkles size={14} />
            <span>AI-Powered</span>
          </span>
          <span className="badge badge-success">
            <Brain size={14} />
            <span>ML Customization</span>
          </span>
        </div>
      </div>

      {/* Workflow Steps */}
      <div className="workflow-steps">
        <div className={`step ${activeTab === 'library' ? 'active' : ''}`}>
          <div className="step-number">1</div>
          <div className="step-content">
            <div className="step-title">Access SCERT Library</div>
            <div className="step-desc">Browse and select materials</div>
          </div>
        </div>
        <div className={`step ${activeTab === 'customize' ? 'active' : ''}`}>
          <div className="step-number">2</div>
          <div className="step-content">
            <div className="step-title">AI Customization</div>
            <div className="step-desc">Adapt based on teacher needs</div>
          </div>
        </div>
        <div className={`step ${activeTab === 'distribute' ? 'active' : ''}`}>
          <div className="step-number">3</div>
          <div className="step-content">
            <div className="step-title">Digital Distribution</div>
            <div className="step-desc">Send to schools instantly</div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="content-area">
        {/* SCERT Digital Library */}
        {activeTab === 'library' && (
          <div className="library-section">
            <div className="section-header">
              <h3>
                <Package size={20} />
                <span>SCERT Digital Library</span>
              </h3>
              <div className="header-actions">
                <div className="search-box">
                  <Search size={18} />
                  <input type="text" placeholder="Search materials..." className="search-input" />
                </div>
                <select className="filter-select">
                  <option>All Categories</option>
                  <option>Language</option>
                  <option>Mathematics</option>
                  <option>Science</option>
                  <option>Technology</option>
                </select>
              </div>
            </div>

            <div className="materials-grid">
              {scertLibrary.map((material) => (
                <div 
                  key={material.id} 
                  className={`material-card ${selectedMaterials.includes(material.id) ? 'selected' : ''}`}
                  onClick={() => handleMaterialSelect(material.id)}
                >
                  <div className="material-header">
                    <div className="material-id">{material.id}</div>
                    <div className="material-badge">{material.category}</div>
                  </div>
                  
                  <div className="material-content">
                    <h4 className="material-title">{material.title}</h4>
                    
                    <div className="material-details">
                      <div className="detail-row">
                        <span className="detail-label">Format:</span>
                        <span className="detail-value">{material.format}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Duration:</span>
                        <span className="detail-value">{material.duration}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Complexity:</span>
                        <span className={`complexity-badge complexity-${material.complexity.toLowerCase()}`}>
                          {material.complexity}
                        </span>
                      </div>
                    </div>

                    <div className="material-tags">
                      {material.tags.map((tag, idx) => (
                        <span key={idx} className="tag">{tag}</span>
                      ))}
                    </div>

                    <div className="material-actions">
                      <button className="action-btn preview">
                        <Eye size={16} />
                        <span>Preview</span>
                      </button>
                      <button className="action-btn download">
                        <Download size={16} />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>

                  <div className="material-footer">
                    <div className="version">v{material.version}</div>
                    <div className="size">{material.size}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="selection-summary">
              <div className="summary-text">
                <span className="count">{selectedMaterials.length}</span> materials selected
              </div>
              <button 
                className="btn btn-primary"
                onClick={() => setActiveTab('customize')}
                disabled={selectedMaterials.length === 0}
              >
                <Sparkles size={18} />
                <span>Customize with AI</span>
              </button>
            </div>
          </div>
        )}

        {/* AI Customization Panel */}
        {activeTab === 'customize' && (
          <div className="customization-section">
            <div className="section-header">
              <div>
                <h3>
                  <Sparkles size={20} />
                  <span>AI Customization Engine</span>
                </h3>
                <p className="section-subtitle">Adapt SCERT materials based on teacher feedback and needs</p>
              </div>
              <button 
                className="btn btn-outline"
                onClick={() => setActiveTab('library')}
              >
                ← Back to Library
              </button>
            </div>

            <div className="customization-grid">
              {/* Schools Selection */}
              <div className="schools-panel card">
                <div className="panel-header">
                  <h4>Select Target Schools</h4>
                  <span className="badge badge-info">{schoolsNeedingContent.length} schools</span>
                </div>
                <div className="schools-list">
                  {schoolsNeedingContent.map((school) => (
                    <div key={school.id} className="school-item">
                      <div className="school-info">
                        <div className="school-name">{school.name}</div>
                        <div className="school-meta">
                          <span>Cluster {school.cluster}</span>
                          <span>•</span>
                          <span>{school.teachers} teachers</span>
                        </div>
                        <div className="school-feedback">{school.feedback}</div>
                      </div>
                      <div className={`priority-badge priority-${school.priority}`}>
                        {school.priority} priority
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Customization Options */}
              <div className="ai-panel card">
                <div className="panel-header">
                  <h4>
                    <Brain size={20} />
                    <span>AI Customization Presets</span>
                  </h4>
                  <div className="customization-mode">
                    <button 
                      className={`mode-btn ${customizationMode === 'ai' ? 'active' : ''}`}
                      onClick={() => setCustomizationMode('ai')}
                    >
                      <Sparkles size={16} />
                      <span>AI Auto</span>
                    </button>
                    <button 
                      className={`mode-btn ${customizationMode === 'manual' ? 'active' : ''}`}
                      onClick={() => setCustomizationMode('manual')}
                    >
                      <Edit3 size={16} />
                      <span>Manual</span>
                    </button>
                  </div>
                </div>

                <div className="ai-presets">
                  {aiPresets.map((preset) => (
                    <div key={preset.id} className="preset-card">
                      <div className="preset-icon">{preset.icon}</div>
                      <div className="preset-content">
                        <div className="preset-name">{preset.name}</div>
                        <div className="preset-desc">{preset.description}</div>
                      </div>
                      <div className="preset-actions">
                        <button className="preset-btn">Apply</button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="ai-preview">
                  <h5>Customization Preview</h5>
                  <div className="preview-content">
                    <div className="original">
                      <div className="preview-label">Original SCERT Content:</div>
                      <div className="preview-text">"Use multimedia presentations to explain complex concepts"</div>
                    </div>
                    <div className="arrow">→</div>
                    <div className="customized">
                      <div className="preview-label">AI-Customized Version:</div>
                      <div className="preview-text">"Use local examples and simple charts to explain concepts (for low-resource classrooms)"</div>
                    </div>
                  </div>
                </div>

                <button 
                  className="btn btn-primary ai-customize-btn"
                  onClick={handleAICustomize}
                >
                  <Zap size={20} />
                  <span>Run AI Customization</span>
                </button>
              </div>
            </div>

            <div className="action-bar">
              <button 
                className="btn btn-outline"
                onClick={() => setActiveTab('library')}
              >
                ← Back
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => setActiveTab('distribute')}
              >
                Next: Distribute →
              </button>
            </div>
          </div>
        )}

        {/* Digital Distribution */}
        {activeTab === 'distribute' && (
          <div className="distribution-section">
            <div className="section-header">
              <div>
                <h3>
                  <Send size={20} />
                  <span>Digital Distribution</span>
                </h3>
                <p className="section-subtitle">Send customized materials to schools instantly</p>
              </div>
              <button 
                className="btn btn-outline"
                onClick={() => setActiveTab('customize')}
              >
                ← Back to Customization
              </button>
            </div>

            <div className="distribution-summary card">
              <h4>Distribution Summary</h4>
              <div className="summary-grid">
                <div className="summary-item">
                  <div className="item-label">Materials to Distribute:</div>
                  <div className="item-value">{selectedMaterials.length} SCERT modules</div>
                </div>
                <div className="summary-item">
                  <div className="item-label">Target Schools:</div>
                  <div className="item-value">{schoolsNeedingContent.length} schools</div>
                </div>
                <div className="summary-item">
                  <div className="item-label">Total Teachers:</div>
                  <div className="item-value">
                    {schoolsNeedingContent.reduce((sum, school) => sum + school.teachers, 0)} teachers
                  </div>
                </div>
                <div className="summary-item">
                  <div className="item-label">Customization Applied:</div>
                  <div className="item-value">Language Simplification + Local Examples</div>
                </div>
              </div>
            </div>

            <div className="distribution-methods">
              <h4>Choose Distribution Method</h4>
              <div className="methods-grid">
                {distributionMethods.map((method) => (
                  <div key={method.id} className="method-card">
                    <div className="method-header">
                      <div className="method-icon">{method.icon}</div>
                      <div className="method-name">{method.name}</div>
                    </div>
                    <div className="method-desc">{method.description}</div>
                    <div className="method-stats">
                      <div className="stat">
                        <span className="stat-label">Coverage:</span>
                        <span className="stat-value">{method.coverage}</span>
                      </div>
                      <div className="stat">
                        <span className="stat-label">Speed:</span>
                        <span className="stat-value">{method.speed}</span>
                      </div>
                    </div>
                    <button className="btn btn-outline method-select">
                      Select
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="distribution-actions">
              <div className="distribution-options">
                <label className="option-checkbox">
                  <input type="checkbox" defaultChecked />
                  <span>Send email notification to principals</span>
                </label>
                <label className="option-checkbox">
                  <input type="checkbox" defaultChecked />
                  <span>Generate access report</span>
                </label>
                <label className="option-checkbox">
                  <input type="checkbox" />
                  <span>Schedule follow-up reminder</span>
                </label>
              </div>

              <div className="action-buttons">
                <button className="btn btn-outline">
                  <Copy size={18} />
                  <span>Generate Share Links</span>
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleDistribute}
                >
                  <Send size={18} />
                  <span>Distribute Now</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentHub;
