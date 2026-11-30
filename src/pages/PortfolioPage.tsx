import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import type { Project } from "../types/project";
import { projects } from "../lib/database";
import { disciplines, disciplineLabels, type Discipline } from "../components/redesign/work";
import { disciplineOf, inDiscipline, orderProjects } from "../components/redesign/portfolio";
import { usePageTitle } from "../lib/usePageTitle";
import "../components/redesign/redesign.css";

function Thumb({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  if (!project.thumbnail_url || failed) {
    return (
      <div className="rd-thumb-fallback" aria-hidden="true">
        {project.title}
      </div>
    );
  }
  return (
    <img
      src={project.thumbnail_url}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function CaseStudyCard({ project }: { project: Project }) {
  const study = project.case_study!;
  return (
    <li className="rd-index-card rd-index-study">
      <Link to={`/portfolio/${project.slug}`} className="rd-index-link">
        <div className="rd-index-image">
          <Thumb project={project} />
          <span className="rd-card-action">Read the case study</span>
        </div>
        <div className="rd-card-heading">
          <h3>{project.title}</h3>
          <span>{disciplineOf(project)}</span>
        </div>
      </Link>
      {(study.summary || project.description) && (
        <p className="rd-card-description">{study.summary || project.description}</p>
      )}
      {(study.role || study.platform) && (
        <p className="rd-index-meta">
          {[study.role, study.platform].filter(Boolean).join(" · ")}
        </p>
      )}
    </li>
  );
}

function ArtCard({ project }: { project: Project }) {
  return (
    <li className={`rd-index-card ${disciplineOf(project) === "Brand" ? "is-whole" : ""}`}>
      <Link to={`/portfolio/${project.slug}`} className="rd-index-link">
        <div className="rd-index-image">
          <Thumb project={project} />
          <span className="rd-card-action">View project</span>
        </div>
        <div className="rd-card-heading">
          <h3>{project.title}</h3>
        </div>
        <p className="rd-index-meta">{project.category || disciplineOf(project)}</p>
      </Link>
    </li>
  );
}

export default function PortfolioPage() {
  const [all, setAll] = useState<Project[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [search, setSearch] = useSearchParams();
  const requested = search.get("discipline") as Discipline;
  const active: Discipline = disciplines.includes(requested) ? requested : "All";
  usePageTitle(active === "All" ? "Portfolio" : `${disciplineLabels[active]} · Portfolio`);

  useEffect(() => {
    let mounted = true;
    projects
      .getAll()
      .then(({ data, error }) => {
        if (!mounted) return;
        setAll(orderProjects(data || []));
        setStatus(error ? "error" : "ready");
      })
      .catch(() => mounted && setStatus("error"));
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const studies = all.filter((project) => project.case_study && inDiscipline(project, active));
  const art = all.filter((project) => !project.case_study && inDiscipline(project, active));
  const countFor = (discipline: Discipline) => all.filter((project) => inDiscipline(project, discipline)).length;

  return (
    <div className="redesign rd-index">
      <section className="rd-index-hero rd-shell" aria-labelledby="index-heading">
        <p className="rd-eyebrow">Portfolio{status === "ready" ? ` · ${all.length} projects` : ""}</p>
        <h1 id="index-heading">
          All work<span className="rd-period rd-period-accent">.</span>
        </h1>
        <p className="rd-index-intro">
          Product design case studies first, then illustration, character and concept art, toy and
          product design, and brand work.
        </p>
      </section>

      <div className="rd-shell">
        <div className="rd-filters" role="group" aria-label="Filter projects">
          {disciplines.map((discipline) => (
            <button
              key={discipline}
              aria-pressed={active === discipline}
              onClick={() =>
                setSearch(discipline === "All" ? {} : { discipline }, {
                  replace: true,
                  preventScrollReset: true,
                })
              }
            >
              {discipline === "All" ? "All" : disciplineLabels[discipline]}
              {status === "ready" && <sup>{countFor(discipline)}</sup>}
            </button>
          ))}
        </div>
        <p className="rd-sr-only" role="status">
          {status === "ready" ? `${studies.length + art.length} projects shown` : ""}
        </p>

        {status === "loading" && <p className="rd-load-note">Loading projects…</p>}
        {status === "error" && (
          <p className="rd-load-note">
            The portfolio couldn’t load just now. Please try again in a moment.
          </p>
        )}

        {studies.length > 0 && (
          <section className="rd-index-section" aria-labelledby="studies-heading">
            <div className="rd-index-section-head">
              <p className="rd-eyebrow">Product design &amp; UX</p>
              <h2 id="studies-heading">
                Case studies<span className="rd-period rd-period-accent">.</span>
              </h2>
            </div>
            <ul className="rd-index-grid rd-index-grid-studies">
              {studies.map((project) => (
                <CaseStudyCard key={project.id} project={project} />
              ))}
            </ul>
          </section>
        )}

        {art.length > 0 && (
          <section className="rd-index-section" aria-labelledby="art-heading">
            <div className="rd-index-section-head">
              <p className="rd-eyebrow">Illustration, characters, products &amp; brands</p>
              <h2 id="art-heading">
                Art &amp; design<span className="rd-period rd-period-accent">.</span>
              </h2>
            </div>
            <ul className="rd-index-grid rd-index-grid-art">
              {art.map((project) => (
                <ArtCard key={project.id} project={project} />
              ))}
            </ul>
          </section>
        )}

        {status === "ready" && studies.length + art.length === 0 && (
          <p className="rd-load-note">Nothing in this discipline yet.</p>
        )}
      </div>
    </div>
  );
}
