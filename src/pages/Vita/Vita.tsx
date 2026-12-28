import { NavLink } from "react-router-dom";
import { Users, ChevronRight, User, GraduationCap } from "lucide-react";
import "./Vita.css";
import doktorVita from "../../assets/images/doktor-vita.webp";
import nawelVita from "../../assets/images/nawel-vita.webp";
import karolinaVita from "../../assets/images/karolina.webp";
import neljaVita from "../../assets/images/nelja.webp";
import dibaVita from "../../assets/images/diba.webp";

// Akademische Abschlüsse Nawel Chiali
const abschluesse = [
  {
    title: "Master - Ernährungswissenschaften",
    focus: "Fachrichtung: Ernährungsphysiologie und Gesundheit",
  },
  {
    title: "Master - Gesundheitswissenschaften",
    focus: "Schwerpunkt: Humanpathologie",
  },
  {
    title: "Biologie (Bachelor Ebene)",
    focus: "Fachrichtung: Zelluläre Biologie und Genetik",
  },
];

// Qualifikationen Chadli
const qualifikationen = [
  "Facharzt für Innere Medizin",
  "Diabetologe DDG/LÄKH",
  "Hypertensiologe DHL",
  "Adiposiologe DAG/DDG",
  "Notarzt",
];

export default function Vita() {
  return (
    <>
      {/* Hero */}
      <section className="team-page-hero">
        <div className="team-page-hero__overlay" />
        <div className="team-page-hero__deco">
          <div className="team-page-hero__deco-circle team-page-hero__deco-circle--1" />
          <div className="team-page-hero__deco-circle team-page-hero__deco-circle--2" />
        </div>
        <div className="team-page-hero__content">
          <div className="team-page-hero__breadcrumb">
            <NavLink to="/">Startseite</NavLink>
            <ChevronRight size={14} />
            <span>Team</span>
          </div>
          <div className="team-page-hero__tag">
            <Users size={14} />
            Unser Team
          </div>
          <h1 className="team-page-hero__title">
            Menschen, denen Sie{" "}
            <span style={{ whiteSpace: "nowrap" }}>vertrauen können</span>
          </h1>
          <p className="team-page-hero__subtitle">
            Hinter jeder guten Praxis stehen Menschen mit Leidenschaft. Lernen
            Sie das Team der Praxis Chadli kennen — kompetent, herzlich und
            immer für Sie da.
          </p>
        </div>
      </section>

      {/* Main */}
      <section className="team-page-main">
        <div className="container">
          {/* ── Arzt ── */}
          <div className="team-page-section">
            <h2 className="team-page-section-title">Unser Praxisteam</h2>
            <div className="team-page-divider" aria-hidden="true">
              <span className="team-page-divider__line" />
              <span className="team-page-divider__dot" />
              <span className="team-page-divider__line" />
            </div>
            <div className="team-page-doctor">
              <div className="team-page-doctor__image">
                <img
                  className="team-page-doctor__img"
                  src={doktorVita}
                  alt="Fayçal Chadli, Arzt und Praxisinhaber"
                />
              </div>
              <div className="team-page-doctor__body">
                <span className="team-page-doctor__role">
                  Arzt und Praxisinhaber
                </span>
                <h2 className="team-page-doctor__name">
                  Herr Docteur en Médecine/Univ. Oran Fayçal Chadli
                </h2>
                <ul className="team-page-doctor__qualis">
                  {qualifikationen.map((q) => (
                    <li className="team-page-card__degree" key={q}>
                      <div className="team-page-card__degree-text">
                        <span className="team-page-card__degree-title">
                          {q}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ── Praxismanagement ── */}
          <div className="team-page-section">
            <span className="team-page-eyebrow">Ärztliches Team</span>

            <div className="team-page-grid team-page-grid--one">
              <div className="team-page-card">
                <div className="team-page-card__image">
                  <div className="team-page-card__image-placeholder">
                    <User size={32} />
                  </div>
                </div>
                <div className="team-page-card__body">
                  <h3 className="team-page-card__name">Rami Srour</h3>
                  <span className="team-page-card__role">
                    Arzt in Weiterbildung
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Praxismanagement ── */}
          <div className="team-page-section">
            <span className="team-page-eyebrow">Praxismanagement</span>
            <h2 className="team-page-section-title">
              Organisation und Leitung
            </h2>
            <div className="team-page-grid team-page-grid--one">
              <div className="team-page-card">
                <div className="team-page-card__image">
                  <img
                    className="team-page-card__img"
                    src={nawelVita}
                    alt="Nawel Chiali, Praxismanagerin"
                  />
                </div>
                <div className="team-page-card__body">
                  <h3 className="team-page-card__name">Nawel Chiali</h3>
                  <span className="team-page-card__role">
                    Praxismanagerin (IHK)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Diabetesberatung ── */}
          <div className="team-page-section">
            <span className="team-page-eyebrow">Diabetesberatung</span>
            <h2 className="team-page-section-title">Beratung und Schulung</h2>
            <div className="team-page-grid team-page-grid--two">
              <div className="team-page-card">
                <div className="team-page-card__image">
                  <img
                    className="team-page-card__img"
                    src={nawelVita}
                    alt="Nawel Chiali, Praxismanagerin"
                  />
                </div>
                <div className="team-page-card__body">
                  <h3 className="team-page-card__name">Nawel Chiali</h3>
                  <span className="team-page-card__role">
                    Diabetesberaterin DDG
                  </span>
                  <span className="team-page-card__extra-title">
                    Akademischer Hintergrund:
                  </span>
                  {/* Abschlüsse */}
                  <ul className="team-page-card__degrees">
                    {abschluesse.map((a) => (
                      <li className="team-page-card__degree" key={a.title}>
                        <div className="team-page-card__degree-icon">
                          <GraduationCap size={16} />
                        </div>
                        <div className="team-page-card__degree-text">
                          <span className="team-page-card__degree-title">
                            {a.title}
                          </span>
                          <span className="team-page-card__degree-focus">
                            {a.focus}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Christine Simon */}
              <div className="team-page-card">
                <div className="team-page-card__image">
                  <div className="team-page-card__image-placeholder">
                    <User size={32} />
                  </div>
                </div>
                <div className="team-page-card__body">
                  <h3 className="team-page-card__name">Christine Simon</h3>
                  <span className="team-page-card__role">
                    Diabetesberatung DDG
                  </span>
                  <p className="team-page-card__extra">
                    Medizinische Fachangestellte (MFA)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Medizinische Fachangestellte ── */}
          <div className="team-page-section">
            <span className="team-page-eyebrow">
              Medizinische Fachangestellte
            </span>

            <div className="team-page-grid">
              <div className="team-page-card">
                <div className="team-page-card__image">
                  <div className="team-page-card__image-placeholder">
                    <User size={32} />
                  </div>
                </div>
                <div className="team-page-card__body">
                  <h3 className="team-page-card__name">Diana Masalchi</h3>
                  <span className="team-page-card__role">
                    Medizinische Fachangestellte{" "}
                    <span style={{ whiteSpace: "nowrap" }}>
                      (in Ausbildung)
                    </span>
                  </span>
                </div>
              </div>

              <div className="team-page-card">
                <div className="team-page-card__image">
                  <img
                    className="team-page-card__img team-page-card__img--portrait"
                    src={karolinaVita}
                    alt="Karolina Strazebski, Medizinische Fachangestellte"
                  />
                </div>
                <div className="team-page-card__body">
                  <h3 className="team-page-card__name">Karolina Strazebski</h3>
                  <span className="team-page-card__role">
                    Medizinische Fachangestellte
                  </span>
                </div>
              </div>

              <div className="team-page-card">
                <div className="team-page-card__image">
                  <img
                    className="team-page-card__img team-page-card__img--portrait"
                    src={neljaVita}
                    alt="Nelja Zgodic, Medizinische Fachangestellte"
                  />
                </div>
                <div className="team-page-card__body">
                  <h3 className="team-page-card__name">Nelja Zgodic</h3>
                  <span className="team-page-card__role">
                    Medizinische Fachangestellte
                  </span>
                  <p className="team-page-card__extra">Derzeit in Elternzeit</p>
                </div>
              </div>

              <div className="team-page-card">
                <div className="team-page-card__image">
                  <img
                    className="team-page-card__img team-page-card__img--portrait"
                    src={dibaVita}
                    alt="Diba Zeyrek, Medizinische Fachangestellte"
                  />
                </div>
                <div className="team-page-card__body">
                  <h3 className="team-page-card__name">Diba Zeyrek</h3>
                  <span className="team-page-card__role">
                    Medizinische Fachangestellte
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
