import { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import "./Navbar.css";
import logo from "../../assets/images/logo.png";
import ClosingModal from "../ClosingModal/ClosingModal";

const leistungen = [
  { label: "Hausärztliche Versorgung", path: "/leistungen/hausaerztlich" },
  { label: "Internistische Leistungen", path: "/leistungen/internistisch" },
  { label: "DMP-Programme", path: "/leistungen/dmp" },
  { label: "Diabetologie", path: "/leistungen/diabetologie" },
  {
    label: "Vorsorge- & Check-up-Untersuchungen",
    path: "/leistungen/vorsorge",
  },
  { label: "Impfungen & Reisemedizin", path: "/leistungen/impfungen" },
  {
    label: "Psychosomatische Grundversorgung",
    path: "/leistungen/psychosomatik",
  },
  { label: "Adipositas-Therapie", path: "/leistungen/adipositas" },
  { label: "Arterielle Hypertonie", path: "/leistungen/hypertonie" },
  { label: "IGeL-Leistungen", path: "/leistungen/igel" },
];

const diabetologie = [
  { label: "Diabetologie", path: "/leistungen/diabetologie" },
  { label: "DMP-Programme", path: "/leistungen/dmp" },
  { label: "Diabetes-Schulungen", path: "/leistungen/schulungen-diabetes" },
];
const schulungen = [
  { label: "Diabetes-Schulungen", path: "/leistungen/schulungen-diabetes" },
  { label: "Hypertonie-Schulungen", path: "/leistungen/schulungen-hypertonie" },
  { label: "Asthma-Schulung", path: "/leistungen/schulungen-asthma" },
  {
    label: "Herzinsuffizienz-Schulung",
    path: "/leistungen/schulungen-herzinsuffizienz",
  },
];

const praxis = [
  { label: "Über uns", path: "/praxis", modal: false },
  { label: "Aktuelles", path: "", modal: true },
  { label: "Team", path: "/vita", modal: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accordionOpen, setAccordionOpen] = useState(false);
  const [diabetologieOpen, setDiabetologieOpen] = useState(false);
  const [schulungenOpen, setSchulungenOpen] = useState(false);
  const [praxisOpen, setPraxisOpen] = useState(false);
  // ── ClosingModal State ──
  const [closingOpen, setClosingOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isDiabetologiePage = location.pathname === "/leistungen/diabetologie";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-Lock wenn Mobile-Menu offen
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  const handleDropdownItemClick = (path: string) => {
    navigate(path);
    closeMobile();
  };

  // ── Mobile: Praxis-Eintrag (Seite oder Modal) ──
  const handlePraxisMobileClick = (item: (typeof praxis)[number]) => {
    if (item.modal) {
      closeMobile();
      setClosingOpen(true);
    } else {
      handleDropdownItemClick(item.path);
    }
  };

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <NavLink to="/" className="navbar__logo" onClick={closeMobile}>
          <div className="navbar__logo-wrapper">
            <div className="navbar__logo-row">
              <span className="navbar__logo-name">Praxis</span>
              <img src={logo} alt="Praxis Logo" />
              <span className="navbar__logo-name">Chadli</span>
            </div>
          </div>
        </NavLink>
        {/* Desktop Navigation */}
        <nav className="navbar__nav">
          {/* Praxis Dropdown */}
          <div className="navbar__dropdown">
            <button className="navbar__dropdown-trigger">
              Praxis
              <ChevronDown className="navbar__dropdown-icon" size={16} />
            </button>
            <div className="navbar__dropdown-menu">
              {praxis.map((item) =>
                item.modal ? (
                  <button
                    key={item.label}
                    type="button"
                    className="navbar__dropdown-item"
                    onClick={() => setClosingOpen(true)}
                  >
                    {item.label}
                  </button>
                ) : (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className="navbar__dropdown-item"
                  >
                    {item.label}
                  </NavLink>
                ),
              )}
            </div>
          </div>

          {/* Leistungen Dropdown */}
          <div className="navbar__dropdown">
            <button className="navbar__dropdown-trigger">
              Leistungen
              <ChevronDown className="navbar__dropdown-icon" size={16} />
            </button>
            <div className="navbar__dropdown-menu">
              {leistungen.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="navbar__dropdown-item"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Diabetologie Dropdown */}
          <div className="navbar__dropdown">
            <button className="navbar__dropdown-trigger">
              Diabetologie
              <ChevronDown className="navbar__dropdown-icon" size={16} />
            </button>
            <div className="navbar__dropdown-menu">
              {diabetologie.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="navbar__dropdown-item"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
          {/* Schulungen Dropdown */}
          <div className="navbar__dropdown">
            <button className="navbar__dropdown-trigger">
              Schulungen
              <ChevronDown className="navbar__dropdown-icon" size={16} />
            </button>
            <div className="navbar__dropdown-menu">
              {schulungen.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="navbar__dropdown-item"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
          {/* Karriere links neben Kontakt */}
          <NavLink to="/karriere" className="navbar__link">
            Karriere
          </NavLink>
          <NavLink to="/kontakt" className="navbar__link">
            Kontakt
          </NavLink>
        </nav>
        {/* CTA */}
        {isDiabetologiePage && (
          <NavLink to="/kontakt" className="navbar__cta">
            Termin vereinbaren
          </NavLink>
        )}
        {/* Burger */}
        <button
          className={`navbar__burger ${mobileOpen ? "open" : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menü öffnen"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${mobileOpen ? "open" : ""}`}>
        {/* Leistungen Accordion */}
        <div className="navbar__mobile-accordion">
          <button
            className="navbar__mobile-accordion-trigger"
            onClick={() => setAccordionOpen(!accordionOpen)}
          >
            Leistungen
            <ChevronDown
              size={18}
              style={{
                transform: accordionOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            />
          </button>
          {accordionOpen && (
            <div className="navbar__mobile-accordion-items">
              {leistungen.map((item) => (
                <button
                  key={item.path}
                  className="navbar__mobile-accordion-item"
                  onClick={() => handleDropdownItemClick(item.path)}
                  style={{
                    background: "none",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Praxis Accordion */}
        <div className="navbar__mobile-accordion">
          <button
            className="navbar__mobile-accordion-trigger"
            onClick={() => setPraxisOpen(!praxisOpen)}
          >
            Praxis
            <ChevronDown
              size={18}
              style={{
                transform: praxisOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            />
          </button>
          {praxisOpen && (
            <div className="navbar__mobile-accordion-items">
              {praxis.map((item) => (
                <button
                  key={item.label}
                  className="navbar__mobile-accordion-item"
                  onClick={() => handlePraxisMobileClick(item)}
                  style={{
                    background: "none",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="navbar__mobile-accordion">
          <button
            className="navbar__mobile-accordion-trigger"
            onClick={() => setDiabetologieOpen(!diabetologieOpen)}
          >
            Diabetologie
            <ChevronDown
              size={18}
              style={{
                transform: diabetologieOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            />
          </button>
          {diabetologieOpen && (
            <div className="navbar__mobile-accordion-items">
              {diabetologie.map((item) => (
                <button
                  key={item.path}
                  className="navbar__mobile-accordion-item"
                  onClick={() => handleDropdownItemClick(item.path)}
                  style={{
                    background: "none",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="navbar__mobile-accordion">
          <button
            className="navbar__mobile-accordion-trigger"
            onClick={() => setSchulungenOpen(!schulungenOpen)}
          >
            Schulungen
            <ChevronDown
              size={18}
              style={{
                transform: schulungenOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            />
          </button>
          {schulungenOpen && (
            <div className="navbar__mobile-accordion-items">
              {schulungen.map((item) => (
                <button
                  key={item.path}
                  className="navbar__mobile-accordion-item"
                  onClick={() => handleDropdownItemClick(item.path)}
                  style={{
                    background: "none",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <NavLink
          to="/karriere"
          className="navbar__mobile-link"
          onClick={closeMobile}
        >
          Karriere
        </NavLink>
        <NavLink
          to="/kontakt"
          className="navbar__mobile-link"
          onClick={closeMobile}
        >
          Kontakt
        </NavLink>

        <NavLink
          to="/kontakt"
          className="navbar__mobile-cta"
          onClick={closeMobile}
        >
          Termin vereinbaren
        </NavLink>
      </div>

      {/* ── ClosingModal (Praxisschließzeiten) ── */}
      <ClosingModal open={closingOpen} onClose={() => setClosingOpen(false)} />
    </header>
  );
}
