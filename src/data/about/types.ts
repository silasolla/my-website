export interface ExperienceItem {
  period: string;
  company: string;
  companyLink: string;
  role: string;
  description?: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  degree?: string;
  description?: string;
}

export interface WritingItem {
  title: string;
  url?: string;
  description?: string;
  date?: string;
}

export interface WritingCategory {
  category: string;
  items: WritingItem[];
}

export interface CertificationItem {
  name: string;
  credlyUrl?: string;
  badgeImage?: string;
}

export interface CertificationCategory {
  category: string;
  note?: string;
  items: CertificationItem[];
}

export interface TalkItem {
  title: string;
  event: string;
  eventUrl?: string;
  date: string;
  slideUrl?: string;
  postSlug?: string;
  description?: string;
}

export interface AwardItem {
  title: string;
  issuer: string;
  url: string;
  date: string;
  description?: string;
}

export interface HobbyItem {
  name: string;
  note?: string;
}

export interface MiscItem {
  name: string;
  url?: string;
  description?: string;
}

export interface MiscCategory {
  category: string;
  items: MiscItem[];
}

export interface AboutData {
  bio: string[];
  experiences: ExperienceItem[];
  educations: EducationItem[];
  writings: WritingCategory[];
  talks?: TalkItem[];
  awards: AwardItem[];
  certifications: CertificationCategory[];
  misc?: MiscCategory[];
  hobbies?: HobbyItem[];
}
