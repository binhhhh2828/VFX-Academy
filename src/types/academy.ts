export type CourseLevel = "basic" | "advanced" | "career";

export interface SyllabusItem {
  index: string;
  title: string;
  topics: string[];
  highlight?: boolean;
}

export interface CourseProgram {
  id: CourseLevel;
  slug: string;
  code: string;
  levelLabel: string;
  tagline: string;
  title: string;
  price: number;
  priceFormatted: string;
  duration: string;
  targetAudience: string;
  businessRole: string;
  customerNeed: string;
  goal: string;
  roleBadge?: string;
  featured?: boolean;
  darkCard?: boolean;
  syllabusType: "sessions" | "weeks";
  syllabus: SyllabusItem[];
  outcomes: string[];
  graduationProject?: string;
}

export interface TrainingStandard {
  label: string;
  value: string;
  detail: string;
  icon: "calendar" | "clock" | "layers" | "users" | "camera" | "check" | "award";
}

export interface EvaluationCriterion {
  name: string;
  weight: number;
  description: string;
}

export interface EvaluationTier {
  range: string;
  label: string;
  description: string;
  tone: "warning" | "info" | "primary" | "accent";
}

export interface ContactInfo {
  brandName: string;
  companyLegalName: string;
  taxId: string;
  address: string;
  mapsQueryUrl: string;
  hotlineDisplay: string;
  hotlineHref: string;
  zaloHref: string;
  email?: string;
  scheduleSummary: string;
  shiftSummary: string;
}
