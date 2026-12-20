import { NavLink } from "react-router-dom";
import {
  Stethoscope,
  Heart,
  Droplets,
  BookOpen,
  ShieldCheck,
  Syringe,
  Brain,
  ClipboardList,
  Weight,
  Star,
  ArrowRight,
  HeartPulse,
  Gauge,
  Wind,
  HeartHandshake,
  ShieldPlus,
  Activity,
  GraduationCap,
} from "lucide-react";
import "./LeistungenPreview.css";

const kategorien = [
  {
    id: "diabetes",
    icon: <Activity size={24} />,
    title: "Diabetes und Stoffwechsel",
    text: "Unser Schwerpunkt: spezialisierte und einfühlsame Betreuung.",
    items: [
      {
        icon: <Droplets size={26} />,
        iconClass: "icon--blue",
        title: "Diabetologie",
        text: "Spezialisierte Diagnostik, individuelle Therapie und umfassende Betreuung bei allen Diabetesformen, einschließlich Schwangerschaftsdiabetes.",
        path: "/leistungen/diabetologie",
      },
      {
        icon: <ClipboardList size={26} />,
        iconClass: "icon--navy",
        title: "DMP-Programme",
        text: "Disease-Management-Programme (DMP). Leitliniengerechte Betreuung bei Diabetes mellitus Typ 1 und Typ 2 mit regelmäßigen Kontrolluntersuchungen und gezielter Prävention von Folgeerkrankungen.",
        path: "/leistungen/dmp",
      },
      {
        icon: <Weight size={26} />,
        iconClass: "icon--teal",
        title: "Adipositas-Sprechstunde",
        text: (
          <>
            Adipositas-Sprechstunde, Individuelle Beratung und
            <br className="leistungen-preview__text-break" /> moderne
            Therapiekonzepte zur nachhaltigen Gewichtsreduktion.{"\n"}
            IGeL-Leistung.
          </>
        ),
        path: "/leistungen/adipositas",
      },
    ],
  },
  {
    id: "grundversorgung",
    icon: <HeartHandshake size={24} />,
    title: "Grundversorgung",
    text: "Ihre erste Anlaufstelle bei allen gesundheitlichen Fragen.",
    items: [
      {
        icon: <Heart size={26} />,
        iconClass: "icon--red",
        title: "Internistische Leistungen",
        text: "Umfassende Diagnostik, moderne Untersuchungsverfahren und gezielte Therapien auf Grundlage aktueller medizinischer Erkenntnisse.",
        path: "/leistungen/internistisch",
      },
      {
        icon: <Stethoscope size={26} />,
        iconClass: "icon--navy",
        title: "Hausärztliche Versorgung",
        text: "Persönliche und umfassende medizinische Betreuung bei akuten und chronischen Erkrankungen sowie langfristige Begleitung in allen Lebensphasen.",
        path: "/leistungen/hausaerztlich",
      },

      {
        icon: <Brain size={26} />,
        iconClass: "icon--orange",
        title: "Psychosomatische Grundversorgung",
        text: "Einfühlsame medizinische Betreuung bei seelischen Belastungen und psychomotorischen Beschwerden - mit Blick auf Körper und Seele.",
        path: "/leistungen/psychosomatik",
      },
    ],
  },
  {
    id: "vorsorge",
    icon: <ShieldPlus size={24} />,
    title: "Vorsorge und Prävention",
    text: "Früherkennung und Schutz für jede Lebensphase.",
    items: [
      {
        icon: <ShieldCheck size={26} />,
        iconClass: "icon--green",
        title: (
          <>
            Vorsorge und Gesundheit
            <span className="leistungen-preview__title-extra">s-Check-up</span>
          </>
        ),
        text: "Gezielte Vorsorgeuntersuchungen zur frühzeitigen Erkennung von Erkrankungen und zum langfristigen Erhalt Ihrer Gesundheit.",
        path: "/leistungen/vorsorge",
      },
      {
        icon: <Syringe size={26} />,
        iconClass: "icon--purple",
        title: "Impfungen und Reisemedizin",
        text: "Schutzimpfungen gemäß STIKO-Empfehlungen, individuelle Impfberatung und Reiseimpfungen zum Schutz Ihrer Gesundheit im Alltag und auf Reisen.",
        path: "/leistungen/impfungen",
      },
      {
        icon: <Star size={26} />,
        iconClass: "icon--pink",
        title: "IGeL-Leistungen",
        text: "Ergänzende medizinische Leistungen außerhalb des gesetzlichen Leistungskatalogs, abgestimmt auf Ihre individuellen gesundheitlichen Bedürfnisse.",
        path: "/leistungen/igel",
      },
    ],
  },

  {
    id: "schulungen",
    icon: <GraduationCap size={24} />,
    title: "Patientenschulungen",
    text: "Strukturierte Schulungen für einen sicheren und selbstständigen Umgang mit Ihrer Erkrankung im Alltag.",
    items: [
      {
        icon: <BookOpen size={26} />,
        iconClass: "icon--teal",
        title: "Diabetes-Schulungen",
        text: "Wir unterstützen Sie mit strukturierten Schulungen dabei, Ihren Diabetes besser zu verstehen und sicher im Alltag damit umzugehen.",
        path: "/leistungen/schulungen-diabetes",
      },
      {
        icon: <Gauge size={26} />,
        iconClass: "icon--red",
        title: "Hypertonie-Schulungen",
        text: "Wir unterstützen Sie dabei, Ihren Blutdruck besser zu verstehen, selbstständig zu kontrollieren und Ihre Therapie im Alltag umzusetzen.",
        path: "/leistungen/schulungen-hypertonie",
      },
      {
        icon: <Wind size={26} />,
        iconClass: "icon--blue",
        title: "Asthma-Schulung",
        text: "Praktische Unterstützung im Umgang mit Asthma, der richtigen Anwendung Ihrer Medikamente und dem Erkennen von Warnzeichen.",
        path: "/leistungen/schulungen-asthma",
      },
      {
        icon: <HeartPulse size={26} />,
        iconClass: "icon--pink",
        title: "Herzinsuffizienz-Schulung",
        text: "Wir unterstützen Sie im Umgang mit Ihrer Erkrankung, beim frühzeitigen Erkennen von Warnzeichen und bei der Umsetzung Ihrer Therapie im Alltag.",
        path: "/leistungen/schulungen-herzinsuffizienz",
      },
    ],
  },
];

