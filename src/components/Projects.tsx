import React, { useState } from 'react';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Projects = () => {
  const { t } = useLanguage();
  const [currentProject, setCurrentProject] = useState(0);

  const projects = [
    {
      title: t('projects.project1.title'),
      description: t('projects.project1.description'),
      image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg',
      tags: ['Selenium', 'Python', 'Pytest', 'Page Object Model'],
      demoUrl: '#',
      codeUrl: '#'
    },
    {
      title: t('projects.project2.title'),
      description: t('projects.project2.description'),
      image: 'https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg',
      tags: ['REST API', 'Python', 'Requests', 'JSON Schema'],
      demoUrl: '#',
      codeUrl: '#'
    },
    {
      title: t('projects.project3.title'),
      description: t('projects.project3.description'),
      image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpg',
      tags: ['JMeter', 'Performance', 'Load Testing', 'Reports'],
      demoUrl: '#',
      codeUrl: '#'
    }
  ];

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('projects.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('projects.subtitle')}
          </p>
        </div>

        <div className="relative">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-2xl">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img
                    src={projects[currentProject].image}
                    alt={projects[currentProject].title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        {projects[currentProject].title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6">
                        {projects[currentProject].description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-8">
                        {projects[currentProject].tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex space-x-4">
                      <a
                        href={projects[currentProject].demoUrl}
                        className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        {t('projects.viewDemo')}
                      </a>
                      <a
                        href={projects[currentProject].codeUrl}
                        className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
                      >
                        <Github className="h-4 w-4" />
                        {t('projects.viewCode')}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prevProject}
                className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <div className="flex space-x-2">
                {projects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentProject(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentProject
                        ? 'bg-purple-600'
                        : 'bg-gray-300 dark:bg-gray-600 hover:bg-purple-400'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextProject}
                className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;