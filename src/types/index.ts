export interface Project {
  id: string;
  title: string;
  type: string;
  platforms: string[];
  description: string;
  technologies: string[];
  image?: string;
  link?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  description?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
export interface Game {
  id: string;
  code: string;
  title: string;
  tagline: string;
  status: string;
  platforms: string[];
  description: string;
  role: string[];
  technologies: string[];
  image?: string;
  link?: string;
  accent: string;
}
