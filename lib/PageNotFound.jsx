import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useI18n } from "@/lib/i18n";

const QUICK_TOOLS = [
  { to: "/kitchen-calculator", de: "Küchen-Rechner", en: "Kitchen Converter" },
  { to: "/px-to-rem", de: "Pixel in REM", en: "Pixel to REM" },
  { to: "/aspect-ratio", de: "Seitenverhältnis", en: "Aspect Ratio" },
  { to: "/percentage-vat", de: "Prozent & MwSt.", en: "Percentage & VAT" },
  { to: "/password-generator", de: "Passwort-Generator", en: "Password Generator" },
  { to: "/word-counter", de: "Wortzähler", en: "Word Counter" },
];

export default function PageNotFound() {
  const location = useLocation();
  const { lang } = useI18n();
  const isDe = lang === "de";

  useEffect(() => {
    const robotsMeta = document.querySelector('meta[name="robots"]');
    const previousContent = robotsMeta?.getAttribute("content") || "index, follow";

    if (robotsMeta) {
      robotsMeta.setAttribute("content", "noindex, nofollow");
    }

    return () => {
      if (robotsMeta) {
        robotsMeta.setAttribute("content", previousContent);
      }
    };
  }, []);

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-2xl space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            404
          </p>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {isDe ? "Diese Seite wurde nicht gefunden" : "Page Not Found"}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {isDe ? (
              <>
                Die aufgerufene Adresse{" "}
                <span className="font-mono text-foreground">{location.pathname}</span>{" "}
                existiert auf Maßwerk nicht. Sie können direkt zu einem unserer kostenlosen
                Rechner wechseln oder zur Startseite zurückkehren.
              </>
            ) : (
              <>
                The requested path{" "}
                <span className="font-mono text-foreground">{location.pathname}</span>{" "}
                does not exist on Maßwerk. You can jump straight to any calculator below or
                return to the home page.
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:opacity-90"
          >
            {isDe ? "Zur Startseite" : "Back to Home"}
          </Link>
        </div>

        <div className="border-t border-border pt-6">
          <h2 className="font-heading text-sm font-semibold text-foreground">
            {isDe ? "Verfügbare Rechner & Werkzeuge" : "Available Calculators & Tools"}
          </h2>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {QUICK_TOOLS.map((tool) => (
              <Link
                key={tool.to}
                to={tool.to}
                className="rounded-lg border border-border/70 bg-secondary/15 px-3.5 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary/30"
              >
                {isDe ? tool.de : tool.en}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
