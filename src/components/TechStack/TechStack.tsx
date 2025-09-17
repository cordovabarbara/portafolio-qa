import React from 'react';
import './TechStack.css';

const TechStack: React.FC = () => {
  const frontendTechs = [
    { name: 'React', icon: '⚛️', level: 90 },
    { name: 'JavaScript', icon: '🟨', level: 95 },
    { name: 'TypeScript', icon: '🔷', level: 85 },
    { name: 'HTML5', icon: '🌐', level: 95 },
    { name: 'CSS3', icon: '🎨', level: 90 },
    { name: 'Tailwind CSS', icon: '💨', level: 85 }
  ];

  const backendTechs = [
    { name: 'Django', icon: '🐍', level: 90 },
    { name: 'Python', icon: '🐍', level: 95 },
    { name: 'Node.js', icon: '🟢', level: 80 },
    { name: 'PostgreSQL', icon: '🐘', level: 85 },
    { name: 'REST APIs', icon: '🔗', level: 90 },
    { name: 'Git', icon: '📝', level: 85 }
  ];

  return (
    <section id="tech" className="tech-stack section">
      <div className="container">
        <h2 className="section-title">Technical Stack</h2>
        
        <div className="tech-content">
          <div className="tech-category">
            <h3 className="category-title">
              <span className="category-icon">🎨</span>
              Frontend
            </h3>
            <div className="tech-grid">
              {frontendTechs.map((tech, index) => (
                <div key={index} className="tech-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="tech-header">
                    <span className="tech-icon">{tech.icon}</span>
                    <span className="tech-name">{tech.name}</span>
                  </div>
                  <div className="tech-progress">
                    <div 
                      className="progress-bar" 
                      style={{ width: `${tech.level}%` }}
                    ></div>
                  </div>
                  <span className="tech-level">{tech.level}%</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="tech-category">
            <h3 className="category-title">
              <span className="category-icon">⚙️</span>
              Backend
            </h3>
            <div className="tech-grid">
              {backendTechs.map((tech, index) => (
                <div key={index} className="tech-item" style={{ animationDelay: `${(index + 6) * 0.1}s` }}>
                  <div className="tech-header">
                    <span className="tech-icon">{tech.icon}</span>
                    <span className="tech-name">{tech.name}</span>
                  </div>
                  <div className="tech-progress">
                    <div 
                      className="progress-bar" 
                      style={{ width: `${tech.level}%` }}
                    ></div>
                  </div>
                  <span className="tech-level">{tech.level}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;