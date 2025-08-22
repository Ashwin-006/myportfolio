import React, { useEffect, useRef, useState } from 'react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('about');
  const imgRef = useRef(null);
  const ENABLE_DYNAMIC_THEME = false; // keep sidebar sky blue

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'about', label: 'About', icon: '👥' },
    { id: 'resume', label: 'Resume', icon: '📄' },
    { id: 'portfolio', label: 'Portfolio', icon: '🖥️' },
    { id: 'services', label: 'Services', icon: '⚙️' },
    { id: 'contact', label: 'Contact', icon: '✉️' }
  ];

  // --- Dynamic theme helpers ---
  const clamp = (num, min, max) => Math.min(Math.max(num, min), max);

  const rgbToHsl = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    if (max === min) { h = s = 0; } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 1); break;
        case g: h = (b - r) / d + 3; break;
        default: h = (r - g) / d + 5; break;
      }
      h /= 6;
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
  };

  const hslToCss = ({ h, s, l }) => `hsl(${Math.round(h)} ${Math.round(s)}% ${Math.round(l)}%)`;

  const darken = (hsl, amount) => ({ ...hsl, l: clamp(hsl.l - amount, 0, 100) });
  const saturate = (hsl, amount) => ({ ...hsl, s: clamp(hsl.s + amount, 0, 100) });

  const applyAccent = (rgb) => {
    if (!ENABLE_DYNAMIC_THEME) return; // keep fixed sky blue theme
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const strong = darken(saturate(hsl, 5), 12);
    const sidebarStart = darken(hsl, 55);
    const sidebarMid = darken(hsl, 48);
    const sidebarEnd = darken(hsl, 55);

    const root = document.documentElement;
    root.style.setProperty('--accent', hslToCss(hsl));
    root.style.setProperty('--accent-strong', hslToCss(strong));
    root.style.setProperty('--sidebar-start', hslToCss(sidebarStart));
    root.style.setProperty('--sidebar-mid', hslToCss(sidebarMid));
    root.style.setProperty('--sidebar-end', hslToCss(sidebarEnd));
  };

  const extractDominantColor = (imageEl) => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const size = 50;
      canvas.width = size; canvas.height = size;
      ctx.drawImage(imageEl, 0, 0, size, size);
      const { data } = ctx.getImageData(0, 0, size, size);
      let r = 0, g = 0, b = 0, count = 0;
      for (let i = 0; i < data.length; i += 4 * 5) { // sample every 5px
        const alpha = data[i + 3];
        if (alpha < 128) continue;
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        count++;
      }
      if (count === 0) return null;
      return { r: Math.round(r / count), g: Math.round(g / count), b: Math.round(b / count) };
    } catch (_) {
      return null;
    }
  };

  const handleImageLoad = (e) => {
    if (!ENABLE_DYNAMIC_THEME) return;
    const rgb = extractDominantColor(e.target);
    if (rgb) applyAccent(rgb);
  };

  useEffect(() => {
    if (!ENABLE_DYNAMIC_THEME) return;
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      const rgb = extractDominantColor(img);
      if (rgb) applyAccent(rgb);
    }
  }, []);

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
                I am a creative and quick-thinking individual with experience in online communication, 
                relationship-building, system design, web development, and digital marketing. 
                I have over two years of industry experience and four years of freelance experience, 
                with a Bachelor's degree in computer science.
              </p>
            </div>

            <div className="about-section">
              <h2>Web Developer & Mobile Developer</h2>
              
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
                    <span><strong>Degree:</strong> Diploma in Computer Science and Engineering</span>
                  </div>
                  <div className="info-item">
                    <span className="arrow">→</span>
                    <span><strong>Freelance:</strong> Available</span>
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
              <h2>Freelance Career</h2>
              <div className="underline"></div>
              <p>
                My freelancing journey has been focused on web and mobile applications, 
                marketing materials, and design projects. I am dedicated and committed 
                to excellence in every project I undertake.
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
              ref={imgRef}
              src="image.png" 
              alt="Ashwin"
              onLoad={handleImageLoad}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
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
