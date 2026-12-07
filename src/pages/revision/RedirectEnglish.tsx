import { Navigate, useParams } from "react-router-dom";

/** Old addresses of English Training: /english/... and /anglais/... */
export default function RedirectEnglish() {
  const rest = useParams()["*"];
  return (
    <Navigate to={`/revisions/english${rest ? `/${rest}` : ""}`} replace />
  );
}
