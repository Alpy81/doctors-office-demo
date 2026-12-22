import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Home, Phone } from "lucide-react";
import "./NotFound.css";

export default function NotFound() {
  // === MARKER: NOTFOUND-NOINDEX ===
  // 404-Seite nicht von Suchmaschinen indexieren lassen
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  // === MARKER: NOTFOUND-JSX ===
  return (
    <section className="not-found">
      <div className="container">
        <div className="not-found__inner">
          <p className="not-found__code">404</p>
          <h1 className="not-found__title">Seite nicht gefunden</h1>
          <p className="not-found__text">
            Die gewünschte Seite existiert leider nicht oder wurde verschoben.
            Über die Startseite finden Sie schnell zurück.
          </p>
          <div className="not-found__actions">
            <NavLink to="/" className="not-found__btn not-found__btn--primary">
              <Home size={18} />
              Zur Startseite
            </NavLink>
            <NavLink
              to="/kontakt"
              className="not-found__btn not-found__btn--secondary"
            >
              <Phone size={18} />
              Kontakt
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
}
