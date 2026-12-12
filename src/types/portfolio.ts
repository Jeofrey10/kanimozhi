export type SectionId =
  | 'home'
  | 'about'
  | 'work'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  category: string;
  subtitle: string;
  items: string[];
}

export type ProjectStatus = 'Concept' | 'Planned Product' | 'In Development';

export interface ProjectItem {
  number: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  description: string;
  architecture?: string;
  deliverablesNote?: string;
  technologies?: string[];
  accentColor: string;
  moodLabel: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
  level: string;
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  organization: string;
  recognition: string;
  location?: string;
  date: string;
  image: string;
  alt: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  scriptSample: string;
}
