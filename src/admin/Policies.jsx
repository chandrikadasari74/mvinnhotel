// Word-like editor for Terms and policy pages (Quill).
import { useEffect, useRef, useState } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { API_BASE } from "../config";

const TOOLBAR = [
  [{ header: [1, 2, 3, false] }, { size: ["small", false, "large", "huge"] }],
  ["bold", "italic", "underline", "strike"],
  [{ color: [] }, { background: [] }],
  [{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }],
  [{ align: [] }, "blockquote"],
  ["link", "image", "clean"],
];

// Upload the picture to the server and put its address in the text
function pickImage(quill, password) {
  const input = Object.assign(document.createElement("input"), { type: "file", accept: "image/jpeg,image/png,image/webp" });
  input.onchange = async () => {
    const body = new FormData();
    body.append("action", "upload"); body.append("password", password); body.append("photo", input.files[0]);
    try {
      const r = await fetch(`${API_BASE}/content.php`, { method: "POST", body }).then((x) => x.json());
      if (!r.success) return window.alert(r.message);
      const at = quill.getSelection(true).index;
      quill.insertEmbed(at, "image", r.url, "user");
      quill.setSelection(at + 1);
    } catch { window.alert("Upload failed. Server not reachable."); }
  };
  input.click();
}

function Editor({ value, onChange, password }) {
  const box = useRef(null);
  useEffect(() => {
    const holder = box.current;
    const el = holder.appendChild(document.createElement("div"));
    const quill = new Quill(el, { theme: "snow", modules: { toolbar: { container: TOOLBAR, handlers: { image: () => pickImage(quill, password) } } }, placeholder: "Type or paste the text here…" });
    quill.clipboard.dangerouslyPasteHTML(value, "silent");
    quill.on("text-change", () => onChange(quill.getText().trim() || quill.root.querySelector("img") ? quill.root.innerHTML : ""));
    return () => { holder.innerHTML = ""; };
  }, []);
  return <div ref={box} className="ad-editor" />;
}

export default function Policies({ items, onChange, password }) {
  const [open, setOpen] = useState(items[0]?.id);
  const page = items.find((p) => p.id === open) || items[0];
  const set = (id, patch) => onChange((all) => all.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  const add = () => {
    const id = `page-${Date.now()}`;
    onChange((all) => [...all, { id, title: "New page", body: "" }]);
    setOpen(id);
  };
  return (
    <div className="ad-box">
      <div className="adm-tabs">
        {items.map((p) => <button type="button" key={p.id} className={p.id === page?.id ? "on" : ""} onClick={() => setOpen(p.id)}>{p.title}</button>)}
        <button type="button" onClick={add}>+ Add page</button>
      </div>
      {page && (
        <div key={page.id}>
          <label>Page title<input value={page.title} onChange={(e) => set(page.id, { title: e.target.value })} /></label>
          <Editor password={password} value={page.body} onChange={(body) => set(page.id, { body })} />
          <button type="button" className="adm-del" onClick={() => window.confirm("Delete this page?") && onChange((all) => all.filter((p) => p.id !== page.id))}>Delete page</button>
        </div>
      )}
    </div>
  );
}