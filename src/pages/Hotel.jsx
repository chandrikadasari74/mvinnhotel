// Rooms from the hotel system: one tab per room type, one card per room.
import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { useContent } from "../context/ContentContext";
import { API_BASE, CLIENT_CODE } from "../config";
import Back from "../components/Back";


const SELF_BOOKING = `https://dzitalinfo-products.com/dzitalinfo-hotel-restaurant-system/hotel/guest-login?client=${CLIENT_CODE}`;
const PHOTOS = ["room-1", "room-2", "room-3"].map((n) => `/images/${n}.webp`);
const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

export default function Hotel() {
  const { rooms: saved, links, about } = useContent().content;
  const { booking } = useApp();
  const [dates, setDates] = useState({ in: booking.checkIn || "", out: booking.checkOut || "" });
  const [list, setList] = useState(null);
  const [type, setType] = useState("All");
  const [budget, setBudget] = useState("");
  const [count, setCount] = useState(10);

  useEffect(() => {
    const query = dates.in && dates.out > dates.in ? `?check_in=${dates.in}&check_out=${dates.out}` : "";
    fetch(`${API_BASE}/rooms.php${query}`).then((r) => r.json()).then((d) => setList(d.list || [])).catch(() => setList([]));
  }, [dates]);

  const types = [...new Set((list || []).map((r) => r.room_type))];
  // One photo per room: admin entry named like the room number, then the room type, else a sample
  const photo = (r) =>
    (saved.find((x) => same(x.name, r.number)) || saved.find((x) => same(x.name, r.room_type)))?.image ||
    PHOTOS[types.indexOf(r.room_type) % PHOTOS.length];
  const rooms = list?.length
    ? list.filter((r) => (type === "All" || r.room_type === type) && (!budget || Number(r.price) <= Number(budget))).map((r) => ({ key: r.number, title: `Room ${r.number}`, sub: r.room_type, price: r.price, image: photo(r), free: r.free }))
    : saved.map((s) => ({ key: s.name, title: s.name, sub: s.text, price: s.price, image: s.image, free: true }));
  const nights = dates.in && dates.out > dates.in ? Math.round((new Date(dates.out) - new Date(dates.in)) / 86400000) : 0;
  const book = () => window.location.assign(links.selfBooking || SELF_BOOKING);

  return (
    <section className="section page"><div className="wrap">
      <div className="ht-head"><Back /><h1>Rooms</h1></div>
      <div className="ht-bar">
      <div className="ht-dates">
        <label>Check-in<input type="date" value={dates.in} onChange={(e) => setDates({ ...dates, in: e.target.value })} /></label>
        <label>Check-out<input type="date" min={dates.in} value={dates.out} onChange={(e) => setDates({ ...dates, out: e.target.value })} /></label>
       
      </div>
      {types.length > 0 && (
        <div className="ht-tabs">{["All", ...types].map((t) => <button key={t} className={t === type ? "on" : ""} onClick={() => setType(t)}>
  {t}
  {t !== "All" && (() => {
    const prices = list.filter((r) => r.room_type === t).map((r) => Number(r.price));
    const low = Math.min(...prices);
    return <small className="ht-rate">{Math.max(...prices) > low ? "from " : ""}₹{low.toLocaleString("en-IN")} / night</small>;
  })()}
</button>)}</div>
      )}
      </div>
      {list === null ? <p>Loading rooms…</p> : (
        <div className="ht-grid">
          {rooms.slice(0, count).map((r) => (
            <article className="ht-card" key={r.key}>
              <div className="ht-pic"><img className="ht-img" src={r.image} alt={r.title} loading="lazy" /><span>₹{Number(r.price).toLocaleString("en-IN")} / night</span></div>
              <div className="ht-body">
                <h3>{r.title} <span className={r.free ? "ht-tag free" : "ht-tag busy"}>{r.free ? "Available" : "Booked"}</span></h3><p>{r.sub}</p>
                <p className="ht-time">🕛 In {about.checkIn} · Out {about.checkOut}</p>
                {nights > 0 && <p className="ht-total">{nights} {nights === 1 ? "night" : "nights"}: <strong>₹{(Number(r.price) * nights).toLocaleString("en-IN")}</strong></p>}
                <div className="ht-foot"><strong>₹{r.price}<small> / night</small></strong><button className="btn btn-gold" disabled={!r.free} onClick={book}>Book</button></div>
              </div>
            </article>
          ))}
        </div>
      )}
      {rooms.length > count && <button className="btn btn-gold ht-more" onClick={() => setCount(count + 10)}>Show more rooms (+{rooms.length - count})</button>}
    </div></section>
  );
}