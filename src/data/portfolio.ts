import { Skill, Education, Experience, Project, SocialLink } from '../types';

export const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 95, category: 'frontend', icon: 'FaReact' },
  { name: 'TypeScript', level: 90, category: 'frontend', icon: 'SiTypescript' },
  { name: 'JavaScript', level: 95, category: 'frontend', icon: 'FaJs' },
  { name: 'Next.js', level: 85, category: 'frontend', icon: 'SiNextdotjs' },
  { name: 'Tailwind CSS', level: 90, category: 'frontend', icon: 'SiTailwindcss' },
  { name: 'HTML/CSS', level: 95, category: 'frontend', icon: 'FaHtml5' },

  // Backend
  { name: 'Node.js', level: 85, category: 'backend', icon: 'FaNodeJs' },
  { name: 'Python', level: 80, category: 'backend', icon: 'FaPython' },
  { name: 'PostgreSQL', level: 75, category: 'backend', icon: 'SiPostgresql' },
  { name: 'MongoDB', level: 70, category: 'backend', icon: 'SiMongodb' },
  { name: 'Express.js', level: 80, category: 'backend', icon: 'SiExpress' },

  // Tools
  { name: 'Git', level: 90, category: 'tools', icon: 'FaGitAlt' },
  { name: 'Figma', level: 75, category: 'tools', icon: 'FaFigma' },

  // Soft Skills
  { name: 'Problem Solving', level: 95, category: 'soft', icon: 'FaBrain' },
  { name: 'Team Leadership', level: 85, category: 'soft', icon: 'FaUsers' },
  { name: 'Communication', level: 90, category: 'soft', icon: 'FaComments' },
];

export const education: Education[] = [

  {
    degree: 'Kenya Certificate of Secondary Education',
    institution: 'St Maria Veronica Secondary',
    year: '2018-2022',
    location: 'Nakuru, Kenya',
  },
  {
    degree: 'Bachelor of Science in Software Engineering',
    institution: 'Kirinyaga University',
    year: '2022-Current',
    location: 'Kirinyaga, Kenya',
  }
];

export const experience: Experience[] = [
  {
    title: 'Frontend Developer Intern',
    company: 'Ministry of ICT and the Digital Economy',
    location: 'Nairobi, Kenya',
    period: 'May 2024 - August 2024',
    responsibilities: [
      'Developed responsive websites for small and medium businesses',
      'Collaborated with designers to implement pixel-perfect UI components',
      'Optimized websites for search engines and accessibility standards',
      'Maintained and updated existing client websites'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'WordPress', 'Figma']
  }
];

export const projects: Project[] = [
  {
    id: 'portfolio-website',
    title: 'Personal Portfolio Website',
    description: 'A responsive personal portfolio website showcasing projects, skills, and experience. Built with modern web technologies and optimized for performance and accessibility.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    githubLink: 'https://github.com/yourusername/portfolio',
    category: 'Frontend',
    featured: false
  }
];

export const socialLinks: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/Ingato1', icon: 'FaGithub' },
  { platform: 'LinkedIn', url: 'www.linkedin.com/in/whitney-beatrice-b086392b7', icon: 'FaLinkedin' },
  { platform: 'Twitter', url: 'https://x.com/IngatoIngato4?t=a8SQn_-rCR7AAgpHNI0F2A&s=09', icon: 'FaTwitter' },
  { platform: 'Email', url: 'mailto:whitneybeatrice3@gmail.com', icon: 'FaEnvelope' },
];