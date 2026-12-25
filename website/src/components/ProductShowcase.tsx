export function ProductShowcase() {
  return (
    <section className="relative w-full py-section-sm md:py-section-md px-page-margin overflow-hidden">
      <img
        src="/landscape.jpg"
        alt="Atmospheric twilight indigo landscape painting"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-light-scrim/10" aria-hidden="true" />

      <div className="showcase-enter relative z-10 max-w-4xl mx-auto bg-reader-surface rounded-xl border border-dark-outline-variant/60 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden">
        <video
          className="block w-full h-auto bg-reader-surface"
          src="/recal-demo.mp4"
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
        >
          Votre navigateur ne peut pas lire la vidéo de démonstration Recal.
        </video>
      </div>
    </section>
  );
}
