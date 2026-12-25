export function Hero() {
  return (
    <section className="pt-section-sm md:pt-section-md pb-section-sm px-page-margin">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-md">
        <p className="hero-enter font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Disponible pour l&apos;instant uniquement sur windows
        </p>

        <h1 className="hero-enter hero-enter-delay-1 font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
          Votre veille ne dort jamais
        </h1>

        <p className="hero-enter hero-enter-delay-2 font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl text-pretty">
          Recal surveille les stages, hackathons, conférences, bourses. Chaque une heure ou deux heures, il filtres les
          offres et vous affichent que ce qui corresponds a votre profit.
        </p>
      </div>
    </section>
  );
}
