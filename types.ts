export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  type: 'Mobile' | 'Web';
  image: string;
  link?: string;
  videoLink?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  status?: string;
}

export interface Achievement {
  title: string;
  description: string;
  year: string;
  link?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}