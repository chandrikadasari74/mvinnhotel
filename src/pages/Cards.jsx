// Shared list for Restaurant and Hotel. Button goes to the self-order / self-booking page.
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { CLIENT_CODE } from "../config";
import Back from "../components/Back";
export default function Cards({ title, items, button, target, needsLogin }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const go = () => {
    if (needsLogin && !user) return navigate("/login", { state: { from: pathname } });
    if (!target) return navigate("/contact");
    const url = new URL(target, window.location.origin);
    url.searchParams.set("client_code", CLIENT_CODE);
    window.location.assign(url);
  };
  return (
    <section className="section page"><div className="wrap"><Back /><h1>{title}</h1><div className="room-grid">
      {items.map((x, i) => (
        <article className="room" key={i}><img src={x.image} alt={x.name} />
          <div className="room-body"><h3>{x.name}</h3><p>{x.text}</p>
            <div className="room-foot"><div className="price"><strong>₹ {x.price}</strong></div><button className="btn btn-gold" onClick={go}>{button}</button></div>
          </div>
        </article>))}
    </div></div></section>
  );
}
