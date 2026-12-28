import { NavLink } from "react-router-dom";
import {
  Syringe,
  ShieldCheck,
  Users,
  Sun,
  ClipboardList,
  ArrowRight,
  ChevronRight,
  Wind,
  Flame,
  Thermometer,
  Brain,
  Bug,
  CalendarCheck,
  Globe,
  Plane,
  Info,
} from "lucide-react";
import "../../components/LeistungPage/LeistungPage.css";
import HeroSlider from "../../components/LeistungPage/HeroSlider";
import impfpass from "../../assets/images/impfpass.webp";
import blutabnahme from "../../assets/images/blutabnahme.webp";

const heroSlides = [
  {
    src: impfpass,
    alt: "Impfpass in der Praxis Chadli",
  },
  {
    src: blutabnahme,
    alt: "Blutabnahme in der Praxis Chadli",
  },
];

const impfungen = [
  {
    icon: <ShieldCheck size={20} />,
    title: "Grund- und Auffrischimpfungen",
    text: "Tetanus, Diphtherie, Pertussis (Keuchhusten), Poliomyelitis, Masern, Mumps, Röteln, Hepatitis B und Varizellen (Windpocken).",
  },
  {
    icon: <Sun size={20} />,
    title: "Saisonale Impfungen",
    text: "Grippeschutzimpfung (Influenza) und COVID-19.",
  },
  {
    icon: <Wind size={20} />,
    title: "Pneumokokken-Impfung",
    text: "Schutz vor schweren Pneumokokken-Erkrankungen.",
  },
  {
    icon: <Flame size={20} />,
    title: "Herpes-Zoster-Impfung",
    text: "Schutz vor Gürtelrose.",
  },
  {
    icon: <Thermometer size={20} />,
    title: "RSV-Impfung",
    text: "Schutz vor Erkrankungen durch das Respiratorische Synzytial-Virus bei Personen mit entsprechender Impfempfehlung.",
  },
  {
    icon: <Users size={20} />,
    title: "HPV-Impfung",
    text: "Schutz vor HPV-bedingten Erkrankungen bei Mädchen und Jungen.",
  },
  {
    icon: <Brain size={20} />,
    title: "Meningokokken-Impfung",
    text: "Schutz vor schweren Meningokokken-Erkrankungen.",
  },
  {
    icon: <Bug size={20} />,
    title: "FSME-Impfung",
    text: "Schutz vor Frühsommer-Meningoenzephalitis.",
  },
  {
    icon: <ClipboardList size={20} />,
    title: "Impfpasskontrolle und Impfberatung",
    text: "Überprüfung Ihres aktuellen Impfstatus und Ergänzung fehlender Impfungen.",
  },
  {
    icon: <CalendarCheck size={20} />,
    title: "Individueller Impfplan",
    text: "Abgestimmt auf Ihr Alter, Ihren Gesundheitszustand und Ihre Lebenssituation.",
  },
];

const reiseangebot = [
  {
    icon: <Globe size={20} />,
    text: "Individuelle reisemedizinische Beratung",
  },
  {
    icon: <ShieldCheck size={20} />,
    text: "Überprüfung des vorhandenen Impfschutzes",
  },
  {
    icon: <CalendarCheck size={20} />,
    text: "Erstellung eines individuellen Reiseimpfplans",
  },
  {
    icon: <Syringe size={20} />,
    text: "Reiseimpfungen, beispielsweise gegen Hepatitis A, Tollwut und Typhus",
  },
  {
    icon: <Plane size={20} />,
    text: "Empfehlungen zur Gesundheitsvorsorge während Ihrer Reise",
  },
];

const weitereLeistungen = [
  { label: "Hausärztliche Versorgung", path: "/leistungen/hausaerztlich" },
  { label: "Vorsorge & Check-up", path: "/leistungen/vorsorge" },
  { label: "Internistische Leistungen", path: "/leistungen/internistisch" },
  { label: "IGeL-Leistungen", path: "/leistungen/igel" },
  { label: "DMP-Programme", path: "/leistungen/dmp" },
];

