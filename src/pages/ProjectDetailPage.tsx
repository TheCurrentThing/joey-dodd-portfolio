import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import CaseStudyView from "../components/CaseStudyView";
import Lightbox, { type LightboxItem } from "../components/redesign/Lightbox";
import ProjectPager from "../components/redesign/ProjectPager";
import { curatedWork, disciplineOf, disciplinesOf } from "../components/redesign/portfolio";
import { projectService } from "../lib/database";
import { isVideoUrl } from "../lib/media";
import { usePageTitle } from "../lib/usePageTitle";
import type { ProjectImage, ProjectWithImages } from "../types/project";
import "../components/redesign/redesign.css";

function isProcessShot(image: ProjectImage) {
  return /process|wip|sketch|bts|behind/i.test(image.image_url);
}

function Media({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  if (isVideoUrl(src)) {
    return <video src={src} autoPlay loop muted playsInline aria-label={alt} />;
  }
  return <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} />;
}

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<ProjectWithImages | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "missing">("loading");
  const [viewing, setViewing] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;
    setStatus("loading");
    setViewing(null);
    if (!slug) {
      setStatus("missing");
      return;
    }
    projectService.getProjectWithImages(slug).then(({ data, error }) => {
      if (!mounted) return;
      if (error || !data) {
        setProject(null);
        setStatus("missing");
      } else {
        setProject(data);
        setStatus("ready");
      }
    });
    return () => {
      mounted = false;
    };
  }, [slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const close = useCallback(() => setViewing(null), []);
  usePageTitle(status === "missing" ? "Project not found" : status === "ready" && project ? project.title : null);

  if (status === "loading") {
    return (
      <div className="redesign rd-detail rd-shell">
        <p className="rd-load-note">Loading project…</p>
      </div>
    );
  }

  if (status === "missing" || !project) {
    return (
      <div className="redesign rd-detail rd-shell rd-missing">
        <p className="rd-eyebrow">404</p>
        <h1>
          Project not found<span className="rd-period rd-period-accent">.</span>
        </h1>
        <Link className="rd-text-link" to="/portfolio">
          Back to all work
        </Link>
      </div>
    );
  }

  if (project.case_study) {
    return <CaseStudyView project={project} caseStudy={project.case_study} />;
  }

  const regular = project.images.filter((image) => !isProcessShot(image));
  const process = project.images.filter(isProcessShot);
  const gallery =
    regular.length > 0
      ? regular
      : project.images.length > 0
        ? project.images
        : project.thumbnail_url
          ? [{ id: "thumb", project_id: project.id, image_url: project.thumbnail_url, sort_order: 0, created_at: project.created_at }]
          : [];
  const processShots = regular.length > 0 ? process : [];
  const items: LightboxItem[] = [
    ...gallery.map((image, index) => ({ src: image.image_url, alt: `${project.title}, image ${index + 1}` })),
    ...processShots.map((image, index) => ({
      src: image.image_url,
      alt: `${project.title}, process ${index + 1}`,
      caption: "Behind the scenes",
    })),
  ];
  const [lead, ...rest] = gallery;
  const curated = curatedWork(project.slug);
  const imageCount = project.images.length || gallery.length;

  return (
    <article className="redesign rd-detail">
      <header className="rd-detail-head rd-shell">
        <p className="rd-eyebrow">
          <Link to={`/portfolio?discipline=${disciplineOf(project)}`}>{project.category || disciplineOf(project)}</Link>
        </p>
        <h1>{project.title}</h1>
        <div className="rd-detail-intro">
          {project.description && <p className="rd-detail-description">{project.description}</p>}
          <dl className="rd-meta">
            <div>
              <dt>{disciplinesOf(project).length > 1 ? "Disciplines" : "Discipline"}</dt>
              <dd>{disciplinesOf(project).join(", ")}</dd>
            </div>
            <div>
              <dt>Images</dt>
              <dd>{imageCount}</dd>
            </div>
            {curated?.source && (
              <div>
                <dt>Source</dt>
                <dd>
                  <a href={curated.source} target="_blank" rel="noopener noreferrer">
                    ArtStation ↗
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </header>

      {lead && (
        <div className="rd-shell">
          <button type="button" className="rd-detail-lead" onClick={() => setViewing(0)}>
            <Media src={lead.image_url} alt={`${project.title}, image 1`} eager />
            <span className="rd-card-action">View full size</span>
          </button>
        </div>
      )}

      {rest.length > 0 && (
        <div className={`rd-shell rd-detail-grid ${rest.length === 1 ? "is-single" : ""}`}>
          {rest.map((image, index) => (
            <button key={image.id} type="button" className="rd-detail-tile" onClick={() => setViewing(index + 1)}>
              <Media src={image.image_url} alt={`${project.title}, image ${index + 2}`} />
            </button>
          ))}
        </div>
      )}

      {processShots.length > 0 && (
        <section className="rd-shell rd-detail-process" aria-labelledby="process-heading">
          <h2 id="process-heading">
            Behind the scenes<span className="rd-period rd-period-accent">.</span>
          </h2>
          <div className="rd-detail-grid is-thirds">
            {processShots.map((image, index) => (
              <button
                key={image.id}
                type="button"
                className="rd-detail-tile"
                onClick={() => setViewing(gallery.length + index)}
              >
                <Media src={image.image_url} alt={`${project.title}, process ${index + 1}`} />
              </button>
            ))}
          </div>
        </section>
      )}

      <ProjectPager slug={project.slug} />

      <Lightbox items={items} index={viewing} onChange={setViewing} onClose={close} />
    </article>
  );
}
