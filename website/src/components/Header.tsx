import { useEffect, useState } from "react";
import { DOWNLOAD_URL, GITHUB_URL } from "../links";
import { applyTheme, readStoredTheme, type Theme } from "../theme";

export function Header() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark")
      ? "dark"
      : "light",
  );

  useEffect(() => {
    const initial = readStoredTheme();
    setTheme(initial);
    applyTheme(initial);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
  }

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 dark:bg-dark-surface/95 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 transition-colors duration-surface-enter ease-surface-enter">
      <div className="max-w-6xl mx-auto px-4 md:px-page-margin h-[4.5rem] flex items-center justify-between gap-2 md:gap-gutter-md">
        <a
          href="#top"
          className="inline-flex items-center gap-2 md:gap-3 shrink-0 text-light-on-surface dark:text-dark-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary rounded-sm transition-transform duration-state-change ease-state-change hover:scale-[1.02]"
        >
          <img src="/app-icon.png" alt="Recal logo" className="w-8 h-8 rounded-sm object-cover shadow-sm" />
          <span className="font-title text-title-md md:text-title-lg tracking-tight">Recal</span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 md:gap-gutter-lg min-w-0">
          <a
            href={DOWNLOAD_URL}
            className="font-label text-[15px] md:text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ease-state-change py-1.5 px-1.5 md:px-2 rounded-sm"
          >
            Télécharger
          </a>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-[15px] md:text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ease-state-change py-1.5 px-1.5 md:px-2 rounded-sm"
          >
            GitHub
          </a>

          <button
            type="button"
            aria-label={theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"}
            onClick={toggleTheme}
            className="inline-flex items-center gap-1 bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant rounded-full p-1 transition-all duration-state-change ease-state-change hover:scale-[1.04] active:scale-[0.98]"
          >
            <span className="w-6 h-6 rounded-full bg-light-primary dark:bg-dark-surface-container flex items-center justify-center text-light-on-primary dark:text-dark-on-surface-variant transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                dark_mode
              </span>
            </span>
            <span className="w-6 h-6 rounded-full bg-transparent flex items-center justify-center text-light-on-surface-variant dark:bg-dark-primary dark:text-dark-on-primary transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                light_mode
              </span>
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
