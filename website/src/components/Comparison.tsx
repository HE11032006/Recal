import { Reveal } from "./Reveal";

const BEFORE_ITEMS = [
  "Ouvrir dix sites différents chaque matin pour vérifier les nouveaux stages et hackathons.",
  "Parcourir des dizaines d'annonces hors sujet avant de trouver une offre adaptée.",
  "Découvrir une bourse ou une conférence intéressante deux jours après la clôture.",
];

const AFTER_ITEMS = [
  "Un passage automatique toutes les 1 à 2 heures directement depuis votre PC Windows.",
  "Un tri fidèle à votre profil qui ne conserve que les offres réellement pertinentes.",
  "Vos données restent en local, sans compte ni abonnement, avec un code ouvert sur GitHub.",
];

export function Comparison() {
  return (
    <section id="how-it-works" className="py-section-md md:py-section-lg px-page-margin">
      <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
        <Reveal className="text-center flex flex-col items-center gap-gutter-sm">
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Pourquoi Recal
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Moins d&apos;onglets, plus d&apos;opportunités
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <Reveal delayMs={80}>
            <div className="h-full bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-xl p-gutter-xl flex flex-col gap-gutter-md transition-transform duration-surface-enter ease-surface-enter hover:-translate-y-1">
              <h3 className="font-title text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Avant
              </h3>
              <ul className="flex flex-col gap-gutter-md font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {BEFORE_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[22px] mt-0.5 shrink-0" aria-hidden="true">
                      close
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={160}>
            <div className="h-full bg-light-surface dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md shadow-sm transition-transform duration-surface-enter ease-surface-enter hover:-translate-y-1">
              <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">Avec Recal</h3>
              <ul className="flex flex-col gap-gutter-md font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                {AFTER_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[22px] mt-0.5 shrink-0 text-light-secondary dark:text-dark-secondary"
                      aria-hidden="true"
                    >
                      check
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
