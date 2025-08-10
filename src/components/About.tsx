import React from 'react';
import { FaDownload, FaEnvelope, FaMapMarkerAlt, FaGraduationCap, FaBriefcase } from 'react-icons/fa';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-8 border-white dark:border-gray-700 shadow-2xl">
                <img
                  src="/assets/port.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-full shadow-lg">
                <FaGraduationCap size={24} />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Whitney Ingato
              </span>
            </h1>
            
            <h2 className="text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 mb-6">
              Full Stack Web Developer
            </h2>

            <div className="flex items-center justify-center lg:justify-start mb-6 text-gray-600 dark:text-gray-400">
              <FaMapMarkerAlt className="mr-2" />
              Kutus, Kirinyaga, Kenya
            </div>

            <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300 mb-8">
              <p>
                I'm a passionate frontend developer with over 2 years of experience creating 
                beautiful, responsive, and user-friendly web applications. I specialize in 
                React, TypeScript, and modern web technologies.
              </p>
              <p>
                My journey in software development started with a curiosity about how things 
                work on the web. Since then, I've honed my skills in both frontend and backend
                development, allowing me to build full-stack applications that are not only functional
                but also visually appealing.
              </p>
              <p>
                When I'm not coding, you can find me exploring new coffee shops, hiking in 
                the Bay Area, or contributing to open-source projects.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-md">
                <div className="flex items-center mb-2">
                  <FaBriefcase className="text-blue-600 mr-2" />
                  <span className="font-semibold text-gray-900 dark:text-white">Experience</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">1+ Years</p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-md">
                <div className="flex items-center mb-2">
                  <FaGraduationCap className="text-blue-600 mr-2" />
                  <span className="font-semibold text-gray-900 dark:text-white">Education</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">BSc. Software Engineering</p>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="/assets/CV.pdf"
                download
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center"
              >
                <FaDownload className="mr-2" />
                Download Resume
              </a>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white dark:bg-gray-700 text-gray-900 dark:text-white border-2 border-gray-300 dark:border-gray-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center"
              >
                <FaEnvelope className="mr-2" />
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;