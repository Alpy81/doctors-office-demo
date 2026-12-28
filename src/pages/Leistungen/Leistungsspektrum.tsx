import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { DOCTOLIB_URL } from "../../config/doctolib";
import {
  Microscope,
  Droplets,
  FlaskConical,
  Dna,
  Activity,
  ShieldCheck,
  TestTube,
  Salad,
  Pill,
  Syringe,
  Gauge,
  Cpu,
  Target,
  Smartphone,
  TrendingUp,
  Timer,
  HeartHandshake,
  ClipboardCheck,
  Footprints,
  Hand,
  Zap,
  Stethoscope,
  Eye,
  Users,
  Baby,
  HeartPulse,
  Heart,
  CalendarCheck,
  BookOpen,
  Lightbulb,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import "../../components/LeistungPage/LeistungPage.css";
import HeroSlider from "../../components/LeistungPage/HeroSlider";
import diabetesTest from "../../assets/images/diabetes-test.webp";
import diabetesSet from "../../assets/images/diabetes-set.webp";
import feed from "../../assets/images/feed.webp";
import control from "../../assets/images/control.webp";

type Item = { icon: ReactNode; text: string };

const heroSlides = [
  {
    src: diabetesTest,
    alt: "Diabetes-Test in der Praxis Chadli",
  },
  {
    src: diabetesSet,
    alt: "Diabetes-Set in der Praxis Chadli",
  },
  {
    src: feed,
    alt: "Einblick in die Praxis Chadli",
  },
  {
    src: control,
    alt: "Einblick in die Praxis Chadli",
    position: "center 40%",
  },
];

const diagnostik: Item[] = [
  {
    icon: <Microscope size={20} />,
    text: "Früherkennung und Differenzierung verschiedener Diabetesformen",
  },
  {
    icon: <Droplets size={20} />,
    text: "Nüchternblutzucker- und HbA1c-Bestimmung",
  },
  {
    icon: <FlaskConical size={20} />,
    text: "Oraler Glukosetoleranztest (oGTT)",
  },
  {
    icon: <Dna size={20} />,
    text: "Bestimmung von C-Peptid und Diabetes-Autoantikörpern",
  },
  {
    icon: <Activity size={20} />,
    text: "Berechnung des HOMA-Index zur Abklärung einer möglichen Insulinresistenz bei entsprechender Indikation",
  },
  {
    icon: <ShieldCheck size={20} />,
    text: "Screening bei Risikopatienten zur Früherkennung von Prädiabetes und metabolischem Syndrom",
  },
  { icon: <TestTube size={20} />, text: "Diabetesspezifische Labordiagnostik" },
];

const therapie: Item[] = [
  {
    icon: <Salad size={20} />,
    text: "Diabetesspezifische Ernährungs- und Bewegungstherapie",
  },
  { icon: <Pill size={20} />, text: "Orale antidiabetische Therapie" },
  {
    icon: <Syringe size={20} />,
    text: "GLP-1-Rezeptor-Agonisten und duale GIP/GLP-1-Rezeptor-Agonisten",
  },
  {
    icon: <Droplets size={20} />,
    text: "Insulintherapie (CT, BOT, SIT, ICT)",
  },
  { icon: <Gauge size={20} />, text: "Insulinpumpentherapie (CSII)" },
  {
    icon: <Cpu size={20} />,
    text: "Automatisierte Insulinabgabesysteme (AID-Systeme)",
  },
  {
    icon: <Target size={20} />,
    text: "Individuelle Therapieoptimierung und Verlaufskontrolle",
  },
];

const technologie: Item[] = [
  {
    icon: <Activity size={20} />,
    text: "Kontinuierliche Glukosemessung (rtCGM und FGM)",
  },
  { icon: <Smartphone size={20} />, text: "Einweisung in Glukosemesssysteme" },
  {
    icon: <TrendingUp size={20} />,
    text: "Auswertung und Interpretation von Glukosedaten",
  },
  { icon: <Timer size={20} />, text: "Analyse der Time in Range (TIR)" },
  {
    icon: <HeartHandshake size={20} />,
    text: "Betreuung bei Insulinpumpentherapie und AID-Systemen",
  },
];

const verlauf: Item[] = [
  {
    icon: <ClipboardCheck size={20} />,
    text: "Regelmäßige Blutzucker- und HbA1c-Kontrollen",
  },
  { icon: <Footprints size={20} />, text: "Diabetische Fußuntersuchungen" },
  {
    icon: <Hand size={20} />,
    text: "Überprüfung der Sensibilität und Durchblutung",
  },
  { icon: <Zap size={20} />, text: "Früherkennung diabetischer Neuropathien" },
  {
    icon: <ShieldCheck size={20} />,
    text: "Beratung zur Fußpflege und Prävention des diabetischen Fußsyndroms",
  },
  {
    icon: <FlaskConical size={20} />,
    text: "Kontrolle der Nierenfunktion und Mikroalbuminurie",
  },
  {
    icon: <Gauge size={20} />,
    text: "Kontrolle von Blutdruck und Fettstoffwechsel",
  },
  {
    icon: <Stethoscope size={20} />,
    text: "Früherkennung diabetischer Folge- und Begleiterkrankungen",
  },
  {
    icon: <Eye size={20} />,
    text: "Überweisung zur augenärztlichen Kontrolluntersuchung",
  },
  {
    icon: <Users size={20} />,
    text: "Zusammenarbeit mit Podologen und weiteren Fachärzten",
  },
];

const schwangerschaft: Item[] = [
  {
    icon: <Baby size={20} />,
    text: "Diagnostik und Behandlung des Schwangerschaftsdiabetes (Gestationsdiabetes)",
  },
  {
    icon: <HeartPulse size={20} />,
    text: "Betreuung während der Schwangerschaft bei bestehendem Typ-1- oder Typ-2-Diabetes",
  },
  {
    icon: <Heart size={20} />,
    text: "Diabetologische Beratung und Therapieoptimierung bei Kinderwunsch",
  },
  {
    icon: <Gauge size={20} />,
    text: "Individuelle Therapieanpassung und Glukosekontrollen",
  },
  { icon: <Users size={20} />, text: "Enge Zusammenarbeit mit Gynäkologen" },
  {
    icon: <CalendarCheck size={20} />,
    text: "Diabetologische Nachsorge nach der Entbindung",
  },
];

const schulungen: Item[] = [
  {
    icon: <BookOpen size={20} />,
    text: "Strukturierte Schulungen für Menschen mit Typ-1- und Typ-2-Diabetes",
  },
  {
    icon: <Syringe size={20} />,
    text: "Schulungen für verschiedene Insulintherapien",
  },
  { icon: <Gauge size={20} />, text: "Insulinpumpenschulungen" },
  { icon: <Baby size={20} />, text: "Schulungen bei Schwangerschaftsdiabetes" },
  { icon: <Users size={20} />, text: "Gruppen- und Einzelschulungen" },
  {
    icon: <Lightbulb size={20} />,
    text: "Unterstützung im selbstständigen Umgang mit Diabetes",
  },
];

const weitereLeistungen = [
  {
    label: "Diabetologische Schwerpunktpraxis",
    path: "/leistungen/diabetologie",
  },
  { label: "DMP-Programme", path: "/leistungen/dmp" },
  { label: "Diabetes-Schulungen", path: "/leistungen/schulungen-diabetes" },
  { label: "Vorsorge & Check-up", path: "/leistungen/vorsorge" },
  { label: "Hausärztliche Versorgung", path: "/leistungen/hausaerztlich" },
];

function ItemList({ items }: { items: Item[] }) {
  return (
    <div className="leistung-list">
      {items.map((item, i) => (
        <div className="leistung-list__item" key={i}>
          <div className="leistung-list__icon">{item.icon}</div>
          <span className="leistung-list__text">{item.text}</span>
        </div>
      ))}
    </div>
  );
}

export default function Leistungsspektrum() {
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
              <span>Diabetologie</span>
              <ChevronRight size={14} />
              <span>Unser Leistungsspektrum</span>
            </div>
            <div className="leistung-hero__tag">
              <Droplets size={14} />
              Diabetologie
            </div>
            <h1 className="leistung-hero__title">Unser Leistungsspektrum</h1>
            <p className="leistung-hero__subtitle">
              Von der Diagnostik über moderne Therapie und Diabetestechnologie
              bis zu Verlaufskontrollen und Schulungen — wir begleiten Sie mit
              einem umfassenden diabetologischen Angebot.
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
              {/* Diagnostik */}
              <div>
                <h2 className="leistung-content__section-title">
                  Diabetologische Diagnostik
                </h2>
                <ItemList items={diagnostik} />
              </div>

              {/* Therapie */}
              <div>
                <h2 className="leistung-content__section-title">
                  Diabetologische Therapie
                </h2>
                <ItemList items={therapie} />
              </div>

              {/* Technologie */}
              <div>
                <h2 className="leistung-content__section-title">
                  Moderne Diabetestechnologie
                </h2>
                <ItemList items={technologie} />
              </div>

              {/* Verlaufskontrollen und Vorsorge */}
              <div>
                <h2 className="leistung-content__section-title">
                  Diabetologische Verlaufskontrollen und Vorsorge
                </h2>
                <ItemList items={verlauf} />

                {/* Banner: DMP */}
                <div className="leistung-hint">
                  <div className="leistung-hint__text">
                    <span className="leistung-hint__label">
                      Strukturierte Langzeitbetreuung
                    </span>
                    <span className="leistung-hint__title">
                      Disease-Management-Programme (DMP)
                    </span>
                  </div>
                  <NavLink to="/leistungen/dmp" className="leistung-hint__btn">
                    Mehr erfahren
                    <ArrowRight size={16} />
                  </NavLink>
                </div>
              </div>

              {/* Diabetes und Schwangerschaft */}
              <div>
                <h2 className="leistung-content__section-title">
                  Diabetes und Schwangerschaft
                </h2>
                <ItemList items={schwangerschaft} />
              </div>

              {/* Diabetesschulungen */}
              <div>
                <h2 className="leistung-content__section-title">
                  Diabetesschulungen
                </h2>
                <ItemList items={schulungen} />

                {/* Banner: Diabetes-Schulungen */}
                <div className="leistung-hint">
                  <div className="leistung-hint__text">
                    <span className="leistung-hint__label">
                      Wissen & Sicherheit im Alltag
                    </span>
                    <span className="leistung-hint__title">
                      Unsere Diabetes-Schulungen
                    </span>
                  </div>
                  <NavLink
                    to="/leistungen/schulungen-diabetes"
                    className="leistung-hint__btn"
                  >
                    Mehr erfahren
                    <ArrowRight size={16} />
                  </NavLink>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="leistung-sidebar leistung-sidebar--stretch">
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

              {/* CTA Card */}
              <div className="leistung-sidebar__card leistung-sidebar__card--cta">
                <h3 className="leistung-sidebar__title">
                  Diabetes-Termin online
                </h3>
                <p className="leistung-sidebar__text">
                  Buchen Sie Ihre Diabetes-Sprechstunde bequem online über
                  Doctolib.
                </p>
                <a
                  href={DOCTOLIB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leistung-sidebar__btn"
                >
                  <CalendarCheck size={17} />
                  Online Termin buchen
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
