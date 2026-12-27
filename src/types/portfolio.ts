export interface NavItem {
  id: string;
  label: string;
  /** Hidden on small screens so the header never needs a menu button. */
  wideOnly?: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export type ProjectStatus = 'Concept' | 'Planned product' | 'In development';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  description: string;
  note?: string;
  technologies?: string[];
  image: string;
  alt: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  recognition: string;
  location?: string;
  date: string;
  image: string;
  alt: string;
}
