import { Link } from "react-router-dom";
import { useContent } from "../context/ContentContext";


export default function Footer() {
  const { site, policies } = useContent().content;
  const social = [["Facebook", site.facebook], ["Instagram", site.instagram], ["YouTube", site.youtube]].filter(([, url]) => /^https:\/\//.test(url));
  return (
    <footer className="footer">
      <div className="wrap ft-grid">
        <div>
          <h3>{site.name}</h3><p>Comfortable rooms and good food.</p>
          <div className="ft-social">{social.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>)}</div>
        </div>
        <div><h3>Explore</h3><ul>{[["/about", "About"], ["/gallery", "Gallery"], ["/services", "Services"], ["/contact", "Contact"]].map(([to, n]) => <li key={to}><Link to={to}>› {n}</Link></li>)}</ul></div>
        <div><h3>Legal</h3><ul>{policies.map((p) => <li key={p.id}><Link to={`/policy/${p.id}`}>› {p.title}</Link></li>)}</ul></div>
        <div><h3>Have a question?</h3><p>{site.address}</p><p><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p><p><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
      </div>
      <div className="wrap"><iframe className="map" title="Map" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} /></div>
      <div className="wrap foot-bottom"><p>© {new Date().getFullYear()} {site.name}. All rights reserved. {site.footerCredit}</p></div>
    </footer>
  );
}