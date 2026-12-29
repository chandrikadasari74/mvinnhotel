import { Link } from "react-router-dom";
import { useContent } from "../context/ContentContext";


export default function About() {
  const { about } = useContent().content;
  return (
    <section className="section page">
      <div className="wrap">
        <div className="about-top">
          <div>
            <h1>{about.title}</h1>
            <p className="lead">{about.text}</p>
            <dl className="about-times">
              <div><dt>Check-in</dt><dd>{about.checkIn}</dd></div>
              <div><dt>Check-out</dt><dd>{about.checkOut}</dd></div>
            </dl>
            <Link to="/services/hotel" className="btn btn-gold">See rooms</Link>
          </div>
          <div className="about-photos">
            <img src={about.image} alt={about.title} />
            {about.photos.map((p, i) => <img key={i} src={p.image} alt="" loading="lazy" />)}
          </div>
        </div>
        <div className="about-cards">
          {about.highlights.map((h, i) => <article key={i}><h3>{h.title}</h3><p>{h.text}</p></article>)}
        </div>
      </div>
    </section>
  );
}