import {uiText} from "./i18n";
import { useState } from "react";
import { invoke } from "./apiCache";
import { translate } from "./i18n";
type Health = {
  version: number;
  blizzard: boolean;
  studio: boolean;
  logs: boolean;
  status?: number;
};
export function ApiStatus({ language }: { language: string }) {
  const t = (key: string) => translate(language, key);
  const [data, set] = useState<Health>(),
    [busy, wait] = useState(false),
    [error, fail] = useState(false);
  async function check() {
    wait(true);
    fail(false);
    set(undefined);
    try {
      const r = await invoke<Health>("studio_health");
      if (!r.version) throw Error();
      set(r);
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }
  const config = (ok: boolean) =>
    t(ok ? "Konfiguriert" : "Zugangsdaten fehlen");
  return (
    <section className="preferences-section">
      <h4>{t("API-Status")}</h4>
      <div className="setting-line">
        <div>
          <b>{uiText("Lotus Connect")}{data && "· v" + data.version}</b>
          <span role="status">
            {error
              ? t("Nicht erreichbar")
              : data
                ? data.studio
                  ? t("Erreichbar")
                  : data.status === 404
                    ? t("Worker aktualisieren")
                    : t("Fehler") + " " + (data.status || "")
                : "Cloudflare"}
          </span>
        </div>
        <button className="manage-pill" disabled={busy} onClick={check}>
          {busy ? "…" : t("Prüfen")}
        </button>
      </div>
      {data && (
        <div className="api-report">
          <b>{uiText("Blizzard OAuth")}</b>
          <span>{t(data.blizzard ? "Erreichbar" : "Fehler")}</span>
          <b>
            {uiText("Mythic+")}</b>
          <span>
            {t(data.studio ? "Routen verfügbar" : "Nicht erreichbar")}
          </span>
          <b>{uiText("Blizzard ·")}{t("Auktionshaus")}</b><span>{t(data.version>=11&&data.studio?"Routen verfügbar":"Worker aktualisieren")}</span>
          <b>{uiText("Warcraft Logs")}</b>
          <span>{data.studio ? config(data.logs) : "—"}</span>
        </div>
      )}
    </section>
  );
}
