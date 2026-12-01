import type { Project } from "../../types/project";
import { selectedWork, type Discipline, type SelectedWork } from "./work";

type Field = Exclude<Discipline, "All">;

/**
 * Maps a CMS category onto the four disciplines the redesign filters by.
 * Unknown categories fall under Illustration, the broadest bucket of the art work.
 */
const CATEGORY_DISCIPLINE: Record<string, Field> = {
  "product design / ux/ui": "Digital",
  "product / toy design": "Commercial",
  "graphic / logo work": "Brand",
  illustration: "Illustration",
  "character design": "Illustration",
  "concept art": "Illustration",
  "personal work": "Illustration",
  "3d / game art": "3D",
};

function categoryDiscipline(project: Project): Field {
  return CATEGORY_DISCIPLINE[(project.category || "").trim().toLowerCase()] || "Illustration";
}

/** Credits and source links curated for the homepage, reused on the project page. */
export function curatedWork(slug: string): SelectedWork | undefined {
  return selectedWork.find((work) => work.slug === slug);
}

/** The disciplines a homepage pick spans: its main one first, then the others. */
export function workDisciplines(work: SelectedWork): Field[] {
  return [work.discipline, ...(work.alsoIn || [])].filter((d): d is Field => d !== "All");
}

/**
 * Every discipline a project spans, so it shows under each matching filter on both pages:
 * its homepage discipline(s) when it is a homepage pick, plus the one its CMS category maps to.
 * The first entry is the one to show as its label.
 */
export function disciplinesOf(project: Project): Field[] {
  const curated = curatedWork(project.slug);
  const all = [...(curated ? workDisciplines(curated) : []), categoryDiscipline(project)];
  return Array.from(new Set(all));
}

/** The single discipline to show as a project's label. */
export function disciplineOf(project: Project): Field {
  return disciplinesOf(project)[0];
}

export function inDiscipline(project: Project, discipline: Discipline): boolean {
  return discipline === "All" || disciplinesOf(project).includes(discipline);
}

/** Case studies first, then the rest; each group keeps the CMS sort order. */
export function orderProjects(list: Project[]): Project[] {
  const bySort = (a: Project, b: Project) => a.sort_order - b.sort_order;
  return [
    ...list.filter((project) => project.case_study).sort(bySort),
    ...list.filter((project) => !project.case_study).sort(bySort),
  ];
}
