import { useLocation, useNavigate } from "react-router-dom";
export default function Back() {
  const navigate = useNavigate();
  const { key } = useLocation();
  return <button className="back" onClick={() => (key === "default" ? navigate("/services") : navigate(-1))}>← Back</button>;
}
