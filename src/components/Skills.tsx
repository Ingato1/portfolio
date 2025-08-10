import React from 'react';
import { FaReact, FaJs, FaNodeJs, FaPython, FaGitAlt, FaDocker, FaAws, FaFigma, FaHtml5, FaUsers, FaComments, FaBrain } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiPostgresql, SiMongodb, SiExpress } from 'react-icons/si';
import { skills } from '../data/portfolio';
import { Skill } from '../types';

const iconMap: { [key: string]: React.ComponentType<{ size?: number }> } = {
  FaReact,
  SiTypescript,
  FaJs,
  SiNextdotjs,
  SiTailwindcss,
  FaHtml5,
  FaNodeJs,
  FaPython,
  SiPostgresql,
  SiMongodb,
  SiExpress,
  FaGitAlt,
  FaDocker,
  FaAws,
  FaFigma,
  FaBrain,
  FaUsers,
  FaComments,
};

const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => {
  const IconComponent = iconMap[skill.icon];

  return (
    <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="flex items-center mb-4">
        {IconComponent && (
          <div className="text-blue-600 dark:text-blue-400 mr-3">
            <IconComponent size={24} />
          </div>
        )}
        <h3 className="font-semibold text-gray-900 dark:text-white">{skill.name}</h3>
      </div>
      
      <div className="mb-2">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-gray-600 dark:text-gray-400">Proficiency</span>
          <span className="text-sm font-semibold text-gray-900 dark:text-white">{skill.level}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${skill.level}%` }}
          />
        </div>
      </div>
    </div>
  );
};

const Skills: React.FC = () => {
  const categories = [
    { key: 'frontend', title: 'Frontend Development', color: 'from-blue-600 to-cyan-600' },
    { key: 'backend', title: 'Backend Development', color: 'from-green-600 to-emerald-600' },
    { key: 'tools', title: 'Tools & Technologies', color: 'from-purple-600 to-pink-600' },
    { key: 'soft', title: 'Soft Skills', color: 'from-orange-600 to-red-600' },
  ];

  return (
    <div className="mb-16">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Technical Skills</h3>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          A comprehensive overview of my technical expertise and proficiency levels across various technologies and skills.
        </p>
      </div>

      {categories.map((category) => {
        const categorySkills = skills.filter(skill => skill.category === category.key);
        
        return (
          <div key={category.key} className="mb-12">
            <div className="flex items-center mb-6">
              <div className={`h-1 flex-1 bg-gradient-to-r ${category.color} rounded`} />
              <h4 className="mx-4 text-xl font-bold text-gray-900 dark:text-white whitespace-nowrap">
                {category.title}
              </h4>
              <div className={`h-1 flex-1 bg-gradient-to-r ${category.color} rounded`} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categorySkills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Skills;