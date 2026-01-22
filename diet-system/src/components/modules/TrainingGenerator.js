import React, { useState } from 'react';
import { Sparkles, Zap, Brain, Settings } from 'lucide-react';

const TrainingGenerator = () => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div className="training-generator">
      <div className="module-header">
        <Brain size={24} />
        <h3>AI Training Generator</h3>
      </div>
      <div className="generator-controls">
        <div className="control-group">
          <label>Select Problem Focus:</label>
          <select className="select-control">
            <option>Language Barrier</option>
            <option>Absenteeism</option>
            <option>Resource Shortage</option>
            <option>Mixed Issues</option>
          </select>
        </div>
        <div className="control-group">
          <label>Training Intensity:</label>
          <div className="intensity-buttons">
            {['Basic', 'Intermediate', 'Advanced'].map((level) => (
              <button key={level} className="intensity-btn">
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>
      <button 
        className="generate-btn"
        onClick={handleGenerate}
        disabled={isGenerating}
      >
        {isGenerating ? (
          <>
            <div className="spinner"></div>
            <span>AI Generating...</span>
          </>
        ) : (
          <>
            <Zap size={20} />
            <span>Generate Custom Training</span>
          </>
        )}
      </button>
      <div className="ai-badge">
        <Sparkles size={16} />
        <span>Powered by AI Rule Engine</span>
      </div>
    </div>
  );
};

export default TrainingGenerator;
