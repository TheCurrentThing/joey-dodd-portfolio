import type { Project } from "../../types/project";
import { selectedWork, type Discipline, type SelectedWork } from "./work";

/**
 * Maps a CMS category onto the four disciplines the redesign filters by.
 * Unknown categories fall under Illustration, the broadest bucket of the art work.
 */
const CATEGORY_DISCIPLINE: Record<string, Exclude<Discipline, "All">> = {
  "product design / ux/ui": "Digital",
  "product / toy design": "Commercial",
  "graphic / logo work": "Brand",
  illustration: "Illustration",
  "character design": "Illustration",
  "concept art": "Illustration",
  "personal work": "Illustration",
};

export function disciplineOf(project: Project): Exclude<Discipline, "All"> {
  return CATEGORY_DISCIPLINE[(project.category || "").trim().toLowerCase()] || "Illustration";
}

/** Case studies first, then the rest; each group keeps the CMS sort order. */
export function orderProjects(list: Project[]): Project[] {
  const bySort = (a: Project, b: Project) => a.sort_order - b.sort_order;
  return [
    ...list.filter((project) => project.case_study).sort(bySort),
    ...list.filter((project) => !project.case_study).sort(bySort),
  ];
}

/** Credits and source links curated for the homepage, reused on the project page. */
export function curatedWork(slug: string): SelectedWork | undefined {
  return selectedWork.find((work) => work.slug === slug);
}
