import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Slide = {
  src: string;
  alt: string;
  position?: string;
};

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <div
      className={`hero-slider${slides.length < 2 ? " hero-slider--single" : ""}`}
      aria-roledescription="carousel"
      aria-label="Bildergalerie"
    >
      <div className="hero-slider__frame">
        {slides.map((slide, i) => (
          <img
            key={slide.src}
            className={`hero-slider__img${i === index ? " hero-slider__img--active" : ""}`}
            src={slide.src}
            alt={slide.alt}
            aria-hidden={i !== index}
            style={
              slide.position ? { objectPosition: slide.position } : undefined
            }
          />
        ))}

        <div className="hero-slider__dots">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`hero-slider__dot${i === index ? " hero-slider__dot--active" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Bild ${i + 1} anzeigen`}
            />
          ))}
        </div>
      </div>

      <div className="hero-slider__controls">
        <button
          type="button"
          className="hero-slider__arrow hero-slider__arrow--prev"
          onClick={prev}
          aria-label="Vorheriges Bild"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          className="hero-slider__arrow hero-slider__arrow--next"
          onClick={next}
          aria-label="Nächstes Bild"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}
