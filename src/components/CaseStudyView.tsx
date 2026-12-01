import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import Lightbox, { type LightboxItem } from "./redesign/Lightbox";
import ProjectPager from "./redesign/ProjectPager";
import { disciplineOf } from "./redesign/portfolio";
import type { CaseStudy, CaseStudyScreen, Project } from "../types/project";
import "./redesign/redesign.css";

/** Splits text on blank lines so editors can write plain paragraphs. */
function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part, index) => (
          <p key={index}>{part}</p>
        ))}
    </>
  );
}

/** Wraps a screen in a frame that says what device it is from. */
function DeviceFrame({
  screen,
  onOpen,
  eager = false,
}: {
  screen: CaseStudyScreen;
  onOpen: () => void;
  eager?: boolean;
}) {
  return (
    <button
      type="button"
      className={`rd-device rd-device-${screen.device}`}
      onClick={onOpen}
      aria-label={`View full size: ${screen.caption || "product screen"}`}
    >
      {screen.device === "desktop" && (
        <span className="rd-device-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
      <span className="rd-device-screen">
        <img src={screen.image_url} alt={screen.caption || "Product screen"} loading={eager ? "eager" : "lazy"} />
      </span>
    </button>
  );
}

/** Rows of screens: up to three phones or renders (a sequence), or two print pages (a spread), side by side. */
const PER_ROW: Partial<Record<CaseStudyScreen["device"], number>> = { phone: 3, print: 2, render: 3 };

function groupScreens(screens: { screen: CaseStudyScreen; index: number }[]) {
  const rows: { screen: CaseStudyScreen; index: number }[][] = [];
  for (const entry of screens) {
    const last = rows[rows.length - 1];
    const max = PER_ROW[entry.screen.device] ?? 1;
    if (max > 1 && last && last[0].screen.device === entry.screen.device && last.length < max) {
      last.push(entry);
    } else {
      rows.push([entry]);
    }
  }
  return rows;
}

export default function CaseStudyView({
  project,
  caseStudy,
}: {
  project: Project;
  caseStudy: CaseStudy;
}) {
  const [viewing, setViewing] = useState<number | null>(null);
  const close = useCallback(() => setViewing(null), []);
  const screens = caseStudy.screens.map((screen, index) => ({ screen, index }));
  const [hero, ...rest] = screens;
  const rows = groupScreens(rest);
  const galleryGroups = caseStudy.gallery?.groups.filter((group) => group.images.length > 0) ?? [];
  const galleryArt = galleryGroups.flatMap((group) =>
    group.images.map((image) => ({ ...image, group: group.heading })),
  );
  // Gallery images follow the screens in the viewer, so arrows run through everything in page order.
  const items: LightboxItem[] = [
    ...caseStudy.screens.map((screen) => ({
      src: screen.image_url,
      alt: screen.caption || project.title,
      caption: screen.caption,
    })),
    ...galleryArt.map((image) => ({
      src: image.image_url,
      alt: image.caption || project.title,
      caption: [image.group, image.caption].filter(Boolean).join(" · "),
    })),
  ];
  const galleryStart = caseStudy.screens.length;
  // 3D work shows renders, not product screens
  const allRenders = caseStudy.screens.length > 0 && caseStudy.screens.every((screen) => screen.device === "render");
  const meta = [
    { label: "Role", value: caseStudy.role },
    { label: "Timeline", value: caseStudy.timeline },
    { label: "Platform", value: caseStudy.platform },
    { label: "Tools", value: caseStudy.tools.join(", ") },
  ].filter((item) => item.value);

  return (
    <article className="redesign rd-study">
      <header className="rd-detail-head rd-shell">
        <p className="rd-eyebrow">
          <Link to={`/portfolio?discipline=${disciplineOf(project)}`}>Case study</Link> ·{" "}
          {project.category || "Product design"}
        </p>
        <h1>{project.title}</h1>
        {caseStudy.summary && <p className="rd-study-summary">{caseStudy.summary}</p>}
        <dl className="rd-meta rd-study-meta">
          {meta.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
          {caseStudy.live_url && (
            <div>
              <dt>Live</dt>
              <dd>
                <a href={caseStudy.live_url} target="_blank" rel="noopener noreferrer">
                  Visit the site ↗
                </a>
              </dd>
            </div>
          )}
        </dl>
      </header>

      {hero && (
        <div className="rd-shell">
          <figure className={`rd-study-hero is-${hero.screen.device}`}>
            <DeviceFrame screen={hero.screen} onOpen={() => setViewing(hero.index)} eager />
            {hero.screen.caption && <figcaption>{hero.screen.caption}</figcaption>}
          </figure>
        </div>
      )}

      {caseStudy.problem && (
        <section className="rd-shell rd-study-block" aria-labelledby="problem-heading">
          <h2 id="problem-heading">
            The problem<span className="rd-period rd-period-accent">.</span>
          </h2>
          <div className="rd-study-prose">
            <Paragraphs text={caseStudy.problem} />
          </div>
        </section>
      )}

      {caseStudy.process.length > 0 && (
        <section className="rd-shell rd-study-block rd-study-process" aria-labelledby="process-heading">
          <h2 id="process-heading">
            Process<span className="rd-period rd-period-accent">.</span>
          </h2>
          <ol>
            {caseStudy.process.map((step, index) => (
              <li key={index}>
                <span className="rd-eyebrow">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.heading}</h3>
                <div className="rd-study-prose">
                  <Paragraphs text={step.body} />
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {rows.length > 0 && (
        <section className="rd-shell rd-study-screens" aria-labelledby="screens-heading">
          <h2 id="screens-heading">
            {allRenders ? "The build" : "Key screens"}
            <span className="rd-period rd-period-accent">.</span>
          </h2>
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className={`rd-study-row is-${row[0].screen.device} cols-${row.length}`}>
              {row.map(({ screen, index }) => (
                <figure key={index}>
                  <DeviceFrame screen={screen} onOpen={() => setViewing(index)} />
                  {screen.caption && <figcaption>{screen.caption}</figcaption>}
                </figure>
              ))}
            </div>
          ))}
        </section>
      )}

      {caseStudy.gallery && galleryArt.length > 0 && (
        <section className="rd-shell rd-study-gallery" aria-labelledby="gallery-heading">
          <div className="rd-study-gallery-head">
            <h2 id="gallery-heading">
              {caseStudy.gallery.heading}
              <span className="rd-period rd-period-accent">.</span>
            </h2>
            {caseStudy.gallery.body && (
              <div className="rd-study-prose">
                <Paragraphs text={caseStudy.gallery.body} />
              </div>
            )}
          </div>
          {galleryGroups.map((group) => (
            <div key={group.heading} className="rd-study-gallery-group">
              <h3 className="rd-eyebrow">{group.heading}</h3>
              <ul>
                {group.images.map((image) => {
                  const index = galleryStart + galleryArt.findIndex((art) => art.image_url === image.image_url);
                  return (
                    <li key={image.image_url}>
                      <button
                        type="button"
                        className="rd-detail-tile"
                        onClick={() => setViewing(index)}
                        aria-label={`View full size: ${image.caption || group.heading}`}
                      >
                        <img src={image.image_url} alt={image.caption} loading="lazy" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </section>
      )}

      {caseStudy.outcome && (
        <section className="rd-shell" aria-labelledby="outcome-heading">
          <div className="rd-study-outcome">
            <h2 id="outcome-heading">
              Outcome<span className="rd-period rd-period-accent">.</span>
            </h2>
            <div className="rd-study-prose">
              <Paragraphs text={caseStudy.outcome} />
            </div>
          </div>
        </section>
      )}

      <ProjectPager slug={project.slug} />

      <Lightbox items={items} index={viewing} onChange={setViewing} onClose={close} />
    </article>
  );
}
