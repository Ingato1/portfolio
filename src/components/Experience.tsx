import React from 'react';
import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt, FaCertificate } from 'react-icons/fa';
import { experience } from '../data/portfolio';

const Experience: React.FC = () => {
  return (
    <div className="mb-16">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Work Experience</h3>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          My professional journey and key accomplishments in software development and team leadership.
        </p>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full" />

        <div className="space-y-12">
          {experience.map((exp, index) => (
            <div key={index} className={`flex flex-col md:flex-row items-start md:items-center ${
              index % 2 === 0 ? 'md:flex-row-reverse' : ''
            }`}>
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 bg-white dark:bg-gray-900 p-2 rounded-full border-4 border-blue-600 shadow-lg z-10">
                <FaBriefcase className="text-blue-600" size={16} />
              </div>

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="bg-white dark:bg-gray-700 rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  {/* Header */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white">{exp.title}</h4>
                      {exp.current && (
                        <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                          <FaCertificate className="mr-1" size={10} />
                          Current
                        </span>
                      )}
                    </div>
                    <h5 className="text-lg text-blue-600 dark:text-blue-400 font-semibold mb-2">{exp.company}</h5>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center">
                        <FaCalendarAlt className="mr-2" />
                        {exp.period}
                      </div>
                      <div className="flex items-center">
                        <FaMapMarkerAlt className="mr-2" />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="mb-6">
                    <h6 className="font-semibold text-gray-900 dark:text-white mb-3">Key Responsibilities & Achievements:</h6>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((responsibility, respIndex) => (
                        <li key={respIndex} className="flex items-start text-gray-700 dark:text-gray-300">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h6 className="font-semibold text-gray-900 dark:text-white mb-3">Technologies Used:</h6>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;