export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  category: string | null;
  thumbnail_url: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
  case_study?: CaseStudy | null;
};

/** One screen in a case study. `device` picks the frame it is shown in. */
export type CaseStudyScreen = {
  image_url: string;
  caption: string;
  device: "desktop" | "phone" | "tablet" | "print" | "render";
};

/** A titled block of the story (a process step, a decision...). */
export type CaseStudySection = {
  heading: string;
  body: string;
};

/** An illustration in a case study's gallery; the caption shows in the full-size viewer. */
export type CaseStudyArt = {
  image_url: string;
  caption: string;
};

/** Optional gallery of supporting art, in titled groups (e.g. one per book). Edited in the seed JSON. */
export type CaseStudyGallery = {
  heading: string;
  body: string;
  groups: { heading: string; images: CaseStudyArt[] }[];
};

/**
 * Product design case study, stored in projects.case_study (jsonb).
 * A project with a case study renders as a case study page instead of a gallery.
 */
export type CaseStudy = {
  role: string;
  timeline: string;
  platform: string;
  tools: string[];
  live_url: string;
  summary: string;
  problem: string;
  process: CaseStudySection[];
  screens: CaseStudyScreen[];
  gallery?: CaseStudyGallery;
  outcome: string;
};

export const EMPTY_CASE_STUDY: CaseStudy = {
  role: "",
  timeline: "",
  platform: "",
  tools: [],
  live_url: "",
  summary: "",
  problem: "",
  process: [],
  screens: [],
  outcome: "",
};

export type ProjectImage = {
  id: string;
  project_id: string;
  image_url: string;
  sort_order: number;
  created_at: string;
};

export type ProjectWithImages = Project & {
  images: ProjectImage[];
};

export type ProjectCreateInput = Omit<Project, "id" | "created_at">;
export type ProjectUpdateInput = Partial<ProjectCreateInput>;
