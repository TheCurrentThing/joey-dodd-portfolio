import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../../lib/database";
import type { Project } from "../../types/project";
import { orderProjects } from "./portfolio";

/** Previous / next project in portfolio order, plus a way back to all work. */
export default function ProjectPager({ slug }: { slug: string }) {
  const [list, setList] = useState<Project[]>([]);

  useEffect(() => {
    let mounted = true;
    projects.getAll().then(({ data }) => {
      if (mounted && data) setList(orderProjects(data));
    });
    return () => {
      mounted = false;
    };
  }, []);

  const at = list.findIndex((project) => project.slug === slug);
  const previous = at > 0 ? list[at - 1] : list[list.length - 1];
  const next = at >= 0 && at < list.length - 1 ? list[at + 1] : list[0];

  return (
    <nav className="rd-pager rd-shell" aria-label="More projects">
      {at >= 0 && list.length > 1 && previous && next ? (
        <>
          <Link className="rd-pager-link" to={`/portfolio/${previous.slug}`}>
            <span className="rd-eyebrow">← Previous</span>
            <strong>{previous.title}</strong>
          </Link>
          <Link className="rd-pager-all rd-text-link" to="/portfolio">
            All work
          </Link>
          <Link className="rd-pager-link rd-pager-next" to={`/portfolio/${next.slug}`}>
            <span className="rd-eyebrow">Next →</span>
            <strong>{next.title}</strong>
          </Link>
        </>
      ) : (
        <Link className="rd-pager-all rd-text-link" to="/portfolio">
          All work
        </Link>
      )}
    </nav>
  );
}
