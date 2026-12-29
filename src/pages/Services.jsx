import { Link } from "react-router-dom";
export default function Services() {
  return (
    <section className="section page"><div className="wrap"><h1>Services</h1><div className="two">
      {[["restaurant", "Restaurant", "Menu and prices"], ["hotel", "Hotel", "Rooms and prices"]].map(([to, name, text]) =>
        <Link key={to} className="tile" to={to} style={{ backgroundImage: `url(/images/${to === "hotel" ? "room-1" : "restaurant"}.webp)` }}><h2>{name}</h2><p>{text}</p></Link>)}
    </div></div></section>
  );
}
