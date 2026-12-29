import { useState } from "react";
import { sendEnquiry } from "../api";
export default function Contact() {
  const [msg, setMsg] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      const r = await sendEnquiry(Object.fromEntries(new FormData(form)));
      setMsg(r.success ? "Enquiry sent." : r.message || "Could not send. Please call us.");
      if (r.success) form.reset();
    } catch { setMsg("Could not send. Please call us."); }
  };
  return (
    <section className="section page"><div className="wrap"><h1>Contact</h1>
      <form className="contact-form" onSubmit={submit}>
        <label>Name<input name="name" required /></label>
        <label>Mobile<input name="mobile" pattern="[6-9][0-9]{9}" required /></label>
        <label>Email<input name="email" type="email" /></label>
        <label>Message<textarea name="message" rows="4" required /></label>
        <input className="hp" name="website" tabIndex={-1} />
        {msg && <p role="status">{msg}</p>}
        <button className="btn btn-gold">Send enquiry</button>
      </form>
    </div></section>
  );
}
