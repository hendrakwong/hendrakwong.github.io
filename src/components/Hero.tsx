import React from 'react';
import { Github, Linkedin, Rss } from 'lucide-react';
import ProfileImage from './ProfileImage';

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="pt-24 pb-16 md:pt-32 md:pb-24 min-h-screen flex items-center bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="md:w-1/3 flex justify-center">
            <ProfileImage />
          </div>
          
          <div className="md:w-2/3 text-center md:text-left">
            <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-3">
              Engineering Manager · Senior EM · Staff+
            </p>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
              Building resilient platforms, high-performing teams, and scalable engineering systems.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              15+ years in software engineering and 7+ years leading distributed teams across workforce management, background checks, compliance, enterprise IAM, and life sciences automation.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-2.5 mb-7">
              <span className="px-3 py-1 text-xs md:text-sm font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200">
                9,400+ Orgs · 500K+ Identities
              </span>
              <span className="px-3 py-1 text-xs md:text-sm font-medium rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">
                $120M+ Revenue Migrated
              </span>
              <span className="px-3 py-1 text-xs md:text-sm font-medium rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200">
                80% Faster Onboarding
              </span>
            </div>
            
            <div className="flex justify-center md:justify-start space-x-6 mb-8">
              <a 
                href="https://www.linkedin.com/in/hendrawong" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={28} />
              </a>
              <a 
                href="https://github.com/hendrakwong" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={28} />
              </a>
              <a 
                href="https://techblog.hendrawong.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                aria-label="Tech Blog"
              >
                <Rss size={28} />
              </a>
            </div>
            
            <div className="flex justify-center md:justify-start">
              <a 
                href="#contact" 
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-md transition-colors shadow-md"
              >
                Get In Touch
              </a>
              <a 
                href="#about" 
                className="ml-4 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-medium py-3 px-6 rounded-md border border-gray-300 dark:border-gray-600 transition-colors shadow-sm"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;