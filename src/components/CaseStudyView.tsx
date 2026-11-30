import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ArrowLeft, ArrowSquareOut } from "@phosphor-icons/react";
import MediaLightbox from "./MediaLightbox";
import type { CaseStudy, CaseStudyScreen, Project } from "../types/project";

/** Splits text on blank lines so editors can write plain paragraphs. */
function Paragraphs({ text, className }: { text: string; className?: string }) {
  const parts = text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
  return (
    <>
      {parts.map((part, index) => (
        <p key={index} className={className}>
          {part}
        </p>
      ))}
    </>
  );
}

function FrameShell({
  open,
  className,
  children,
}: {
  open?: () => void;
  className: string;
  children: React.ReactNode;
}) {
  return open ? (
    <button type="button" onClick={open} className={`${className} cursor-zoom-in text-left`}>
      {children}
    </button>
  ) : (
    <div className={className}>{children}</div>
  );
}

/** Wraps a screen in a frame that says what device it is from. */
export function DeviceFrame({
  screen,
  onOpen,
  eager = false,
}: {
  screen: CaseStudyScreen;
  onOpen?: (src: string) => void;
  eager?: boolean;
}) {
  const img = (
    <img
      src={screen.image_url}
      alt={screen.caption || "Product screen"}
      loading={eager ? "eager" : "lazy"}
      className="block h-auto w-full"
    />
  );

  const open = onOpen ? () => onOpen(screen.image_url) : undefined;

  if (screen.device === "phone") {
    return (
      <FrameShell open={open} className="mx-auto block w-full max-w-[300px] rounded-[2.25rem] border border-neutral-700 bg-neutral-900 p-2.5 shadow-2xl shadow-black/60">
        <div className="overflow-hidden rounded-[1.75rem] bg-black">{img}</div>
      </FrameShell>
    );
  }

  if (screen.device === "tablet") {
    return (
      <FrameShell open={open} className="mx-auto block w-full max-w-[560px] rounded-[1.5rem] border border-neutral-700 bg-neutral-900 p-3 shadow-2xl shadow-black/60">
        <div className="overflow-hidden rounded-xl bg-black">{img}</div>
      </FrameShell>
    );
  }

  if (screen.device === "print") {
    return (
      <FrameShell open={open} className="mx-auto block w-full max-w-[520px] bg-white p-0 shadow-2xl shadow-black/70">
        {img}
      </FrameShell>
    );
  }

  return (
    <FrameShell open={open} className="block w-full overflow-hidden rounded-lg border border-neutral-700 bg-neutral-900 shadow-2xl shadow-black/60">
      <div className="flex items-center gap-1.5 border-b border-neutral-800 px-3 py-2" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
      </div>
      {img}
    </FrameShell>
  );
}

/** Rows of screens: up to three phones, or two print pages (a spread), side by side. */
const PER_ROW: Partial<Record<CaseStudyScreen["device"], number>> = { phone: 3, print: 2 };

function groupScreens(screens: CaseStudyScreen[]) {
  const rows: CaseStudyScreen[][] = [];
  for (const screen of screens) {
    const last = rows[rows.length - 1];
    const max = PER_ROW[screen.device] ?? 1;
    if (max > 1 && last && last[0].device === screen.device && last.length < max) {
      last.push(screen);
    } else {
      rows.push([screen]);
    }
  }
  return rows;
}

function MetaItem({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <p className="mb-1 font-mono text-xs uppercase tracking-widest text-tertiary">{label}</p>
      <p className="font-sans text-body text-foreground">{value}</p>
    </div>
  );
}

