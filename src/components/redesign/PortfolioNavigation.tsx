import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SCHOOL_ENABLED } from "../../lib/features";
import {
  disciplines,
  disciplineLabels,
  selectedWork,
  type Discipline,
} from "./work";
import "./redesign.css";

export default function PortfolioNavigation() {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<Discipline>("Commercial");
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const work =
    selectedWork.find((item) => item.discipline === preview) || selectedWork[0];
  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  return (
    <header
      ref={header}
      className="redesign rd-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <a className="rd-skip" href="#main-content">
        Skip to content
      </a>
      <nav className="rd-nav rd-shell" aria-label="Main navigation">
        <Link className="rd-wordmark" to="/" aria-label="Joey Dodd — Home">
          JD<span className="rd-period rd-period-accent">.</span>
        </Link>
        <span className="rd-nav-name">
          Joey Dodd
          <br />
          <small>Independent creative</small>
        </span>
        <div className="rd-nav-links">
          <button
            ref={trigger}
            aria-expanded={open}
            aria-controls="work-navigation"
            onClick={() => setOpen((value) => !value)}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setOpen(true);
              }
            }}
          >
            Work <span aria-hidden="true">{open ? "−" : "+"}</span>
          </button>
          <Link to="/#about">About</Link>
          {SCHOOL_ENABLED && <Link to="/learn">Learn</Link>}
          <Link to="/contact">Let’s talk</Link>
        </div>
      </nav>
      {open && (
        <div id="work-navigation" className="rd-work-menu rd-shell">
          <div>
            <p className="rd-eyebrow">A practice across disciplines</p>
            <ul>
              {disciplines.map((discipline) => (
                <li key={discipline}>
                  <Link
                    to={
                      discipline === "All"
                        ? "/portfolio"
                        : `/portfolio?discipline=${discipline}`
                    }
                    onFocus={() => setPreview(discipline)}
                    onPointerEnter={() => setPreview(discipline)}
                  >
                    {disciplineLabels[discipline]}
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="rd-text-link" to="/portfolio">
              Explore the full portfolio
            </Link>
          </div>
          <figure className="rd-nav-preview" aria-hidden="true">
            <img src={work.image} alt="" width="480" height="360" />
            <figcaption>
              {work.title}
              <span>{disciplineLabels[work.discipline]}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </header>
  );
}
