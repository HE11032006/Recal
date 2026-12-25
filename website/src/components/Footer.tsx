import { GITHUB_URL } from "../links";

export function Footer() {
  return (
    <footer className="relative w-full h-52 md:h-60 overflow-hidden flex items-end">
      <img src="/landscape.jpg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover object-bottom" />
      <div className="absolute inset-0 bg-gradient-to-t from-light-scrim/75 via-light-scrim/30 to-transparent" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-page-margin pb-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md text-light-on-primary">
        <span className="font-title text-title-lg">Recal</span>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-gutter-lg font-body text-body-md">
          <a href="#faq" className="hover:underline underline-offset-4 transition-opacity duration-state-change hover:opacity-80">
            FAQ
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4 transition-opacity duration-state-change hover:opacity-80"
          >
            GitHub
          </a>
          <a href="#top" className="hover:underline underline-offset-4 transition-opacity duration-state-change hover:opacity-80">
            Mentions légales
          </a>
          <a href="#top" className="hover:underline underline-offset-4 transition-opacity duration-state-change hover:opacity-80">
            Confidentialité
          </a>
        </nav>
      </div>
    </footer>
  );
}
