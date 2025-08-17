import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const slogans = [
    "Software Developer",
    "Java Developer",
    "AI Engineer",
    "Full Stack Developer"
  ];

  const [currentSlogan, setCurrentSlogan] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Function to type out text character by character
  const typeText = (text, onComplete) => {
    let index = 0;
    setDisplayText('');
    
    const typeInterval = setInterval(() => {
      if (index < text.length) {
        setDisplayText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typeInterval);
        onComplete();
      }
    }, 100); // Speed of typing (100ms per character)
  };

  useEffect(() => {
    if (!isTyping) {
      setIsTyping(true);
      const currentText = slogans[currentSlogan];
      
      typeText(currentText, () => {
        // Wait for 2 seconds after typing is complete, then move to next slogan
        setTimeout(() => {
          setIsTyping(false);
          setCurrentSlogan((prev) => (prev + 1) % slogans.length);
        }, 2000);
      });
    }
  }, [currentSlogan, isTyping]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <nav className="nav container">
          <div className="logo">Arush Verma</div>
          <ul className="nav-links">
            <li><a href="#home" onClick={() => scrollToSection('home')}>Home</a></li>
            <li><a href="#about" onClick={() => scrollToSection('about')}>About</a></li>
            <li><a href="#skills" onClick={() => scrollToSection('skills')}>Tech Stack</a></li>
            <li><a href="#education" onClick={() => scrollToSection('education')}>Education</a></li>
            <li><a href="#achievements" onClick={() => scrollToSection('achievements')}>Achievements</a></li>
            <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="title-slogan-row">
                <h1>I'm a {displayText}{!isTyping && <span className="cursor">|</span>}</h1>
              </div>
              <p>
                I am an aspiring developer dedicated to pushing the boundaries of innovation. 
                Through this portfolio, I invite you to explore my journey, projects, and the 
                fusion of creativity and code that drives my work.
              </p>
              <a href="#skills" className="cta-button" onClick={() => scrollToSection('skills')}>
                View My Skills
              </a>
            </div>
            <div className="hero-image">
              <div className="profile-image">
                <img 
                  src="./WhatsApp Image 2025-08-17 at 09.40.31_4bbb0e68 (1).jpg" 
                  alt="Arush Verma - Software Developer"
                  className="profile-photo"
                  onError={(e) => {
                    console.log('Image failed to load:', e.target.src);
                    e.target.style.display = 'none';
                    if (e.target.nextSibling) {
                      e.target.nextSibling.style.display = 'flex';
                    }
                  }}
                />
                <div 
                  className="profile-placeholder"
                  style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(135deg, #64ffda, #00bcd4)',
                    borderRadius: '20px',
                    display: 'none',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    color: '#0a0a0a',
                    fontWeight: 'bold',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  AV
                </div>
              </div>
              <div className="social-links">
                <a href="https://linkedin.com" className="social-icon" target="_blank" rel="noopener noreferrer">
                  in
                </a>
                <a href="https://github.com" className="social-icon" target="_blank" rel="noopener noreferrer">
                  GH
                </a>
                <a href="mailto:arushverma1392005@gmail.com" className="social-icon">
                  @
                </a>
                <a href="#" className="social-icon">
                  CV
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">About</h2>
          <div className="about-content">
            <p className="about-text">
              Welcome folks! I'm Arush Verma, a Computer Science and Engineering student at 
              Chitkara University Rajpura (Expected Graduation: 2027) with a CGPA of 8.6/10. 
              I specialize in data structures, algorithms, and full-stack development using 
              frameworks like React, Node.js, and various modern technologies. My passion lies 
              in creating innovative solutions and exploring the latest advancements in AI and 
              machine learning.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="container">
          <h2 className="section-title">Tech Stack</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Languages</h3>
              <ul className="skill-list">
                <li>Python</li>
                <li>Java</li>
                <li>JavaScript</li>
                <li>C</li>
                <li>SQL</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>Development</h3>
              <ul className="skill-list">
                <li>ReactJS</li>
                <li>NodeJS</li>
                <li>Tailwind CSS</li>
                <li>HTML & CSS</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>Database Systems</h3>
              <ul className="skill-list">
                <li>MongoDB</li>
                <li>MySQL</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>Utilities</h3>
              <ul className="skill-list">
                <li>Git & GitHub</li>
                <li>VS Code</li>
                <li>Linux</li>
                <li>JupyterHub</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>AI & ML Technologies</h3>
              <ul className="skill-list">
                <li>Langchain</li>
                <li>Autogen</li>
                <li>FAISS</li>
                <li>Pinecone DB</li>
                <li>LlamaIndex</li>
                <li>Crew AI</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>Data Science</h3>
              <ul className="skill-list">
                <li>NumPy</li>
                <li>Pandas</li>
                <li>Scikit-Learn</li>
                <li>Matplotlib</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section">
        <div className="container">
          <h2 className="section-title">Education</h2>
          <div className="education-item">
            <div className="education-header">
              <h3 className="education-title">Chitkara University Rajpura</h3>
              <span className="education-year">Expected 2027</span>
            </div>
            <p className="education-details">
              Bachelor of Technology in Computer Science and Engineering<br/>
              CGPA: 8.6/10<br/>
              Location: Rajpura, Punjab
            </p>
          </div>
          <div className="education-item">
            <div className="education-header">
              <h3 className="education-title">Delhi Public School, Dhuri</h3>
              <span className="education-year">2023</span>
            </div>
            <p className="education-details">
              Class 12 - PCM (Physics, Chemistry, Mathematics)<br/>
              Percentage: 76%<br/>
              Location: Dhuri, Punjab
            </p>
          </div>
        </div>
      </section>

      {/* Relevant Courses Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Relevant Courses</h2>
          <div className="about-content">
            <p className="about-text">
              <strong>Completed:</strong> Operating System, Computer Architecture, DBMS, 
              Maths for Computing, Machine Learning, Data Structure and Algorithms, 
              Probability Statistics and Stochastic Processes.
            </p>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="section">
        <div className="container">
          <h2 className="section-title">Achievements</h2>
          <ul className="achievements-list">
            <li>Solved 150+ problems on LeetCode</li>
          </ul>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">Contact</h2>
          <div className="contact-info">
            <div className="contact-item">
              <h3>Phone</h3>
              <a href="tel:+916284160174">(+91) 6284160174</a>
            </div>
            <div className="contact-item">
              <h3>Email</h3>
              <a href="mailto:arushverma1392005@gmail.com" className="email-link">arushverma1392005@gmail.com</a>
            </div>
            <div className="contact-item">
              <h3>GitHub</h3>
              <a href="https://github.com/arush0131" target="_blank" rel="noopener noreferrer">arush0131</a>
            </div>
            <div className="contact-item">
              <h3>Website</h3>
              <a href="#home">Portfolio</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
