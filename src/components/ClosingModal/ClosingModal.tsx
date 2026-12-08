import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CalendarX, Info, X } from "lucide-react";
import "./ClosingModal.css";

const schliesszeiten = [
  { von: "9.–10. März", jahr: "2027" },
  { von: "25. März–2. April", jahr: "2027" },
  { von: "19. Juli–6. August", jahr: "2027" },
  { von: "4.–8. Oktober", jahr: "2027" },
  { von: "24.–31. Dezember", jahr: "2027" },
];

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function ClosingModal({ open, onClose }: Props) {
  const [closing, setClosing] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Sanft schließen (Exit-Animation, dann Parent informieren)
  const handleClose = () => {
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 220);
  };

  // ESC schließt, Scroll sperren, Fokus auf Schließen-Button
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      className={`closing-modal ${closing ? "closing-modal--out" : ""}`}
      onClick={handleClose}
    >
      <div
        className="closing-modal__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="closing-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          className="closing-modal__close"
          onClick={handleClose}
          aria-label="Schließen"
        >
          <X size={18} />
        </button>

        <div className="closing-modal__icon">
          <CalendarX size={30} />
        </div>

        <span className="closing-modal__tag">Aktuelles</span>
        <h2 className="closing-modal__title" id="closing-modal-title">
          Praxisschließzeiten 2027
        </h2>
        <p className="closing-modal__text">
          Unsere Praxis bleibt in folgenden Zeiträumen geschlossen:
        </p>

        <ul className="closing-modal__list">
          {schliesszeiten.map((z) => (
            <li className="closing-modal__item" key={z.von}>
              <span className="closing-modal__dot" />
              <span className="closing-modal__date">{z.von}</span>
              <span className="closing-modal__year">{z.jahr}</span>
            </li>
          ))}
        </ul>

        <p className="closing-modal__note">
          <Info size={15} />
          Die Termine können sich noch ändern.
        </p>

        <button className="closing-modal__btn" onClick={handleClose}>
          Verstanden
        </button>
      </div>
    </div>,
    document.body,
  );
}
