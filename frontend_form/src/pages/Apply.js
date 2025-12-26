import React, { useState, useEffect, useRef } from 'react';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiPhone, FiMapPin, FiLinkedin, FiBriefcase, FiUpload, FiSend, FiGlobe, FiCode, FiClock, FiLogOut, FiCheckCircle, FiExternalLink } from 'react-icons/fi';
import ParticleNetwork from '../components/ParticleNetwork';
import './Apply.css';

// Country codes data
const countryCodes = [
  { code: '+92', country: 'Pakistan', flag: '🇵🇰' },
  { code: '+1', country: 'USA', flag: '🇺🇸' },
  { code: '+44', country: 'UK', flag: '🇬🇧' },
  { code: '+91', country: 'India', flag: '🇮🇳' },
  { code: '+971', country: 'UAE', flag: '🇦🇪' },
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦' },
  { code: '+49', country: 'Germany', flag: '🇩🇪' },
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+86', country: 'China', flag: '🇨🇳' },
  { code: '+81', country: 'Japan', flag: '🇯🇵' },
  { code: '+82', country: 'South Korea', flag: '🇰🇷' },
  { code: '+61', country: 'Australia', flag: '🇦🇺' },
  { code: '+64', country: 'New Zealand', flag: '🇳🇿' },
  { code: '+90', country: 'Turkey', flag: '🇹🇷' },
  { code: '+39', country: 'Italy', flag: '🇮🇹' },
  { code: '+34', country: 'Spain', flag: '🇪🇸' },
  { code: '+55', country: 'Brazil', flag: '🇧🇷' },
  { code: '+52', country: 'Mexico', flag: '🇲🇽' },
  { code: '+60', country: 'Malaysia', flag: '🇲🇾' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬' },
  { code: '+62', country: 'Indonesia', flag: '🇮🇩' },
  { code: '+63', country: 'Philippines', flag: '🇵🇭' },
  { code: '+880', country: 'Bangladesh', flag: '🇧🇩' },
  { code: '+94', country: 'Sri Lanka', flag: '🇱🇰' },
  { code: '+977', country: 'Nepal', flag: '🇳🇵' },
  { code: '+20', country: 'Egypt', flag: '🇪🇬' },
  { code: '+27', country: 'South Africa', flag: '🇿🇦' },
  { code: '+234', country: 'Nigeria', flag: '🇳🇬' },
  { code: '+254', country: 'Kenya', flag: '🇰🇪' },
];

const Apply = () => {
  const { user, logout } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [existingApplication, setExistingApplication] = useState(null);
  const [cvFile, setCvFile] = useState(null);
  const [countryCode, setCountryCode] = useState('+92');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    city: '',
    linkedinUrl: '',
    portfolioUrl: '',
    position: '',
    experience: '',
    currentCompany: '',
    expectedSalary: '',
    noticePeriod: '',
    skills: '',
    whyJoin: '',
    achievements: '',
    availability: '',
    workPreference: '',
    relocate: '',
    references: ''
  });

  // Check if user has already submitted
  useEffect(() => {
    const checkExistingApplication = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/apply/check', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();
        
        if (data.hasSubmitted) {
          setHasSubmitted(true);
          setExistingApplication(data.application);
        }
      } catch (error) {
        console.log('Error checking application status');
      } finally {
        setCheckingStatus(false);
      }
    };

    if (user) {
      checkExistingApplication();
    } else {
      setCheckingStatus(false);
    }
  }, [user]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowCountryDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size should be less than 5MB');
        return;
      }
      if (!['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.type)) {
        toast.error('Please upload PDF or DOC file only');
        return;
      }
      setCvFile(file);
      toast.success('CV uploaded successfully!');
    }
  };

  const nextStep = () => {
    if (step === 1) {
      if (!formData.fullName || !formData.email || !formData.phone) {
        toast.error('Please fill all required fields');
        return;
      }
    }
    if (step === 2) {
      if (!cvFile) {
        toast.error('Please upload your CV');
        return;
      }
      if (!formData.position || !formData.experience) {
        toast.error('Please fill all required fields');
        return;
      }
    }
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.whyJoin || !formData.availability) {
      toast.error('Please answer all required questions');
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const submitData = new FormData();
      submitData.append('cv', cvFile);
      Object.keys(formData).forEach(key => {
        if (key === 'phone') {
          submitData.append(key, countryCode + ' ' + formData[key]);
        } else {
          submitData.append(key, formData[key]);
        }
      });

      const response = await fetch('http://localhost:5000/api/apply', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: submitData
      });

      const data = await response.json();

      if (response.ok && data.success) {
        toast.success('Application submitted successfully! 🎉 Redirecting...');
        // Redirect to website after 2 seconds
        setTimeout(() => {
          window.location.href = 'https://softeriosolutions.com';
        }, 2000);
      } else {
        toast.error(data.message || 'Failed to submit application');
      }
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
  };

  const handleVisitWebsite = () => {
    window.location.href = 'https://softeriosolutions.com';
  };

  // Loading state
  if (checkingStatus) {
    return (
      <div className="apply-page">
        <ParticleNetwork />
        <div className="dark-overlay"></div>
        <div className="apply-container">
          <div className="apply-card">
            <div className="loading-state">
              <div className="loader-spinner"></div>
              <p>Checking application status...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // View submitted application
  if (hasSubmitted && existingApplication) {
    return (
      <div className="apply-page">
        <div className="robot-image">
          <img 
            src="https://img.freepik.com/free-photo/3d-rendering-biorobots-concept_23-2149524398.jpg" 
            alt="AI Robot"
          />
        </div>

        <ParticleNetwork />
        <div className="dark-overlay"></div>

        <div className="apply-container">
          <div className="apply-card submitted-view">
            <div className="card-glow"></div>
            
            <button onClick={handleLogout} className="logout-btn-top">
              <FiLogOut /> Logout
            </button>
            
            <div className="apply-header">
              <div className="brand-logo">
                <img src="/logo.png" alt="Softerio Solutions" className="logo-icon-img" />
              </div>
              <div className="brand-name">Softerio Solutions</div>
              
              <div className="submitted-badge">
                <FiCheckCircle /> Application Submitted
              </div>
              
              <p className="submitted-date">
                Submitted on: {new Date(existingApplication.submittedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              
              <div className={`status-badge status-${existingApplication.status}`}>
                Status: {existingApplication.status.charAt(0).toUpperCase() + existingApplication.status.slice(1)}
              </div>
            </div>

            <div className="application-view">
              <div className="view-section">
                <h3>👤 Personal Information</h3>
                <div className="view-grid">
                  <div className="view-item">
                    <label>Full Name</label>
                    <p>{existingApplication.fullName}</p>
                  </div>
                  <div className="view-item">
                    <label>Email</label>
                    <p>{existingApplication.email}</p>
                  </div>
                  <div className="view-item">
                    <label>Phone</label>
                    <p>{existingApplication.phone}</p>
                  </div>
                  <div className="view-item">
                    <label>City</label>
                    <p>{existingApplication.city || 'Not provided'}</p>
                  </div>
                  {existingApplication.linkedinUrl && (
                    <div className="view-item">
                      <label>LinkedIn</label>
                      <p><a href={existingApplication.linkedinUrl} target="_blank" rel="noopener noreferrer">{existingApplication.linkedinUrl}</a></p>
                    </div>
                  )}
                  {existingApplication.portfolioUrl && (
                    <div className="view-item">
                      <label>Portfolio</label>
                      <p><a href={existingApplication.portfolioUrl} target="_blank" rel="noopener noreferrer">{existingApplication.portfolioUrl}</a></p>
                    </div>
                  )}
                </div>
              </div>

              <div className="view-section">
                <h3>💼 Professional Details</h3>
                <div className="view-grid">
                  <div className="view-item">
                    <label>Position Applied</label>
                    <p>{existingApplication.position}</p>
                  </div>
                  <div className="view-item">
                    <label>Experience</label>
                    <p>{existingApplication.experience}</p>
                  </div>
                  <div className="view-item">
                    <label>Current Company</label>
                    <p>{existingApplication.currentCompany || 'Not provided'}</p>
                  </div>
                  <div className="view-item">
                    <label>Expected Salary</label>
                    <p>{existingApplication.expectedSalary || 'Not provided'}</p>
                  </div>
                  <div className="view-item">
                    <label>Notice Period</label>
                    <p>{existingApplication.noticePeriod || 'Not provided'}</p>
                  </div>
                  <div className="view-item full-width">
                    <label>Skills</label>
                    <p>{existingApplication.skills || 'Not provided'}</p>
                  </div>
                </div>
              </div>

              <div className="view-section">
                <h3>📝 Your Answers</h3>
                <div className="view-item full-width">
                  <label>Why do you want to join Softerio Solutions?</label>
                  <p className="answer-text">{existingApplication.whyJoin || 'Not provided'}</p>
                </div>
                <div className="view-item full-width">
                  <label>Achievements/Projects</label>
                  <p className="answer-text">{existingApplication.achievements || 'Not provided'}</p>
                </div>
              </div>

              <div className="view-section">
                <h3>📅 Availability</h3>
                <div className="view-grid">
                  <div className="view-item">
                    <label>Can Start</label>
                    <p>{existingApplication.availability}</p>
                  </div>
                  <div className="view-item">
                    <label>Work Preference</label>
                    <p>{existingApplication.workPreference || 'Not provided'}</p>
                  </div>
                  <div className="view-item">
                    <label>Willing to Relocate</label>
                    <p>{existingApplication.relocate || 'Not provided'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="view-footer">
              <p>Thank you for applying! We will review your application and get back to you soon.</p>
              <button onClick={handleVisitWebsite} className="visit-website-btn">
                <FiExternalLink /> Visit Our Website
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // New application form
  return (
    <div className="apply-page">
      <div className="robot-image">
        <img 
          src="https://img.freepik.com/free-photo/3d-rendering-biorobots-concept_23-2149524398.jpg" 
          alt="AI Robot"
        />
      </div>

      <ParticleNetwork />
      <div className="dark-overlay"></div>

      <div className="apply-container">
        <div className="apply-card">
          <div className="card-glow"></div>
          
          <button onClick={handleLogout} className="logout-btn-top">
            <FiLogOut /> Logout
          </button>
          
          <div className="apply-header">
            <div className="brand-logo">
              <img src="/logo.png" alt="Softerio Solutions" className="logo-icon-img" />
            </div>
            <div className="brand-name">Softerio Solutions</div>
            <h1>Apply Now</h1>
            <p>Join our team and build the future with us</p>
            
            <div className="progress-steps">
              <div className={`step ${step >= 1 ? 'active' : ''}`}>
                <span className="step-number">1</span>
                <span className="step-label">Personal</span>
              </div>
              <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
              <div className={`step ${step >= 2 ? 'active' : ''}`}>
                <span className="step-number">2</span>
                <span className="step-label">CV & Role</span>
              </div>
              <div className={`step-line ${step >= 3 ? 'active' : ''}`}></div>
              <div className={`step ${step >= 3 ? 'active' : ''}`}>
                <span className="step-number">3</span>
                <span className="step-label">Questions</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="apply-form">
            {step === 1 && (
              <div className="form-step">
                <h2>Personal Information</h2>
                
                <div className="input-group">
                  <label><FiUser /> Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Muhammad Ahmed"
                    required
                  />
                </div>

                <div className="input-row">
                  <div className="input-group">
                    <label><FiMail /> Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label><FiPhone /> Phone Number *</label>
                    <div className="phone-input-wrapper">
                      <div className="custom-country-select" ref={dropdownRef}>
                        <button 
                          type="button"
                          className="country-select-btn"
                          onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                        >
                          <span>{countryCode}</span>
                          <span className="dropdown-arrow">▼</span>
                        </button>
                        {showCountryDropdown && (
                          <div className="country-dropdown">
                            {countryCodes.map((c) => (
                              <div 
                                key={c.code} 
                                className={`country-option ${countryCode === c.code ? 'selected' : ''}`}
                                onClick={() => {
                                  setCountryCode(c.code);
                                  setShowCountryDropdown(false);
                                }}
                              >
                                <span className="country-flag">{c.flag}</span>
                                <span className="country-name">{c.country}</span>
                                <span className="country-code">{c.code}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="300 1234567"
                        required
                        className="phone-input"
                      />
                    </div>
                  </div>
                </div>

                <div className="input-group">
                  <label><FiMapPin /> City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Lahore, Pakistan"
                  />
                </div>

                <div className="input-row">
                  <div className="input-group">
                    <label><FiLinkedin /> LinkedIn Profile</label>
                    <input
                      type="url"
                      name="linkedinUrl"
                      value={formData.linkedinUrl}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/username"
                    />
                  </div>
                  <div className="input-group">
                    <label><FiGlobe /> Portfolio Website</label>
                    <input
                      type="url"
                      name="portfolioUrl"
                      value={formData.portfolioUrl}
                      onChange={handleChange}
                      placeholder="https://yourportfolio.com"
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-next" onClick={nextStep}>
                    Next Step →
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-step">
                <h2>CV & Professional Details</h2>

                <div className="cv-upload">
                  <label htmlFor="cv-input" className="upload-box">
                    <FiUpload className="upload-icon" />
                    {cvFile ? (
                      <div className="file-info">
                        <span className="file-name">{cvFile.name}</span>
                        <span className="file-size">({(cvFile.size / 1024).toFixed(1)} KB)</span>
                      </div>
                    ) : (
                      <>
                        <span className="upload-text">Upload Your CV *</span>
                        <span className="upload-hint">PDF or DOC (Max 5MB)</span>
                      </>
                    )}
                  </label>
                  <input
                    type="file"
                    id="cv-input"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                </div>

                <div className="input-group">
                  <label><FiBriefcase /> Position Applying For *</label>
                  <select name="position" value={formData.position} onChange={handleChange} required>
                    <option value="">Select Position</option>
                    <option value="Frontend Developer">Frontend Developer</option>
                    <option value="Backend Developer">Backend Developer</option>
                    <option value="Full Stack Developer">Full Stack Developer</option>
                    <option value="Mobile App Developer">Mobile App Developer</option>
                    <option value="UI/UX Designer">UI/UX Designer</option>
                    <option value="DevOps Engineer">DevOps Engineer</option>
                    <option value="QA Engineer">QA Engineer</option>
                    <option value="Project Manager">Project Manager</option>
                    <option value="Business Development">Business Development</option>
                    <option value="Internship">Internship</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="input-row">
                  <div className="input-group">
                    <label><FiClock /> Years of Experience *</label>
                    <select name="experience" value={formData.experience} onChange={handleChange} required>
                      <option value="">Select Experience</option>
                      <option value="Fresher">Fresher (0-1 year)</option>
                      <option value="1-2 years">1-2 years</option>
                      <option value="2-3 years">2-3 years</option>
                      <option value="3-5 years">3-5 years</option>
                      <option value="5-7 years">5-7 years</option>
                      <option value="7+ years">7+ years</option>
                    </select>
                  </div>
                  <div className="input-group">
                    <label><FiBriefcase /> Current Company</label>
                    <input
                      type="text"
                      name="currentCompany"
                      value={formData.currentCompany}
                      onChange={handleChange}
                      placeholder="Current or Last Company"
                    />
                  </div>
                </div>

                <div className="input-row">
                  <div className="input-group">
                    <label>💰 Expected Salary (PKR)</label>
                    <select name="expectedSalary" value={formData.expectedSalary} onChange={handleChange}>
                      <option value="">Select Range</option>
                      <option value="30k-50k">30,000 - 50,000</option>
                      <option value="50k-80k">50,000 - 80,000</option>
                      <option value="80k-120k">80,000 - 120,000</option>
                      <option value="120k-180k">120,000 - 180,000</option>
                      <option value="180k-250k">180,000 - 250,000</option>
                      <option value="250k+">250,000+</option>
                      <option value="Negotiable">Negotiable</option>
                    </select>
                  </div>
                  <div className="input-group">
                    <label>📅 Notice Period</label>
                    <select name="noticePeriod" value={formData.noticePeriod} onChange={handleChange}>
                      <option value="">Select Period</option>
                      <option value="Immediate">Immediate</option>
                      <option value="15 days">15 days</option>
                      <option value="1 month">1 month</option>
                      <option value="2 months">2 months</option>
                      <option value="3 months">3 months</option>
                    </select>
                  </div>
                </div>

                <div className="input-group">
                  <label><FiCode /> Key Skills</label>
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    placeholder="React, Node.js, MongoDB, Python, etc."
                  />
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-back" onClick={prevStep}>← Back</button>
                  <button type="button" className="btn-next" onClick={nextStep}>Next Step →</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="form-step">
                <h2>Tell Us About Yourself</h2>

                <div className="input-group">
                  <label>Why do you want to join Softerio Solutions? *</label>
                  <textarea
                    name="whyJoin"
                    value={formData.whyJoin}
                    onChange={handleChange}
                    placeholder="Tell us why you're interested in joining our team..."
                    rows="3"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>What are your major achievements or projects?</label>
                  <textarea
                    name="achievements"
                    value={formData.achievements}
                    onChange={handleChange}
                    placeholder="Describe your notable projects or achievements..."
                    rows="3"
                  />
                </div>

                <div className="input-row">
                  <div className="input-group">
                    <label>When can you start? *</label>
                    <select name="availability" value={formData.availability} onChange={handleChange} required>
                      <option value="">Select Availability</option>
                      <option value="Immediately">Immediately</option>
                      <option value="Within 1 week">Within 1 week</option>
                      <option value="Within 2 weeks">Within 2 weeks</option>
                      <option value="Within 1 month">Within 1 month</option>
                      <option value="After notice period">After notice period</option>
                    </select>
                  </div>
                  <div className="input-group">
                    <label>Work Preference</label>
                    <select name="workPreference" value={formData.workPreference} onChange={handleChange}>
                      <option value="">Select Preference</option>
                      <option value="On-site">On-site (Office)</option>
                      <option value="Remote">Remote</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div className="input-group">
                  <label>Are you willing to relocate if required?</label>
                  <select name="relocate" value={formData.relocate} onChange={handleChange}>
                    <option value="">Select Option</option>
                    <option value="Yes">Yes, I can relocate</option>
                    <option value="No">No, I prefer current location</option>
                    <option value="Maybe">Depends on the opportunity</option>
                  </select>
                </div>

                <div className="input-group">
                  <label>References (Optional)</label>
                  <textarea
                    name="references"
                    value={formData.references}
                    onChange={handleChange}
                    placeholder="Name, Position, Company, Contact (if any)"
                    rows="2"
                  />
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-back" onClick={prevStep}>← Back</button>
                  <button type="submit" className={`btn-submit ${loading ? 'loading' : ''}`} disabled={loading}>
                    {loading ? <span className="btn-loader"></span> : <><FiSend /> Submit Application</>}
                  </button>
                </div>
              </div>
            )}
          </form>

          <div className="apply-footer">
            <p>By submitting, you agree to our <a href="https://softeriosolutions.com/privacy">Privacy Policy</a></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Apply;
