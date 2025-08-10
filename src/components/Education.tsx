import React from 'react';
import { FaGraduationCap, FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import { education } from '../data/portfolio';

const Education: React.FC = () => {
  return (
    <div className="mb-16">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Education</h3>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          My academic background and formal education in computer science and software engineering.
        </p>
      </div>

      <div className="space-y-8">
        {education.map((edu, index) => (
          <div key={index} className="bg-white dark:bg-gray-700 rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div className="flex items-center mb-4 lg:mb-0">
                <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full mr-4">
                  <FaGraduationCap className="text-blue-600 dark:text-blue-400" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white">{edu.degree}</h4>
                  <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">{edu.institution}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="inline-flex items-center bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-semibold mb-2">
                  <FaMapMarkerAlt className="mr-2" size={12} />
                  {edu.location}
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{edu.year}</p>
              </div>
            </div>

            {edu.gpa && (
              <div className="flex items-center mb-4">
                <FaStar className="text-yellow-500 mr-2" />
                <span className="text-gray-700 dark:text-gray-300">
                  <strong>GPA:</strong> {edu.gpa}
                </span>
              </div>
            )}

            {edu.coursework && (
              <div>
                <h5 className="font-semibold text-gray-900 dark:text-white mb-3">Relevant Coursework:</h5>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course, courseIndex) => (
                    <span
                      key={courseIndex}
                      className="bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;