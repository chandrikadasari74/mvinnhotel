import { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Services from "./pages/Services";
import Restaurant from "./pages/Restaurant";
import Hotel from "./pages/Hotel";
import Contact from "./pages/Contact";
import Policy from "./pages/Policy";
import Login from "./pages/Login";
import Admin from "./admin/Admin";
import Icon from "./components/Icon";
import { useContent } from "./context/ContentContext";

// These menu items are sections of one long page
const SECTIONS = { "/": Home, "/about": About, "/gallery": Gallery, "/services": Services, "/contact": Contact };
// These open as separate pages
const PAGES = { "/services/restaurant": Restaurant, "/services/hotel": Hotel, "/login": Login, "/admin": Admin, "/policy/:id": Policy };
const idOf = (path) => path.slice(1) || "home";

function Landing() {
  const { pathname, key, state } = useLocation();
  const navigate = useNavigate();
  // Scrolling moves the header highlight to the section on screen
  useEffect(() => {
    const onScroll = () => {
      if (!SECTIONS[window.location.pathname]) return; // stay on separate pages
      let current = "/";
      Object.keys(SECTIONS).forEach((path) => {
        const el = document.getElementById(idOf(path));
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = path;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "/contact";
      if (current !== window.location.pathname) navigate(current, { replace: true, state: { fromScroll: true } });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [navigate]);

  // Clicking the menu scrolls to the section
  useEffect(() => {
    if (state?.fromScroll) return;
    const el = document.getElementById(idOf(pathname));
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, key]);
  return Object.entries(SECTIONS).map(([path, Section]) => <div id={idOf(path)} key={path}><Section /></div>);
}

export default function App() {
  const { pathname } = useLocation();
  const { site } = useContent().content;
  useEffect(() => { if (!SECTIONS[pathname]) window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <Header />
      <main>
        <Routes>
          {Object.entries(PAGES).map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
          <Route path="*" element={<Landing />} />
        </Routes>
      </main>
      <Footer />
      <a className="fab fab-wa" href={`https://wa.me/${site.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Icon name="chat" size={26} /></a>
    </>
  );
}