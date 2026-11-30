import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { projects } from "../lib/database";
import type { Project } from "../types/project";
import { SCHOOL_ENABLED } from "../lib/features";
import DoodlesDesignSchoolHero from "../components/DoodlesDesignSchoolHero";
import {
  disciplines,
  selectedWork,
  type SelectedWork,
  type Discipline,
} from "../components/redesign/work";
import "../components/redesign/redesign.css";

function WorkCard({
  work,
  project,
  index,
}: {
  work: SelectedWork;
  project?: Project;
  index: number;
}) {
  const [showResult, setShowResult] = useState(false);
  const [hovered, setHovered] = useState(false);
  const visual = (
    <>
      <div className="rd-card-image">
        <img
          src={work.image}
          alt={work.alt}
          width="960"
          height="1200"
          loading="lazy"
        />
        {work.result && (
          <img
            className={`rd-result ${showResult || hovered ? "is-visible" : ""}`}
            src={work.result}
            alt=""
            aria-hidden="true"
            width="1440"
            height="1800"
            loading="lazy"
          />
        )}
        <span className="rd-card-action">
          {project ? "View project" : "Explore project"}
        </span>
      </div>
      <div className="rd-card-heading">
        <h3>{work.title}</h3>
        <span>{work.discipline}</span>
      </div>
    </>
  );
  return (
    <article className={`rd-card rd-card-${index % 6}`}>
      <div
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        {project ? (
          <Link className="rd-card-open" to={`/portfolio/${project.slug}`}>
            {visual}
          </Link>
        ) : (
          <Dialog.Root>
            <Dialog.Trigger className="rd-card-open">{visual}</Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="rd-dialog-overlay" />
              <Dialog.Content className="redesign rd-dialog">
                <Dialog.Close className="rd-dialog-close">
                  Close preview
                </Dialog.Close>
                <Dialog.Title>{work.title}</Dialog.Title>
                <Dialog.Description>{work.description}</Dialog.Description>
                <img
                  src={work.image}
                  alt={work.alt}
                  width="960"
                  height="1200"
                />
                {work.result && (
                  <figure>
                    <img
                      src={work.result}
                      alt={work.resultAlt}
                      width="1440"
                      height="1800"
                      loading="lazy"
                    />
                    <figcaption>Finished packaging</figcaption>
                  </figure>
                )}
                <p className="rd-credit">{work.credit}</p>
                {work.source ? (
                  <a className="rd-text-link" href={work.source}>
                    Original project & credits on ArtStation
                  </a>
                ) : (
                  <Link className="rd-text-link" to="/portfolio">
                    Browse the full portfolio
                  </Link>
                )}
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        )}
      </div>
      <p className="rd-card-description">{work.description}</p>
      {work.result && (
        <button
          className="rd-pair-toggle"
          aria-pressed={showResult}
          onClick={() => setShowResult((value) => !value)}
        >
          {showResult ? "Show illustration" : "Show finished packaging"}
        </button>
      )}
      <details className="rd-credits">
        <summary>Project credits</summary>
        <p>{work.credit}</p>
        {work.source && <a href={work.source}>Original ArtStation project</a>}
      </details>
    </article>
  );
}

