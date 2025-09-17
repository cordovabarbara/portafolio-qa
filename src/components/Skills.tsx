import { useLanguage } from '../contexts/LanguageContext';
import selenium from '../image/selenium.svg';
import python from '../image/python.svg';
import pytest from '../image/pytest.svg';
import postman from '../image/postman.svg'
import insomnia from '../image/insomnia.svg'
import postgresql from '../image/postgresql.svg'
import git from '../image/git.svg'
import jira from '../image/jira.svg'
import jenkins from '../image/jenkins.svg'
import docker from '../image/docker.svg'
import github from '../image/github-actions.svg'


const Skills = () => {
  const { t } = useLanguage();

  const skillCategories = [
    {
      title: 'Automation Testing',
      skills: [
        { name: 'Selenium', icon: selenium, color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' },
        { name: 'Python', icon: python, color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
        { name: 'Pytest', icon: pytest, color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' },
      ]
    },
    {
      title: 'API Testing',
      skills: [
        { name: 'Postman', icon: postman, color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' },
        { name: 'Insomnia REST', icon: insomnia, color: 'bg-purple-300 text-purple-600 dark:bg-purple-900/30 dark:text-pruple-100' },
      ]
    },
    {
      title: 'Databases & Tools',
      skills: [
        { name: 'PosgressSQL', icon:postgresql, color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
        { name: 'Git', icon: git, color: 'bg-orange-100 text-orange-800 dark:bg-orange-800/30 dark:text-orange-400' },
        { name: 'Jira', icon: jira, color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' }
      ]
    },
    {
      title: 'Performance & CI/CD',
      skills: [
        { name: 'Jenkins', icon: jenkins, color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' },
        { name: 'Docker', icon: docker, color: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400' },
        { name: 'GitHub Actions',icon: github, color: 'bg-gray-100 text-gray-800 dark:bg-gray-800/30 dark:text-gray-400' }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('skills.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('skills.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-transform hover:scale-105 ${skill.color}`}
                  >
                    {skill.icon && (
                      <img src={skill.icon} alt={skill.name} className="w-8 h-10" />
                    )}
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