export default function Impfungen() {
  return (
    <>
      {/* Hero */}
      <section className="leistung-hero leistung-hero--slider">
        <div className="leistung-hero__overlay" />
        <div className="leistung-hero__deco">
          <div className="leistung-hero__deco-circle leistung-hero__deco-circle--1" />
          <div className="leistung-hero__deco-circle leistung-hero__deco-circle--2" />
        </div>
        <div className="leistung-hero__content">
          <div className="leistung-hero__text">
            <div className="leistung-hero__breadcrumb">
              <NavLink to="/">Startseite</NavLink>
              <ChevronRight size={14} />
              <span>Leistungen</span>
              <ChevronRight size={14} />
              <span>Impfungen und Reisemedizin</span>
            </div>
            <div className="leistung-hero__tag">
              <Syringe size={14} />
              Impfschutz und Prävention
            </div>
            <h1 className="leistung-hero__title">Impfungen und Reisemedizin</h1>
            <p className="leistung-hero__subtitle">
              Ein guter Impfschutz ist ein wichtiger Bestandteil der
              Gesundheitsvorsorge. Impfungen schützen nicht nur Sie selbst,
              sondern auch Ihre Familie und Ihr Umfeld.
            </p>
          </div>
          <HeroSlider slides={heroSlides} />
        </div>
      </section>

      {/* Main */}
      <section className="leistung-main">
        <div className="container">
          <div className="leistung-main__inner">
            {/* Content */}
            <div className="leistung-content">
              <p className="leistung-content__intro">
                In der Praxis Chadli beraten wir Sie individuell zu empfohlenen
                Schutzimpfungen gemäß den Empfehlungen der Ständigen
                Impfkommission (STIKO). Dabei berücksichtigen wir Ihr Alter,
                Ihren Gesundheitszustand, mögliche Vorerkrankungen und Ihre
                persönlichen Bedürfnisse.
              </p>

              {/* Impfangebot */}
              <div>
                <h2 className="leistung-content__section-title">
                  Unser Impfangebot im Überblick
                </h2>
                <div className="leistung-list">
                  {impfungen.map((item, i) => (
                    <div className="leistung-list__item" key={i}>
                      <div className="leistung-list__icon">{item.icon}</div>
                      <span className="leistung-list__text">
                        <strong>{item.title}:</strong> {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reiseimpfungen & reisemedizinische Beratung */}
              <div>
                <h2 className="leistung-content__section-title">
                  Reiseimpfungen und reisemedizinische Beratung
                </h2>

                <div className="leistung-note">
                  <Info size={20} className="leistung-note__icon" />
                  <div className="leistung-note__body">
                    <span className="leistung-note__label">
                      IGeL-Leistungen
                    </span>
                    <p className="leistung-note__text">
                      Selbstzahlerleistungen
                    </p>
                  </div>
                </div>

                <p
                  className="leistung-content__intro"
                  style={{ marginTop: "var(--space-md)" }}
                >
                  Eine gute gesundheitliche Vorbereitung ist besonders bei
                  Reisen ins Ausland wichtig. Wir beraten Sie individuell über
                  mögliche Gesundheitsrisiken, empfohlene Reiseimpfungen und
                  geeignete Schutzmaßnahmen für Ihr Reiseziel.
                </p>

                <p
                  className="leistung-content__intro"
                  style={{
                    marginTop: "var(--space-md)",
                    marginBottom: "var(--space-md)",
                    fontWeight: 600,
                  }}
                >
                  Unser Angebot umfasst:
                </p>

                <div className="leistung-list">
                  {reiseangebot.map((item, i) => (
                    <div className="leistung-list__item" key={i}>
                      <div className="leistung-list__icon">{item.icon}</div>
                      <span className="leistung-list__text">{item.text}</span>
                    </div>
                  ))}
                </div>

                <p
                  className="leistung-content__intro"
                  style={{ marginTop: "var(--space-md)" }}
                >
                  Bitte vereinbaren Sie Ihren Beratungstermin möglichst
                  frühzeitig vor Reisebeginn.
                </p>
              </div>

              {/* Kostenübernahme */}
              <div>
                <h2 className="leistung-content__section-title">
                  Kostenübernahme
                </h2>
                <p className="leistung-content__intro">
                  Die von der gesetzlichen Krankenversicherung vorgesehenen
                  Schutzimpfungen werden bei entsprechender Indikation von den
                  gesetzlichen Krankenkassen übernommen.
                </p>
                <p
                  className="leistung-content__intro"
                  style={{ marginTop: "var(--space-md)" }}
                >
                  Reisemedizinische Beratungen und Reiseimpfungen für private
                  Auslandsreisen sind in der Regel individuelle
                  Gesundheitsleistungen (IGeL). Viele Krankenkassen erstatten
                  diese Kosten ganz oder teilweise. Bitte informieren Sie sich
                  vorab bei Ihrer Krankenkasse.
                </p>
                <p
                  className="leistung-content__intro"
                  style={{ marginTop: "var(--space-md)" }}
                >
                  Über die voraussichtlichen Kosten informieren wir Sie vor
                  Beginn der Behandlung.
                </p>
              </div>

              {/* Termin */}
              <div>
                <h2 className="leistung-content__section-title">
                  Termin zur Impfberatung vereinbaren
                </h2>
                <p className="leistung-content__intro">
                  Bitte bringen Sie zu Ihrem Termin Ihren Impfpass mit. Wir
                  beraten Sie gerne und unterstützen Sie dabei, Ihren Impfschutz
                  auf dem aktuellen Stand zu halten.
                </p>

                <div className="leistung-hint">
                  <div className="leistung-hint__text">
                    <span className="leistung-hint__label">Impfberatung</span>
                    <span className="leistung-hint__title">
                      Termin zur Impfberatung anfragen
                    </span>
                  </div>
                  <NavLink to="/kontakt" className="leistung-hint__btn">
                    Termin anfragen
                    <ArrowRight size={16} />
                  </NavLink>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="leistung-sidebar">
              {/* Weitere Leistungen */}
              <div className="leistung-sidebar__card">
                <h3 className="leistung-sidebar__title">Weitere Leistungen</h3>
                <div className="leistung-sidebar__links">
                  {weitereLeistungen.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className="leistung-sidebar__link"
                    >
                      <ArrowRight size={15} />
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
