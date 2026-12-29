import { useContent } from "../context/ContentContext";
export default function Gallery() {
  const { gallery } = useContent().content;
  return <section className="section page"><div className="wrap"><h1>Gallery</h1><div className="masonry">{gallery.map((g, i) => <figure className="m-item" key={i}><img src={g.image} alt={g.caption} loading="lazy" /></figure>)}</div></div></section>;
}
