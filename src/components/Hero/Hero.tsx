import { NavLink } from "react-router-dom";
import { Activity } from "lucide-react";
import "./Hero.css";
import praxisteam from "../../assets/images/praxisteam.jpg";
import arztUndAerztin from "../../assets/images/arzt-und-aerztin.jpg";

export default function Hero() {
  return (
    <section className="hero">
      {/* Hintergrundbild */}
      <div className="hero__bg">
        <img src={praxisteam} alt="Praxisteam" />
      </div>

      {/* Overlay */}
      <div className="hero__overlay" />

      {/* Dekorative Kreise */}
      <div className="hero__deco">
        <div className="hero__deco-circle hero__deco-circle--1" />
        <div className="hero__deco-circle hero__deco-circle--2" />
        <div className="hero__deco-circle hero__deco-circle--3" />
      </div>

      {/* Content */}
      <div className="hero__content">
        {/* Linke Seite */}
        <div className="hero__left">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Ihre Gesundheit in guten Händen
          </div>

          <h1 className="hero__title">
            Medizin mit Kompetenz.{" "}
            <span className="hero__title-accent">Zeit für Menschen.</span>
          </h1>

          <p className="hero__subtitle" style={{ marginBottom: "0.01em" }}>
            Willkommen in der Praxis Chadli in{" "}
            <span className="hero__nowrap">Frankfurt-Fechenheim</span>.
          </p>
          <p className="hero__subtitle" style={{ marginBottom: "0.01em" }}>
            Wir sind eine{" "}
            <span id="spezial">diabetologische Schwerpunktpraxis</span> und
            hausärztlich-internistische Praxis. Wir verbinden moderne Medizin
            mit persönlicher Betreuung und begleiten Sie individuell in allen
            Fragen rund um Ihre Gesundheit.
          </p>
          <p className="hero__subtitle"></p>

          {/* Buttons */}
          <div className="hero__actions">
            <NavLink
              to="/leistungen/diabetologie"
              className="hero__btn hero__btn--outline"
            >
              <Activity size={18} />
              Unsere Leistungen
            </NavLink>
          </div>
        </div>

        {/* Rechte Seite */}
        <div className="hero__right">
          <div className="hero__image-card">
            {/* Hauptbild */}
            <div className="hero__image-frame">
              <img src={arztUndAerztin} alt="Arzt und Ärztin" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
