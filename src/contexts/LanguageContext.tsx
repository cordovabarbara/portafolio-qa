import React, { createContext, useContext, useState } from 'react';

interface LanguageContextType {
  language: 'es' | 'en';
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  es: {
    nav: {
      about: 'Sobre Mí',
      skills: 'Habilidades',
      projects: 'Proyectos',
      certifications: 'Certificaciones',
      contact: 'Contacto'
    },
    hero: {
      greeting: 'Hola, Soy',
      title: 'Barbara',
      subtitle: 'QA Automation Engineer',
      description: 'Automatizo la calidad',
      downloadCV: 'Descargar CV',
      letsTalk: 'Conversemos'
    },
    about: {
      title: 'Sobre Mí',
      pre: 'Soy',
      name: 'Barbara Córdova',
      description: 'QA Automation Engineer con experiencia en Full Stack Development, lo que me permite abordar las pruebas con una visión completa del ciclo de vida del software. Especializada en pruebas automatizadas, validación de APIs y aseguramiento de entrega de software de alta calidad.',
      automationExpert: 'Experta en Automatización',
      automationDesc: 'Experiencia con Selenium, Python, Pytest y pipelines de CI/CD',
      qualityDriven: 'Enfocada en Calidad',
      qualityDesc: 'Centrada en pruebas funcionales, de regresión, smoke y APIs',
      continuousLearner: 'Aprendizaje Continuo',
      learnerDesc: 'Siempre explorando nuevas herramientas de QA y mejores prácticas'
    },
    skills: {
      title: 'Habilidades Técnicas',
      subtitle: 'Herramientas y tecnologías que domino para automatización y testing'
    },
    projects: {
      title: 'Proyectos',
      subtitle: 'Frameworks y proyectos de testing aplicados que validan mi trayectoria en QA',
      viewDemo: 'Ver Demo',
      viewCode: 'Ver Código',
      project1: {
        title: 'Framework Selenium WebDriver',
        description: 'Framework robusto de automatización web con Page Object Model, reportes HTML y integración CI/CD.'
      },
      project2: {
        title: 'Suite de Testing API REST',
        description: 'Colección completa de pruebas automatizadas para APIs usando Pytest y requests, con validaciones de esquemas JSON.'
      },
      project3: {
        title: 'Testing de Performance',
        description: 'Implementación de pruebas de carga y stress usando JMeter con métricas detalladas y reportes automatizados.'
      }
    },
    certifications: {
      title: 'Certificaciones',
      subtitle: 'Formación continua y validación de competencias en QA'
    },
    contact: {
      title: 'Contacto',
      subtitle: '¿Listo para mejorar la calidad de tu software? ¡Conversemos!',
      name: 'Nombre',
      email: 'Email',
      message: 'Mensaje',
      send: 'Enviar Mensaje',
      sending: 'Enviando...'
    }
  },
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      certifications: 'Certifications',
      contact: 'Contact'
    },
    hero: {
      greeting: "Hi, I'm",
      title: 'Barbara',
      subtitle: 'QA Automation Engineer',
      description: 'I automate quality',
      downloadCV: 'Download CV',
      letsTalk: "Let's Talk"
    },
    about: {
      title: 'About Me',
      pre:"I'm",
      name: 'Barbara Córdova',
      description: 'QA Automation Engineer with Full Stack Developer background, which allows me to approach testing with a complete vision of the software lifecycle. Skilled in automated testing, API validation, and ensuring high-quality software delivery.',
      automationExpert: 'Automation Expert',
      automationDesc: 'Experience with Selenium, Python, Pytest, and CI/CD pipelines',
      qualityDriven: 'Quality Driven',
      qualityDesc: 'Focused on functional, regression, smoke, and API testing',
      continuousLearner: 'Continuous Learner',
      learnerDesc: 'Always exploring new QA tools and best practices'
    },
    skills: {
      title: 'Technical Skills',
      subtitle: 'Tools and technologies I master for automation and testing'
    },
    projects: {
      title: 'Projects',
      subtitle: 'Examples of automation frameworks and testing projects',
      viewDemo: 'View Demo',
      viewCode: 'View Code',
      project1: {
        title: 'Selenium WebDriver Framework',
        description: 'Robust web automation framework with Page Object Model, HTML reports, and CI/CD integration.'
      },
      project2: {
        title: 'REST API Testing Suite',
        description: 'Complete automated test collection for APIs using Pytest and requests, with JSON schema validations.'
      },
      project3: {
        title: 'Performance Testing',
        description: 'Load and stress testing implementation using JMeter with detailed metrics and automated reports.'
      }
    },
    certifications: {
      title: 'Certifications',
      subtitle: 'Continuous training and QA competency validation'
    },
    contact: {
      title: 'Contact',
      subtitle: 'Ready to improve your software quality? Let\'s talk!',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message',
      sending: 'Sending...'
    }
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'es' | 'en'>('es');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'es' ? 'en' : 'es');
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};