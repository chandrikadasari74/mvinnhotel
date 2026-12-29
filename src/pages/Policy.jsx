import { useParams } from "react-router-dom";
import DOMPurify from "dompurify";
import "quill/dist/quill.snow.css";
import { useContent } from "../context/ContentContext";
import Back from "../components/Back";

export default function Policy() {
  const { id } = useParams();
  const page = useContent().content.policies.find((p) => p.id === id);
  return (
    <section className="section page"><div className="wrap narrow">
      <Back />
      <h1>{page?.title || "Page not found"}</h1>
      {page?.body
        ? <div className="ql-snow policy"><div className="ql-editor" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(page.body) }} /></div>
        : <p>This page will be updated soon.</p>}
    </div></section>
  );
}