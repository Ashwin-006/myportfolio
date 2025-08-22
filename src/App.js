import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [imageLoaded, setImageLoaded] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'about', label: 'About', icon: '👥' },
    { id: 'resume', label: 'Resume', icon: '📄' },
    { id: 'portfolio', label: 'Portfolio', icon: '🖥️' },
    { id: 'services', label: 'Services', icon: '⚙️' },
    { id: 'contact', label: 'Contact', icon: '✉️' }
  ];

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = (e) => {
    setImageLoaded(false);
    e.target.style.display = 'none';
    const fallback = e.target.nextSibling;
    if (fallback) {
      fallback.style.display = 'flex';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <div className="about-content">
            <div className="content-header">
              <h1>About</h1>
              <div className="underline"></div>
            </div>
            
            <div className="about-description">
              <p>
                I am a passionate and enthusiastic diploma student with a keen interest in web development, 
                programming, and digital technology. I enjoy learning new skills and am excited about 
                creating innovative solutions. I have basic knowledge of programming concepts and am 
                eager to gain practical experience in the field of computer science.
              </p>
            </div>

            <div className="about-section">
              <h2>Computer Science and Engineering Diploma Student</h2>
              
              <div className="personal-info">
                <div className="info-column">
                  <div className="info-item">
                    <span className="arrow">→</span>
                    <span><strong>Birthday:</strong> 20 Dec 2006</span>
                  </div>
                  <div className="info-item">
                    <span className="arrow">→</span>
                    <span><strong>Phone:</strong> +91 8762132045</span>
                  </div>
                  <div className="info-item">
                    <span className="arrow">→</span>
                    <span><strong>City:</strong> Mangluru,Karnataka, India</span>
                  </div>
                </div>
                
                <div className="info-column">
                  <div className="info-item">
                    <span className="arrow">→</span>
                    <span><strong>Age:</strong> 18</span>
                  </div>
                  <div className="info-item">
                    <span className="arrow">→</span>
                    <span><strong>Course:</strong> Diploma in Computer Science and Engineering</span>
                  </div>
                  <div className="info-item">
                    <span className="arrow">→</span>
                    <span><strong>Status:</strong> Student</span>
                  </div>
                </div>

                <div className="illustration">
                  <div className="cartoon-person">
                    <div className="person-avatar">👨‍💻</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-section">
              <h2>Academic Goals</h2>
              <div className="underline"></div>
              <p>
                My academic journey focuses on mastering programming fundamentals, web development 
                technologies, and software engineering principles. I am committed to learning and 
                developing practical skills that will prepare me for a successful career in technology.
              </p>
            </div>
          </div>
        );
      
      case 'home':
        return (
          <div className="home-content">
            <h1>Welcome to My Portfolio</h1>
            <p>I'm Ashwin, a passionate developer and designer</p>
          </div>
        );
      
      case 'resume':
        return (
          <div className="resume-content">
            <h1>Resume</h1>
            <p>My professional experience and qualifications</p>
          </div>
        );
      
      case 'portfolio':
        return (
          <div className="portfolio-content">
            <h1>Portfolio</h1>
            <p>My latest projects and work</p>
          </div>
        );
      
      case 'services':
        return (
          <div className="services-content">
            <h1>Services</h1>
            <p>What I can do for you</p>
          </div>
        );
      
      case 'contact':
        return (
          <div className="contact-content">
            <h1>Contact</h1>
            <p>Get in touch with me</p>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="App">
      <div className="sidebar">
        {/* Profile Section */}
        <div className="profile-section">
          <div className="profile-picture">
            <img 
              src="image.png" 
              alt="Ashwin"
              onLoad={handleImageLoad}
              onError={handleImageError}
              style={{ 
                opacity: imageLoaded ? 1 : 0.7,
                filter: imageLoaded ? 'none' : 'brightness(1.2) contrast(1.1)'
              }}
            />
            <div className="profile-fallback">
              <span>Ashwin</span>
            </div>
          </div>
          <h2 className="profile-name">Ashwin</h2>
        </div>

        {/* Social Media Icons */}
        <div className="social-icons">
          <a href="#" className="social-icon">
            <i className="fa-brands fa-twitter"></i>
          </a>
          <a href="#" className="social-icon">
            <i className="fa-brands fa-facebook-f"></i>
          </a>
          <a href="#" className="social-icon">
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a href="#" className="social-icon">
            <i className="fa-brands fa-github"></i>
          </a>
          <a href="#" className="social-icon">
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
        </div>

        {/* Navigation Menu */}
        <nav className="navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <span className="footer-text">Designed by </span>
          <span className="footer-name">Ashwin</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        {renderContent()}
      </div>

      {/* Scroll to Top Button */}
      <button className="scroll-top">
        <i className="fa-solid fa-arrow-up"></i>
      </button>
    </div>
  );
}

export default App;
