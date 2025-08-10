export interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools' | 'soft';
  icon: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  location: string;
  coursework?: string[];
  gpa?: string;
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  responsibilities: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  demoLink?: string;
  githubLink: string;
  category: string;
  featured: boolean;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  message: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}