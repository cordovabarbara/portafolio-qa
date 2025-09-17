
import { Code2, Search, BookOpen } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: Code2,
      title: t('about.automationExpert'),
      description: t('about.automationDesc')
    },
    {
      icon: Search,
      title: t('about.qualityDriven'),
      description: t('about.qualityDesc')
    },
    {
      icon: BookOpen,
      title: t('about.continuousLearner'),
      description: t('about.learnerDesc')
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('about.title')}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('about.pre')}{" "}
              <span className="text-yellow-400">{t('about.name')}</span>
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              {t('about.description')}
            </p>

            <div className="space-y-6">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 p-6 rounded-xl border-2 border-yellow-200 dark:border-yellow-600/30 bg-yellow-50 dark:bg-yellow-900/20">
                  <div className="flex-shrink-0">
                    <item.icon className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-gray-900 rounded-lg p-6 font-mono text-sm">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-400 ml-4">barbara.py</span>
              </div>
              <div className="text-white">
                <div className="text-blue-400">class <span className="text-yellow-400">QAAutomationEngineer</span>:</div>
                <div className="ml-4 text-blue-400">def <span className="text-yellow-400">__init__</span>(self):</div>
                <div className="ml-8">self.name = <span className="text-green-400">"Barbara"</span></div>
                <div className="ml-8">self.focus = <span className="text-green-400">"QA Automation"</span></div>
                <div className="ml-8">self.goal = <span className="text-green-400">"Efficiency & Quality"</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;