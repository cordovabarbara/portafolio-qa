import React from 'react';
import { Download, MessageCircle, Code, Zap, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 dark:from-purple-800 dark:via-purple-900 dark:to-black text-white pt-14 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-400/5 to-yellow-400/5 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-yellow-400 font-mono text-sm">
                <Code className="h-4 w-4" />
                <span className="animate-pulse">QA_Automation_Engineer.py</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Hi, I'm{' '}
                <span className="text-yellow-400 relative">
                  {t('hero.title')}
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-transparent animate-pulse"></div>
                </span>
              </h1>
              
              <div className="text-xl sm:text-2xl text-purple-100 font-light">
                <span className="font-mono text-yellow-400">&gt;</span> {t('hero.subtitle')}
              </div>
              
              <p className="text-lg text-purple-200 max-w-lg">
                {t('hero.description')}
              </p>
            </div>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-3">
              {['Selenium', 'Python', 'Pytest', 'API Testing'].map((tech, index) => (
                <div
                  key={tech}
                  className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-sm font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {tech}
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-yellow-400 text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-all duration-300 inline-flex items-center justify-center gap-3 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/25">
                <Download className="h-5 w-5 group-hover:animate-bounce" />
                {t('hero.downloadCV')}
              </button>
              <button className="group border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 hover:text-gray-900 transition-all duration-300 inline-flex items-center justify-center gap-3 hover:scale-105">
                <MessageCircle className="h-5 w-5 group-hover:animate-pulse" />
                {t('hero.letsTalk')}
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">5+</div>
                <div className="text-sm text-purple-200">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">100+</div>
                <div className="text-sm text-purple-200">Tests Automated</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">50+</div>
                <div className="text-sm text-purple-200">Bugs Found</div>
              </div>
            </div>
          </div>

          {/* Right side - Image with futuristic effects */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute inset-0 w-80 h-80 rounded-full bg-gradient-to-r from-yellow-400/20 to-purple-400/20 blur-xl animate-pulse"></div>
              
              {/* Rotating border */}
              <div className="absolute inset-4 w-72 h-72 rounded-full border-2 border-gradient-to-r from-yellow-400 to-purple-400 animate-spin-slow opacity-50"></div>
              
              {/* Inner rotating elements */}
              <div className="absolute inset-8 w-64 h-64 rounded-full border border-yellow-400/30 animate-reverse-spin opacity-60"></div>
              
              {/* Main image container */}
              <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-yellow-400/20"></div>
                <img 
                  src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg" 
                  alt="Barbara Córdova"
                  className="w-full h-full object-cover relative z-10"
                />
                
                {/* Overlay effects */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 to-transparent z-20"></div>
              </div>

              {/* Floating icons */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-yellow-400/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-float">
                <Zap className="h-6 w-6 text-yellow-400" />
              </div>
              <div className="absolute bottom-4 left-4 w-12 h-12 bg-purple-400/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <Shield className="h-6 w-6 text-purple-400" />
              </div>
              <div className="absolute top-1/2 -right-6 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center animate-float" style={{ animationDelay: '2s' }}>
                <Code className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-gray-900 to-transparent"></div>
    </section>
  );
};

export default Hero;