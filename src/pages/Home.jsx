import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { UI } from "../data/oldContent";
import { useContent } from "../context/ContentContext";
import BookingBar from "../components/BookingBar";

export default function Home() {
  const { t } = useApp();
  const { home } = useContent().content;
  const SLIDES = home.slides;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Change the slide every 6 seconds (not when paused or reduced motion is on)
  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 6000);
    return () => clearInterval(id);
  }, [paused, reduce, SLIDES.length]);

  return (
    <section className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hero-slides" aria-hidden="true">
        {SLIDES.map(({ image }, n) => (
          <div key={n} className={`slide ${n === i ? "on" : ""}`}>
            <img src={image} alt="" />
          </div>
        ))}
      </div>
      <div className="hero-shade" />

      <div className="wrap hero-body">
        <p className="hero-kicker">{t(UI.welcome)}</p>
        <h1>{t({ en: home.title, hi: home.titleHi })}</h1>
        <p className="hero-sub">{t({ en: home.text, hi: home.textHi })}</p>
        <div className="hero-btns">
          <Link to="/services/hotel" className="btn btn-gold">{t(UI.exploreRooms)}</Link>
          <Link to="/services/restaurant" className="btn btn-glass">{t(UI.orderFood)}</Link>
        </div>
      </div>

      <div className="wrap hero-foot">
        <BookingBar />
        <div className="pager" role="group" aria-label="Slides">
          {SLIDES.map((_, n) => (
            <button key={n} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} aria-current={n === i} />
          ))}
        </div>
      </div>
    </section>
  );
}
