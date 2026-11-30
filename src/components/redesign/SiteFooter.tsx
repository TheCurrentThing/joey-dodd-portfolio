import { Link } from "react-router-dom";
import "./redesign.css";

export default function SiteFooter() {
  return (
    <footer className="redesign rd-footer">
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
          <a href="https://www.linkedin.com/in/joey-dodd-014b9961/">LinkedIn</a>
          <a href="#main-content">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
