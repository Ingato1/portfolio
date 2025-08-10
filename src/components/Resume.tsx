import React from 'react';
import Skills from './Skills';
import Education from './Education';
import Experience from './Experience';

const Resume: React.FC = () => {
  return (
    <section id="resume" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Resume
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A comprehensive overview of my professional journey, technical expertise, and educational background.
          </p>
        </div>

        <Skills />
        <Education />
        <Experience />
      </div>
    </section>
  );
};

export default Resume;