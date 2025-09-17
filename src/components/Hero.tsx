
import { Download, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import imagen from '../image/imagen2.png'

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-purple-800 dark:from-purple-800 dark:to-purple-900 text-white pt-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-12">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 mt-12">{t('hero.greeting')}{" "}
            <span className="text-yellow-400">{t('hero.title')}</span> — {t('hero.subtitle')}
          </h1>
          <p className="text-xl sm:text-2xl mb-8 text-purple-100">
            {t('hero.description')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-yellow-300 transition-colors inline-flex items-center justify-center gap-2">
              <Download className="h-5 w-5" />
              {t('hero.downloadCV')}
            </button>
            <button className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-yellow-300 transition-colors inline-flex items-center justify-center gap-2">
              <MessageCircle className="h-5 w-5" />
              {t('hero.letsTalk')}
            </button>
          </div>
        </div>

        <div className="relative mb-12">
          <div className="w-64 h-64 sm:w-80 sm:h-80 mx-auto rounded-full overflow-hidden border-8 border-white/20 shadow-2xl">
            <img 
              src={imagen}
              alt="Barbara Córdova"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;