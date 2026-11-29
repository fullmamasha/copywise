import { useNavigate } from "react-router-dom";
import { t } from "../i18n";

export function Welcome() {
  const navigate = useNavigate();
  return (
    <main>
      <h1>{t("welcome.title")}</h1>
      <p>{t("welcome.body")}</p>
      <button onClick={() => navigate("/projects/new")}>{t("welcome.cta")}</button>
      <a href="/templates">{t("welcome.secondary")}</a>
    </main>
  );
}
