import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { checkMobile, registerUser } from "../api";
import { useAuth } from "../context/AuthContext";
import { useApp } from "../context/AppContext";
import { AUTH } from "../data/oldContent";

export default function Login() {
  const { login } = useAuth();
  const { t } = useApp();
  const back = useLocation().state?.from || "/services/restaurant";
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // login | register
  const [mobile, setMobile] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const switchMode = (m) => { setMode(m); setError(""); setInfo(""); };
  const validMobile = () => /^[6-9]\d{9}$/.test(mobile);

  // Login: only registered numbers can log in
  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); setInfo("");
    if (!validMobile()) { setError(t(AUTH.badMobile)); return; }
    setLoading(true);
    try {
      const data = await checkMobile(mobile);
      if (data.exists === true) { login(data.user); navigate(back); }
      else if (data.exists === false) { setMode("register"); setInfo(t(AUTH.notRegistered)); }
      else setError(t(AUTH.badResponse));
    } catch {
      setError(t(AUTH.unreachable));
    } finally {
      setLoading(false);
    }
  };

  // Register: full name + mobile number
  const handleRegister = async (e) => {
    e.preventDefault();
    setError(""); setInfo("");
    if (!name.trim()) { setError(t(AUTH.needName)); return; }
    if (!validMobile()) { setError(t(AUTH.badMobile)); return; }
    setLoading(true);
    try {
      const exists = await checkMobile(mobile);
      if (exists.exists === true) { setMode("login"); setInfo(t(AUTH.alreadyRegistered)); setLoading(false); return; }
      const data = await registerUser({ mobile, name: name.trim() });
      if (data.success) { login(data.user); navigate(back); }
      else setError(data.message || t(AUTH.regFailed));
    } catch {
      setError(t(AUTH.unreachable));
    }
    setLoading(false);
  };

  const mobileInput = (
    <input type="tel" inputMode="numeric" maxLength={10} placeholder={t(AUTH.mobilePh)} aria-label={t(AUTH.mobilePh)}
      autoComplete="tel-national" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))} />
  );

  return (
    <section className="auth">
      <div className="auth-card">
        <div className="auth-tabs" role="tablist">
          <button role="tab" aria-selected={mode === "login"} className={mode === "login" ? "on" : ""} onClick={() => switchMode("login")}>{t(AUTH.tabLogin)}</button>
          <button role="tab" aria-selected={mode === "register"} className={mode === "register" ? "on" : ""} onClick={() => switchMode("register")}>{t(AUTH.tabRegister)}</button>
        </div>

        {mode === "login" ? (
          <form onSubmit={handleLogin}>
            <h1>{t(AUTH.loginTitle)}</h1>
            <p className="muted">{t(AUTH.loginSub)}</p>
            {mobileInput}
            {info && <div className="form-msg ok" role="status">{info}</div>}
            {error && <div className="form-msg error" role="alert">{error}</div>}
            <button className="btn btn-gold full" disabled={loading}>{loading ? t(AUTH.wait) : t(AUTH.loginBtn)}</button>
            <button type="button" className="switch" onClick={() => switchMode("register")}>New user? Register</button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <h1>{t(AUTH.regTitle)}</h1>
            <p className="muted">{t(AUTH.regSub)}</p>
            <input placeholder={t(AUTH.fullName)} aria-label={t(AUTH.fullName)} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            {mobileInput}
            {info && <div className="form-msg ok" role="status">{info}</div>}
            {error && <div className="form-msg error" role="alert">{error}</div>}
            <button className="btn btn-gold full" disabled={loading}>{loading ? t(AUTH.wait) : t(AUTH.registerBtn)}</button>
            <button type="button" className="switch" onClick={() => switchMode("login")}>Already registered? Login</button>
          </form>
        )}
      </div>
    </section>
  );
}
