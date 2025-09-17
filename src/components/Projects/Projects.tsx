import React from 'react';
import './Projects.css';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with Django REST API and React frontend. Features include user authentication, product catalog, shopping cart, and payment integration.',
      technologies: ['React', 'Django', 'PostgreSQL', 'Stripe'],
      image: '🛒',
      github: '#',
      demo: '#'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates. Built with React and Django, featuring drag-and-drop functionality and team collaboration tools.',
      technologies: ['React', 'Django', 'WebSockets', 'Redis'],
      image: '📋',
      github: '#',
      demo: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Interactive weather dashboard with location-based forecasts, charts, and historical data. Responsive design with beautiful data visualizations.',
      technologies: ['React', 'TypeScript', 'Chart.js', 'Weather API'],
      image: '🌤️',
      github: '#',
      demo: '#'
    },
    {
      title: 'Blog Platform',
      description: 'Modern blog platform with content management system, user authentication, and SEO optimization. Features rich text editor and comment system.',
      technologies: ['Django', 'React', 'PostgreSQL', 'AWS'],
      image: '📝',
      github: '#',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="project-image">
                <span className="project-emoji">{project.image}</span>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                <div className="project-links">
                  <a href={project.github} className="project-link">
                    <span>GitHub</span>
                    <span className="link-icon">📂</span>
                  </a>
                  <a href={project.demo} className="project-link">
                    <span>Live Demo</span>
                    <span className="link-icon">🚀</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;