export default function HomePage() {
  const [published, setPublished] = useState<Project[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [search, setSearch] = useSearchParams();
  const location = useLocation();
  const heroArt = useRef<HTMLDivElement>(null);
  const requested = search.get("discipline") as Discipline;
  const active = disciplines.includes(requested) ? requested : "All";
  useEffect(() => {
    let mounted = true;
    projects
      .getAll()
      .then(({ data, error }) => {
        if (mounted) {
          setPublished(data || []);
          setStatus(error ? "error" : "ready");
        }
      })
      .catch(() => {
        if (mounted) setStatus("error");
      });
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [location]);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const reset = () => heroArt.current?.style.removeProperty("transform");
    preference.addEventListener("change", reset);
    return () => preference.removeEventListener("change", reset);
  }, []);
  const visible = selectedWork.filter(
    (work) => active === "All" || work.discipline === active,
  );
  const additional = published.filter(
    (project) =>
      project.featured &&
      !selectedWork.some((work) => work.slug === project.slug),
  );
  return (
    <div className="redesign rd-home">
      {SCHOOL_ENABLED && <DoodlesDesignSchoolHero />}
      <section
        className="rd-hero rd-shell"
        aria-labelledby="hero-heading"
        onPointerMove={(event) => {
          if (
            event.pointerType !== "mouse" ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const rect = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          if (heroArt.current)
            heroArt.current.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
        }}
        onPointerLeave={() =>
          heroArt.current?.style.removeProperty("transform")
        }
      >
        <div className="rd-hero-meta rd-eyebrow">
          <p>Art / Design / Technology</p>
          <p>Peoria, Illinois · Working everywhere</p>
        </div>
        <div className="rd-hero-layout">
          <div className="rd-hero-copy">
            <h1 id="hero-heading">
              Artist<span className="rd-period">.</span>
              <br />
              Designer<span className="rd-period rd-period-tuck">.</span>
              <br />
              Builder<span className="rd-period rd-period-accent rd-period-tuck">.</span>
            </h1>
            <p className="rd-intro">Imagination, made tangible.</p>
            <p className="rd-hero-description">
              I’m Joey Dodd. For 23+ years, I’ve brought ideas to life through
              art, products, brands and digital experiences.
            </p>
            <a href="#selected-work" className="rd-text-link">
              Discover selected work
            </a>
          </div>
          <div className="rd-hero-art" ref={heroArt}>
            <figure className="rd-hero-main">
              <img
                src="/redesign/shattered-glass-blaster.jpg"
                alt="Joey Dodd’s Blaster box-art illustration for Transformers: Shattered Glass"
                width="1440"
                height="1800"
                loading="eager"
              />
              <figcaption>
                Transformers: Shattered Glass{" "}
                <span>Illustration for Hasbro Pulse</span>
              </figcaption>
            </figure>
            <figure className="rd-hero-inset">
              <img
                src="/redesign/we-are-not-afraid.jpg"
                alt="We Are Not Afraid: Joey Dodd’s ink drawing of an armored angel stepping on a serpent, designed for Church 2:14"
                width="1841"
                height="2157"
              />
              <figcaption>We Are Not Afraid<br />Illustration for Church 2:14</figcaption>
            </figure>
          </div>
        </div>
        <div className="rd-hero-bottom">
          <span>Artistic instinct. Practical design.</span>
          <span className="rd-eyebrow">A multidisciplinary practice</span>
        </div>
      </section>
      <section
        className="rd-clients rd-shell"
        aria-labelledby="clients-heading"
      >
        <h2 id="clients-heading" className="rd-eyebrow">
          Selected clients &amp; brands
        </h2>
        <div className="rd-client-groups">
          <div>
            <p>Client collaborations</p>
            <ul>
              <li>Hasbro</li>
              <li>Amplify</li>
              <li>Loot Crate</li>
            </ul>
          </div>
          <div>
            <p>Licensed brands &amp; properties</p>
            <ul>
              <li>Disney</li>
              <li>Marvel</li>
              <li>DC</li>
            </ul>
          </div>
        </div>
        <p className="rd-credit">
          Brand and character work may be commissioned through licensees. Names
          identify experience, not endorsement.
        </p>
      </section>
      <section
        className="rd-work rd-shell"
        id="selected-work"
        aria-labelledby="work-heading"
      >
        <div className="rd-section-heading">
          <div>
            <p className="rd-eyebrow">
              Different mediums. One creative thread.
            </p>
            <h2 id="work-heading">
              Selected work<span className="rd-period rd-period-accent">.</span>
            </h2>
          </div>
          <Link className="rd-text-link" to="/portfolio">
            Full portfolio
          </Link>
        </div>
        <div
          className="rd-filters"
          role="group"
          aria-label="Filter selected work"
        >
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
              {discipline}
            </button>
          ))}
        </div>
        <p className="rd-sr-only" role="status">
          {visible.length} selected projects shown
        </p>
        <div className="rd-grid">
          {visible.map((work) => (
            <WorkCard
              key={work.slug}
              work={work}
              index={selectedWork.indexOf(work)}
              project={published.find((project) => project.slug === work.slug)}
            />
          ))}
        </div>
        {status === "loading" && (
          <p className="rd-load-note" role="status">
            Loading the latest portfolio links…
          </p>
        )}
        {status === "error" && (
          <p className="rd-load-note" role="status">
            The live portfolio is temporarily unavailable. You can still explore
            these selected project previews.
          </p>
        )}
        {active === "All" && additional.length > 0 && (
          <div className="rd-cms-work">
            <h3>More featured work</h3>
            <ul>
              {additional.map((project) => (
                <li key={project.id}>
                  <Link to={`/portfolio/${project.slug}`}>
                    {project.title}
                    <span>{project.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
      <section
        className="rd-about rd-shell"
        id="about"
        aria-labelledby="about-heading"
      >
        <p className="rd-eyebrow">The person behind the work</p>
        <div className="rd-about-grid">
          <h2 id="about-heading">
            Curiosity is
            <br />
            my constant<span className="rd-period rd-period-accent">.</span>
          </h2>
          <div>
            <p>
              From comic book pages to commercial products and interactive
              software, I connect expressive ideas with the craft it takes to
              make them real.
            </p>
            <p>
              Entertainment. Consumer products. Education. Technology. Branding.
              Whatever the medium, the work starts with a good question.
            </p>
            <div className="rd-experience">
              <strong>23+</strong>
              <span>
                Years of broad
                <br />
                creative experience
              </span>
            </div>
          </div>
        </div>
      </section>
      <footer className="rd-footer">
        <div className="rd-shell">
          <p className="rd-eyebrow">Have something in mind?</p>
          <div className="rd-footer-top">
            <h2>
              Let’s make
              <br />
              something matter.
            </h2>
            <Link className="rd-contact" to="/contact">
              Start a conversation
            </Link>
          </div>
          <div className="rd-footer-bottom">
            <p>© {new Date().getFullYear()} Joey Dodd</p>
            <a href="https://joeydodd.artstation.com/">ArtStation</a>
            <a href="https://www.linkedin.com/in/joey-dodd-014b9961/">
              LinkedIn
            </a>
            <a href="#main-content">Back to top</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
