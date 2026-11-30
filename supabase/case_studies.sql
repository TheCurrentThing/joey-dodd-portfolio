-- Product design case studies.
-- A project with a non-null case_study renders as a case study page
-- (overview, role, problem, process, framed screens, outcome) instead of a gallery.
-- Shape: see CaseStudy in src/types/project.ts.

alter table public.projects
  add column if not exists case_study jsonb;

comment on column public.projects.case_study is
  'Product design case study (role, timeline, platform, tools, live_url, summary, problem, process[], screens[], outcome). Null = regular gallery project.';
