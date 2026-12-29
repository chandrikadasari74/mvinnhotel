// Menu book: category tabs on top, one spread (two pages) at a time.
import { useEffect, useState } from "react";
import { useContent } from "../context/ContentContext";
import { API_BASE, CLIENT_CODE } from "../config";
import Back from "../components/Back";

const SELF_ORDER = `https://dzitalinfo-products.com/dzitalinfo-hotel-restaurant-system/rest/order-page/${CLIENT_CODE}`;
// Rows per page, so the book fits the screen height
const rows = () => Math.max(5, Math.min(14, Math.floor((window.innerHeight - 340) / 34)));

export default function Restaurant() {
  const { menu: sample, links } = useContent().content;
  const [menu, setMenu] = useState(null);
  const [page, setPage] = useState(0);
  const [startX, setStartX] = useState(null);
  const [picked, setPicked] = useState(null);
  const [PER_PAGE, setRows] = useState(rows);

  useEffect(() => {
    const resize = () => { setRows(rows()); setPage(0); };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/menu.php`).then((r) => r.json()).then((d) => setMenu(Array.isArray(d) ? d : [])).catch(() => setMenu([]));
  }, []);

  // If the live menu is not available, show the sample dishes from admin
  const categories = menu?.length ? menu : [{ category: "Menu", items: sample }];
  // A long category continues on the next spread
  const spreads = categories.flatMap(({ category, items }) =>
    Array.from({ length: Math.ceil(items.length / (PER_PAGE * 2)) }, (_, n) => ({ category, items: items.slice(n * PER_PAGE * 2, (n + 1) * PER_PAGE * 2) })));
  const current = spreads[Math.min(page, spreads.length - 1)];
  const turn = (step) => setPicked(null) || setPage((p) => Math.max(0, Math.min(spreads.length - 1, p + step)));
  const swipe = (x) => { if (startX !== null && Math.abs(x - startX) > 50) turn(x < startX ? 1 : -1); setStartX(null); };

  return (
    <section className="section page mb-page"><div className="wrap">
      <div className="mb-head"><Back /><h1>Restaurant menu</h1></div>
      {menu === null ? <p>Loading menu…</p> : <>
        <div className="mb-tabs">
          {categories.map((c) => <button key={c.category} className={c.category === current?.category ? "on" : ""} onClick={() => { setPicked(null); setPage(spreads.findIndex((s) => s.category === c.category)); }}>{c.category}</button>)}
        </div>
        <div className="mb-wrap">
        <button className="mb-arrow left" onClick={() => turn(-1)} disabled={page === 0} aria-label="Previous page">‹</button>
        {current && (
          <div className="mb-book" key={page} onTouchStart={(e) => setStartX(e.touches[0].clientX)} onTouchEnd={(e) => swipe(e.changedTouches[0].clientX)}>
            <h2>{current.category}</h2>
            <div className="mb-pages">
              {[current.items.slice(0, PER_PAGE), current.items.slice(PER_PAGE)].map((list, i) => (
                <ul key={i}>{list.map((x, j) => <li key={j} className={picked === x ? "on" : ""} tabIndex={0} role="button" onClick={() => setPicked(x)} onKeyDown={(e) => e.key === "Enter" && setPicked(x)}><span>{x.name}</span><i /><strong>₹{x.price}</strong></li>)}</ul>
              ))}
            </div>
          </div>
        )}
        <button className="mb-arrow right" onClick={() => turn(1)} disabled={page >= spreads.length - 1} aria-label="Next page">›</button>
        </div>
        <p className="mb-count">Page {page + 1} of {spreads.length}</p>
      </>}
      {picked && (
        <div className="mb-picked">
          <span>{picked.name} · ₹{picked.price}</span>
          <button className="btn btn-gold" onClick={() => window.location.assign(links.selfOrder || SELF_ORDER)}>Order now</button>
          <button className="mb-close" onClick={() => setPicked(null)} aria-label="Close">✕</button>
        </div>
      )}
    </div></section>
  );
}