export default function CaseStudyView({
  project,
  caseStudy,
}: {
  project: Project;
  caseStudy: CaseStudy;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [heroScreen, ...restScreens] = caseStudy.screens;
  const screenRows = groupScreens(restScreens);

  useEffect(() => {
    if (!rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        rootRef.current!.querySelectorAll(".cs-animate"),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [project.id]);

  return (
    <div ref={rootRef} className="min-h-screen bg-background pt-24">
      <MediaLightbox
        src={lightboxSrc || ""}
        alt={project.title}
        open={Boolean(lightboxSrc)}
        onClose={() => setLightboxSrc(null)}
      />

      {/* Overview */}
      <header className="mx-auto max-w-screen-xl px-6 pt-12 md:px-10 md:pt-20">
        <p className="cs-animate mb-4 font-mono text-xs uppercase tracking-widest text-tertiary">
          {project.category || "Product Design"} · Case study
        </p>
        <h1 className="cs-animate max-w-4xl font-serif text-h1 text-foreground md:text-5xl lg:text-6xl">
          {project.title}
        </h1>
        {caseStudy.summary && (
          <p className="cs-animate mt-6 max-w-3xl font-sans text-body-lg font-light leading-relaxed text-neutral-200 md:text-xl">
            {caseStudy.summary}
          </p>
        )}

        <div className="cs-animate mt-10 grid grid-cols-2 gap-6 border-y border-border py-6 md:grid-cols-5">
          <MetaItem label="Role" value={caseStudy.role} />
          <MetaItem label="Timeline" value={caseStudy.timeline} />
          <MetaItem label="Platform" value={caseStudy.platform} />
          <MetaItem label="Tools" value={caseStudy.tools.join(", ")} />
          {caseStudy.live_url && (
            <div>
              <p className="mb-1 font-mono text-xs uppercase tracking-widest text-tertiary">Live</p>
              <a
                href={caseStudy.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-body text-tertiary transition-colors duration-300 hover:text-foreground"
              >
                Visit
                <ArrowSquareOut size={16} />
              </a>
            </div>
          )}
        </div>
      </header>

      {heroScreen && (
        <div className="cs-animate mx-auto mt-12 max-w-screen-xl px-6 md:mt-16 md:px-10">
          <div className="rounded-xl bg-gradient-1 px-4 py-10 md:px-16 md:py-16">
            <DeviceFrame screen={heroScreen} onOpen={setLightboxSrc} eager />
            {heroScreen.caption && (
              <p className="mx-auto mt-6 max-w-2xl text-center font-sans text-body text-neutral-400">
                {heroScreen.caption}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-screen-xl px-6 py-16 md:px-10 md:py-24">
        {/* Problem */}
        {caseStudy.problem && (
          <section className="cs-animate mb-20 grid grid-cols-1 gap-6 md:mb-28 md:grid-cols-3 md:gap-12">
            <h2 className="font-serif text-h3 text-foreground">The problem</h2>
            <div className="space-y-4 md:col-span-2">
              <Paragraphs
                text={caseStudy.problem}
                className="font-sans text-body-lg font-light leading-relaxed text-neutral-200"
              />
            </div>
          </section>
        )}

        {/* Process */}
        {caseStudy.process.length > 0 && (
          <section className="mb-20 md:mb-28">
            <h2 className="cs-animate mb-10 font-serif text-h3 text-foreground">Process</h2>
            <ol className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
              {caseStudy.process.map((step, index) => (
                <li key={index} className="cs-animate border-t border-border pt-6">
                  <p className="mb-2 font-mono text-xs uppercase tracking-widest text-tertiary">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mb-3 font-serif text-h4 text-foreground md:text-xl">
                    {step.heading}
                  </h3>
                  <div className="space-y-3">
                    <Paragraphs
                      text={step.body}
                      className="font-sans text-body font-light leading-relaxed text-neutral-300 md:text-base"
                    />
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Key screens */}
        {screenRows.length > 0 && (
          <section className="mb-20 md:mb-28">
            <h2 className="cs-animate mb-10 font-serif text-h3 text-foreground">Key screens</h2>
            <div className="space-y-16 md:space-y-24">
              {screenRows.map((row, rowIndex) =>
                row[0].device === "phone" || row.length > 1 ? (
                  <div
                    key={rowIndex}
                    className={`cs-animate grid grid-cols-1 gap-10 ${
                      row.length === 2 ? "sm:grid-cols-2" : row.length >= 3 ? "sm:grid-cols-3" : ""
                    }`}
                  >
                    {row.map((screen, index) => (
                      <figure key={index}>
                        <DeviceFrame screen={screen} onOpen={setLightboxSrc} />
                        {screen.caption && (
                          <figcaption
                            className={`mx-auto mt-4 font-sans text-body text-neutral-400 ${
                              screen.device === "phone" ? "max-w-[300px]" : "max-w-[520px]"
                            }`}
                          >
                            {screen.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                ) : (
                  <figure key={rowIndex} className="cs-animate">
                    <DeviceFrame screen={row[0]} onOpen={setLightboxSrc} />
                    {row[0].caption && (
                      <figcaption className="mt-4 max-w-3xl font-sans text-body text-neutral-400 md:text-base">
                        {row[0].caption}
                      </figcaption>
                    )}
                  </figure>
                )
              )}
            </div>
          </section>
        )}

        {/* Outcome */}
        {caseStudy.outcome && (
          <section className="cs-animate mb-20 grid grid-cols-1 gap-6 rounded-xl bg-secondary p-8 md:mb-24 md:grid-cols-3 md:gap-12 md:p-12">
            <h2 className="font-serif text-h3 text-foreground">Outcome</h2>
            <div className="space-y-4 md:col-span-2">
              <Paragraphs
                text={caseStudy.outcome}
                className="font-sans text-body-lg font-light leading-relaxed text-neutral-200"
              />
            </div>
          </section>
        )}

        <div className="border-t border-border pt-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 font-sans text-label font-normal uppercase tracking-widest text-neutral-300 transition-colors duration-300 hover:text-tertiary"
          >
            <ArrowLeft size={18} weight="regular" />
            Back to Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
