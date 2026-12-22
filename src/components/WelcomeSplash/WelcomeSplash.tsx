import { useCallback, useEffect, useRef, useState } from "react";
import { FlagTR, FlagGB, FlagFR, FlagDZ } from "./Flags";
import logo from "../../assets/images/logo.png";
import "./WelcomeSplash.css";

// === MARKER: WELCOME-PROPS ===
interface WelcomeSplashProps {
  onClose: () => void;
}

// === MARKER: WELCOME-SPRACHEN ===
const LANGUAGES = [
  {
    code: "ar",
    name: "العربية",
    welcome: "أهلاً وسهلاً! يسعدنا استقبالكم.",
    speak: "نتحدث العربية.",
    Flag: FlagDZ,
    dir: "rtl",
  },
  {
    code: "tr",
    name: "Türkçe",
    welcome: "Hoş geldiniz! Sizi aramızda görmekten mutluluk duyarız.",
    speak: "Türkçe konuşuyoruz.",
    Flag: FlagTR,
    dir: "ltr",
  },
  {
    code: "en",
    name: "English",
    welcome: "Welcome! We are glad to have you with us.",
    speak: "We speak English.",
    Flag: FlagGB,
    dir: "ltr",
  },
  {
    code: "fr",
    name: "Français",
    welcome: "Bienvenue ! Nous sommes ravis de vous accueillir.",
    speak: "Nous parlons français.",
    Flag: FlagFR,
    dir: "ltr",
  },
] as const;

// === MARKER: WELCOME-KOMPONENTE ===
export default function WelcomeSplash({ onClose }: WelcomeSplashProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // === MARKER: WELCOME-SCHLIESSEN (weiches Ausblenden) ===
  const [closing, setClosing] = useState(false);

  const handleClose = useCallback(() => {
    if (closing) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce), (max-width: 640px)",
    ).matches;
    if (reduceMotion) {
      onClose();
      return;
    }
    setClosing(true);
    window.setTimeout(onClose, 1000);
  }, [closing, onClose]);

  // === MARKER: WELCOME-EFFEKTE (ESC, Fokus, Scroll-Sperre) ===
  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "Tab") {
        // nur ein Element im Dialog: Fokus bleibt im Dialog (Ring erscheint erst per Tastatur)
        e.preventDefault();
        buttonRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [handleClose]);

  // === MARKER: WELCOME-JSX ===
  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      className={`welcome-splash${closing ? " welcome-splash--closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-splash-title"
    >
      <div className="welcome-splash__inner">
        {/* === MARKER: WELCOME-LOGO === */}
        <div className="welcome-splash__logo">
          <div className="welcome-splash__logo-plate">
            <img
              className="welcome-splash__logo-img"
              src={logo}
              alt="Praxis Dr. Chadli"
            />
          </div>
        </div>

        {/* === MARKER: WELCOME-TITEL === */}
        <h1 id="welcome-splash-title" className="welcome-splash__title">
          <span className="welcome-splash__title-first">
            Willkommen in der{" "}
            <span className="welcome-splash__nowrap">Praxis Chadli.</span>
          </span>
          <span className="welcome-splash__title-second">
            Wir sprechen Ihre Sprache.
          </span>
        </h1>

        {/* === MARKER: WELCOME-KACHELN === */}
        <ul className="welcome-splash__grid">
          {LANGUAGES.map(({ code, welcome, speak, Flag, dir }) => (
            <li key={code} className="welcome-splash__card" lang={code}>
              <Flag />
              <p className="welcome-splash__text" dir={dir}>
                {welcome}
              </p>
              <p className="welcome-splash__speak" dir={dir}>
                {speak}
              </p>
            </li>
          ))}
        </ul>

        {/* === MARKER: WELCOME-BUTTON === */}
        <button
          ref={buttonRef}
          type="button"
          className="welcome-splash__btn"
          onClick={handleClose}
        >
          Weiter zur Praxis
          <svg
            className="welcome-splash__btn-arrow"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
