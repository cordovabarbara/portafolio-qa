import React from 'react';
import { Calendar } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Certifications = () => {
  const { t } = useLanguage();

  const certifications = [
    {
      title: 'ISTQB Foundation Level',
      institution: 'ISTQB',
      date: '2023',
      logo: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg',
      description: 'Software Testing Foundation Certificate'
    },
    {
      title: 'Python for Test Automation',
      institution: 'Udemy',
      date: '2023',
      logo: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
      description: 'Complete Python automation testing course'
    },
    {
      title: 'Selenium WebDriver with Python',
      institution: 'Test Automation University',
      date: '2022',
      logo: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg',
      description: 'Advanced Selenium automation techniques'
    },
    {
      title: 'API Testing with Postman',
      institution: 'Postman Academy',
      date: '2022',
      logo: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg',
      description: 'Complete API testing and automation'
    },
    {
      title: 'Agile Testing Certification',
      institution: 'Agile Alliance',
      date: '2021',
      logo: 'https://images.pexels.com/photos/1181469/pexels-photo-1181469.jpeg',
      description: 'Agile testing methodologies and practices'
    },
    {
      title: 'Performance Testing with JMeter',
      institution: 'LoadRunner University',
      date: '2021',
      logo: 'https://images.pexels.com/photos/1181325/pexels-photo-1181325.jpeg',
      description: 'Load and performance testing expertise'
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('certifications.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('certifications.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow group hover:scale-105 transform duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900 dark:to-purple-800 rounded-lg flex items-center justify-center mr-4">
                  <img
                    src={cert.logo}
                    alt={cert.institution}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-purple-600 dark:text-purple-400 font-medium">
                    {cert.institution}
                  </p>
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {cert.description}
              </p>
              
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <Calendar className="h-4 w-4 mr-2" />
                {cert.date}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;