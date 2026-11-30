import { Link, useLocation } from "react-router-dom";
import "./redesign.css";

export default function SiteFooter() {
  // The contact page is already the conversation; skip the call to action there.
  const onContact = useLocation().pathname === "/contact";
  return (
    <footer className={`redesign rd-footer ${onContact ? "is-compact" : ""}`}>
      <div className="rd-shell">
        {!onContact && (
          <>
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
          </>
        )}
        <div className="rd-footer-bottom">
          <p>© {new Date().getFullYear()} Joey Dodd</p>
          <a href="https://joeydodd.artstation.com/">ArtStation</a>
          <a href="https://www.linkedin.com/in/joey-dodd-014b9961/">LinkedIn</a>
          <a href="#main-content">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
