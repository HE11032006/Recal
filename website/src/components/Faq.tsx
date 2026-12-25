import { useState } from "react";
import { FAQ_ITEMS } from "../data/faq";
import { Reveal } from "./Reveal";

export function Faq() {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set(["faq-panel-1"]));

  function toggle(id: string) {
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section id="faq" className="py-section-md md:py-section-lg px-page-margin">
      <div className="max-w-3xl mx-auto flex flex-col gap-gutter-xl">
        <Reveal className="text-center flex flex-col items-center gap-gutter-sm">
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Questions fréquentes
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Tout savoir sur Recal
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xl text-pretty">
            Description, fonctionnement, sécurité et personnalisation pour les développeurs.
          </p>
        </Reveal>

        <div className="flex flex-col gap-gutter-sm">
          {FAQ_ITEMS.map((item, index) => {
            const open = openIds.has(item.id);
            return (
              <Reveal key={item.id} delayMs={index * 45}>
                <div className="border border-light-outline-variant dark:border-dark-outline-variant rounded-lg bg-light-surface-container-low/60 dark:bg-dark-surface-container-low overflow-hidden transition-colors duration-state-change ease-state-change hover:border-light-outline dark:hover:border-dark-outline">
                  <button
                    type="button"
                    className="faq-toggle w-full flex items-center justify-between gap-gutter-md px-gutter-lg py-5 text-left hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors duration-state-change"
                    aria-expanded={open}
                    aria-controls={item.id}
                    onClick={() => toggle(item.id)}
                  >
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {item.question}
                    </span>
                    <span
                      className={`faq-icon material-symbols-outlined text-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0 transition-transform duration-surface-enter ease-surface-enter ${
                        open ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    >
                      keyboard_arrow_down
                    </span>
                  </button>
                  <div id={item.id} className={`faq-panel ${open ? "is-open" : ""}`}>
                    <div className="faq-panel-inner">
                      <p className="faq-answer px-gutter-lg pb-5 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
