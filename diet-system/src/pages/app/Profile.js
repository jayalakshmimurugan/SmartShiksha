import React, { useState, useRef } from 'react';
import { 
  User, Mail, Phone, MapPin, Calendar, 
  Award, BookOpen, School, Edit2, Save,
  Users, TrendingUp, Activity, Shield,
  Briefcase, GraduationCap, Map,
  Camera, Upload, X
} from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeSection, setActiveSection] = useState('personal');
  const [avatarInitials, setAvatarInitials] = useState('RK');
  const [avatarImage, setAvatarImage] = useState(null);
  const fileInputRef = useRef(null);
  
  const [userData, setUserData] = useState({
    personal: {
      fullName: 'Dr. Ramesh Kumar',
      email: 'ramesh.kumar@diet.gov.in',
      phone: '+91 9876543210',
      district: 'Kanchipuram',
      state: 'Tamil Nadu',
      address: 'DIET Office, Collector Office Road',
      pincode: '631501'
    },
    professional: {
      role: 'DIET Principal',
      department: 'District Institute of Education & Training',
      joinDate: 'June 15, 2020',
      experience: '12 Years',
      specialization: 'Language Education & Curriculum Development',
      qualifications: [
        'Ph.D. in Curriculum Development',
        'M.Ed. in Educational Administration',
        'B.Ed. in English Language Teaching',
        'M.A. in English Literature'
      ],
      responsibilities: [
        'Oversee 247 government schools',
        'Manage 2,148 teachers',
        'Design district-level training programs',
        'Monitor academic quality standards',
        'Coordinate with SCERT for curriculum'
      ]
    },
    stats: {
      schoolsSupervised: 247,
      teachersManaged: 2148,
      trainingCycles: 8,
      successRate: '87%',
      workshopsConducted: 45,
      districtsCovered: 1
    }
  });

  const [editedData, setEditedData] = useState({ ...userData });

  const handleEditToggle = () => {
    if (isEditing) {
      // Save changes
      setUserData({ ...editedData });
      
      // Update avatar initials if name changed
      if (editedData.personal.fullName !== userData.personal.fullName) {
        const newInitials = editedData.personal.fullName
          .split(' ')
          .map(name => name[0])
          .join('')
          .toUpperCase()
          .substring(0, 2);
        setAvatarInitials(newInitials);
      }
    }
    setIsEditing(!isEditing);
  };

  // Function to trigger file input click
  const handleEditPhoto = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Function to handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (JPG, PNG, GIF, etc.)');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB');
      return;
    }

    // Create image preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setAvatarImage(e.target.result);
    };
    reader.readAsDataURL(file);

    // Reset file input to allow selecting same file again
    event.target.value = '';
  };

  // Function to remove profile photo
  const handleRemovePhoto = () => {
    setAvatarImage(null);
  };

  // Function to update initials from name
  const updateInitialsFromName = (name) => {
    const initials = name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
    setAvatarInitials(initials);
  };

  const handleInputChange = (section, field, value) => {
    setEditedData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));

    // Update initials if full name is being edited
    if (section === 'personal' && field === 'fullName') {
      updateInitialsFromName(value);
    }
  };

  const handleQualificationChange = (index, value) => {
    const newQuals = [...editedData.professional.qualifications];
    newQuals[index] = value;
    setEditedData(prev => ({
      ...prev,
      professional: {
        ...prev.professional,
        qualifications: newQuals
      }
    }));
  };

  const handleResponsibilityChange = (index, value) => {
    const newResp = [...editedData.professional.responsibilities];
    newResp[index] = value;
    setEditedData(prev => ({
      ...prev,
      professional: {
        ...prev.professional,
        responsibilities: newResp
      }
    }));
  };

  const stats = [
    { 
      label: 'Schools Supervised', 
      value: userData.stats.schoolsSupervised, 
      icon: <School size={24} />, 
      color: '#4361ee',
      description: 'Government schools under supervision'
    },
    { 
      label: 'Teachers Managed', 
      value: userData.stats.teachersManaged.toLocaleString(), 
      icon: <Users size={24} />, 
      color: '#4cc9f0',
      description: 'Active teaching staff'
    },
    { 
      label: 'Training Success Rate', 
      value: userData.stats.successRate, 
      icon: <TrendingUp size={24} />, 
      color: '#10b981',
      description: 'Program effectiveness score'
    },
    { 
      label: 'Workshops Conducted', 
      value: userData.stats.workshopsConducted, 
      icon: <Activity size={24} />, 
      color: '#f72585',
      description: 'Training sessions organized'
    },
  ];

  return (
    <div className="profile">
      <div className="page-header">
        <div>
          <h1 className="page-title">User Profile</h1>
          <p className="page-subtitle">DIET Official Profile Management System</p>
        </div>
        <div className="header-actions">
          <button 
            className={`edit-toggle-btn ${isEditing ? 'editing' : ''}`}
            onClick={handleEditToggle}
          >
            {isEditing ? (
              <>
                <Save size={18} />
                <span>Save Changes</span>
              </>
            ) : (
              <>
                <Edit2 size={18} />
                <span>Edit Profile</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="profile-header-card">
        <div className="profile-avatar-section">
          <div className="avatar-container">
            {avatarImage ? (
              <>
                <img 
                  src={avatarImage} 
                  alt="Profile" 
                  className="avatar-large-img"
                />
                {isEditing && (
                  <button 
                    className="avatar-remove-btn"
                    onClick={handleRemovePhoto}
                    title="Remove photo"
                  >
                    <X size={12} />
                  </button>
                )}
              </>
            ) : (
              <div className="avatar-large">{avatarInitials}</div>
            )}
            
            {/* Hidden file input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              style={{ display: 'none' }}
            />
            
            {isEditing && (
              <button 
                className="avatar-edit-btn"
                onClick={handleEditPhoto}
                title="Change profile photo"
              >
                <Camera size={14} />
                <span>{avatarImage ? 'Change Photo' : 'Upload Photo'}</span>
              </button>
            )}
          </div>
          <div className="profile-title">
            <h2>{userData.personal.fullName}</h2>
            <p className="role-tag">
              <Briefcase size={16} />
              <span>{userData.professional.role}</span>
            </p>
            <p className="department">
              {userData.professional.department}, {userData.personal.district}
            </p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="stats-overview">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-icon" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-description">{stat.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="profile-tabs">
        <button 
          className={`profile-tab ${activeSection === 'personal' ? 'active' : ''}`}
          onClick={() => setActiveSection('personal')}
        >
          <User size={18} />
          <span>Personal Information</span>
        </button>
        <button 
          className={`profile-tab ${activeSection === 'professional' ? 'active' : ''}`}
          onClick={() => setActiveSection('professional')}
        >
          <Award size={18} />
          <span>Professional Details</span>
        </button>
      </div>

      {/* Content Sections */}
      <div className="profile-content">
        {activeSection === 'personal' ? (
          <div className="section-card">
            <div className="section-header">
              <h3>
                <User size={20} />
                <span>Personal Information</span>
              </h3>
              {isEditing && (
                <span className="editing-badge">
                  <Edit2 size={14} />
                  <span>Editing Mode</span>
                </span>
              )}
            </div>

            <div className="info-grid">
              <div className="info-group">
                <label className="info-label">
                  <User size={16} />
                  <span>Full Name</span>
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedData.personal.fullName}
                    onChange={(e) => handleInputChange('personal', 'fullName', e.target.value)}
                    className="info-input"
                  />
                ) : (
                  <div className="info-value">{userData.personal.fullName}</div>
                )}
              </div>

              <div className="info-group">
                <label className="info-label">
                  <Mail size={16} />
                  <span>Email Address</span>
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editedData.personal.email}
                    onChange={(e) => handleInputChange('personal', 'email', e.target.value)}
                    className="info-input"
                  />
                ) : (
                  <div className="info-value">{userData.personal.email}</div>
                )}
              </div>

              <div className="info-group">
                <label className="info-label">
                  <Phone size={16} />
                  <span>Phone Number</span>
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedData.personal.phone}
                    onChange={(e) => handleInputChange('personal', 'phone', e.target.value)}
                    className="info-input"
                  />
                ) : (
                  <div className="info-value">{userData.personal.phone}</div>
                )}
              </div>

              <div className="info-group">
                <label className="info-label">
                  <MapPin size={16} />
                  <span>District</span>
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedData.personal.district}
                    onChange={(e) => handleInputChange('personal', 'district', e.target.value)}
                    className="info-input"
                  />
                ) : (
                  <div className="info-value">{userData.personal.district}</div>
                )}
              </div>

              <div className="info-group">
                <label className="info-label">
                  <Map size={16} />
                  <span>State</span>
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedData.personal.state}
                    onChange={(e) => handleInputChange('personal', 'state', e.target.value)}
                    className="info-input"
                  />
                ) : (
                  <div className="info-value">{userData.personal.state}</div>
                )}
              </div>

              <div className="info-group">
                <label className="info-label">
                  <MapPin size={16} />
                  <span>Address</span>
                </label>
                {isEditing ? (
                  <textarea
                    value={editedData.personal.address}
                    onChange={(e) => handleInputChange('personal', 'address', e.target.value)}
                    className="info-textarea"
                    rows="2"
                  />
                ) : (
                  <div className="info-value">{userData.personal.address}</div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="section-card">
            <div className="section-header">
              <h3>
                <Award size={20} />
                <span>Professional Details</span>
              </h3>
              {isEditing && (
                <span className="editing-badge">
                  <Edit2 size={14} />
                  <span>Editing Mode</span>
                </span>
              )}
            </div>

            <div className="info-grid">
              <div className="info-group">
                <label className="info-label">
                  <Briefcase size={16} />
                  <span>Role / Designation</span>
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedData.professional.role}
                    onChange={(e) => handleInputChange('professional', 'role', e.target.value)}
                    className="info-input"
                  />
                ) : (
                  <div className="info-value">{userData.professional.role}</div>
                )}
              </div>

              <div className="info-group">
                <label className="info-label">
                  <Calendar size={16} />
                  <span>Join Date</span>
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedData.professional.joinDate}
                    onChange={(e) => handleInputChange('professional', 'joinDate', e.target.value)}
                    className="info-input"
                  />
                ) : (
                  <div className="info-value">{userData.professional.joinDate}</div>
                )}
              </div>

              <div className="info-group">
                <label className="info-label">
                  <Award size={16} />
                  <span>Experience</span>
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedData.professional.experience}
                    onChange={(e) => handleInputChange('professional', 'experience', e.target.value)}
                    className="info-input"
                  />
                ) : (
                  <div className="info-value">{userData.professional.experience}</div>
                )}
              </div>

              <div className="info-group">
                <label className="info-label">
                  <BookOpen size={16} />
                  <span>Specialization</span>
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedData.professional.specialization}
                    onChange={(e) => handleInputChange('professional', 'specialization', e.target.value)}
                    className="info-input"
                  />
                ) : (
                  <div className="info-value">{userData.professional.specialization}</div>
                )}
              </div>
            </div>

            {/* Qualifications Section */}
            <div className="section-sub">
              <h4>
                <GraduationCap size={18} />
                <span>Educational Qualifications</span>
              </h4>
              {isEditing ? (
                <div className="editable-list">
                  {editedData.professional.qualifications.map((qual, index) => (
                    <div key={index} className="list-item-edit">
                      <input
                        type="text"
                        value={qual}
                        onChange={(e) => handleQualificationChange(index, e.target.value)}
                        className="list-input"
                        placeholder="Enter qualification"
                      />
                      {index === editedData.professional.qualifications.length - 1 && (
                        <button 
                          className="add-item-btn"
                          onClick={() => handleQualificationChange(editedData.professional.qualifications.length, '')}
                        >
                          + Add Another
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="qualifications-list">
                  {userData.professional.qualifications.map((qual, index) => (
                    <div key={index} className="qualification-item">
                      <GraduationCap size={14} />
                      <span>{qual}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Responsibilities Section */}
            <div className="section-sub">
              <h4>
                <Shield size={18} />
                <span>Key Responsibilities</span>
              </h4>
              {isEditing ? (
                <div className="editable-list">
                  {editedData.professional.responsibilities.map((resp, index) => (
                    <div key={index} className="list-item-edit">
                      <input
                        type="text"
                        value={resp}
                        onChange={(e) => handleResponsibilityChange(index, e.target.value)}
                        className="list-input"
                        placeholder="Enter responsibility"
                      />
                      {index === editedData.professional.responsibilities.length - 1 && (
                        <button 
                          className="add-item-btn"
                          onClick={() => handleResponsibilityChange(editedData.professional.responsibilities.length, '')}
                        >
                          + Add Another
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="responsibilities-list">
                  {userData.professional.responsibilities.map((resp, index) => (
                    <div key={index} className="responsibility-item">
                      <div className="responsibility-bullet"></div>
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* File Upload Instructions (only in edit mode) */}
      {isEditing && (
        <div className="file-upload-instructions">
          <div className="instructions-content">
            <Upload size={18} />
            <div>
              <strong>Profile Photo Upload</strong>
              <p>Click the "Upload Photo" button below your avatar to select an image</p>
              <ul>
                <li>Supported formats: JPG, PNG, GIF</li>
                <li>Maximum file size: 5MB</li>
                <li>Recommended size: 500x500 pixels</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Edit Mode Notice */}
      {isEditing && (
        <div className="edit-notice">
          <div className="notice-content">
            <Edit2 size={18} />
            <div>
              <strong>You are in editing mode</strong>
              <p>Make your changes and click "Save Changes" to update your profile</p>
            </div>
          </div>
          <button className="btn btn-outline" onClick={() => setIsEditing(false)}>
            Cancel Editing
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;