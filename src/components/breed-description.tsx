import type { BreedCopy } from "@/lib/breed-copy";

export function BreedDescription({ copy }: { copy: BreedCopy }) {
  return (
    <div className="max-w-prose space-y-5 text-[1.05rem] leading-7 text-ink">
      {copy.intro.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {copy.traits.length > 0 ? (
        <dl className="grid gap-3 rounded-xl border border-line bg-cream/70 p-4 sm:grid-cols-2">
          {copy.traits.map((trait) => (
            <div key={trait.label}>
              <dt className="text-xs font-semibold uppercase tracking-widest text-barn">{trait.label}</dt>
              <dd className="mt-1 text-base leading-6">{trait.value ?? trait.text}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {copy.sections.map((section) => (
        <section key={section.heading} className="space-y-3">
          <h3 className="text-xl">{section.heading}</h3>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="text-muted">{paragraph}</p>
          ))}
          {section.bullets ? (
            <ul className="space-y-3">
              {section.bullets.map((bullet) => (
                <li key={bullet.label}>
                  <span className="font-semibold">{bullet.label}. </span>
                  <span className="text-muted">{bullet.text ?? bullet.value}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}