export default function LeistungenPreview() {
  return (
    <section className="leistungen-preview">
      <div className="container">
        {/* Header */}
        <div className="leistungen-preview__header">
          <span className="leistungen-preview__tag">Unser Angebot</span>
          <h2 className="leistungen-preview__title">
            Leistungen für <br className="br-mobile" />
            Ihre Gesundheit
          </h2>
          <p className="leistungen-preview__subtitle">
            Von der hausärztlichen Grundversorgung bis zur spezialisierten
            Diabetologie — wir sind für Sie da.
          </p>
        </div>

        {/* Kategorien */}
        <div className="leistungen-preview__categories">
          {kategorien.map((kat) => (
            <div className="leistungen-category" key={kat.id}>
              <div className="leistungen-category__head">
                <div className="leistungen-category__icon">{kat.icon}</div>
                <div>
                  <h3 className="leistungen-category__title">{kat.title}</h3>
                  <p className="leistungen-category__text">{kat.text}</p>
                </div>
              </div>

              <div className="leistungen-preview__grid">
                {kat.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className="leistungen-preview__card"
                  >
                    <div
                      className={`leistungen-preview__icon ${item.iconClass}`}
                    >
                      {item.icon}
                    </div>
                    <h3 className="leistungen-preview__card-title">
                      {item.title}
                    </h3>
                    <p className="leistungen-preview__card-text">{item.text}</p>
                    <span className="leistungen-preview__card-link">
                      Mehr erfahren <ArrowRight size={14} />
                    </span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
