import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { breedProfiles } from "@/lib/breed-profiles";

export const Route = createFileRoute("/our-breeds")({
  component: OurBreedsPage,
  head: () => ({ meta: [{ title: "Our Breeds | Hogg's Heaven Farm" }] }),
});

function BreedSection({ title, kind }: { title: string; kind: "birds" | "eggs" }) {
  const items = breedProfiles.filter((breed) => breed.kind === kind);
  return (
    <section className="mt-10">
      <h2 className="text-3xl">{title}</h2>
      <div className="mt-4 grid gap-6">
        {items.map((breed) => (
          <article key={breed.slug} className="grid gap-5 overflow-hidden rounded-card border border-line bg-paper p-4 md:grid-cols-[16rem_1fr] md:p-5">
            <Link to="/product/$slug" params={{ slug: breed.slug }} className="block">
              <img src={breed.image} alt={breed.name} className="h-56 w-full rounded-xl bg-line object-cover md:h-full" />
            </Link>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-barn">
                {breed.kind === "eggs" ? "Hatching eggs" : "Birds"}
              </p>
              <h3 className="mt-1 text-2xl">
                <Link to="/product/$slug" params={{ slug: breed.slug }}>
                  {breed.name}
                </Link>
              </h3>
              <div className="mt-3 space-y-3 whitespace-pre-line text-[1.05rem] leading-relaxed">
                {breed.description}
              </div>
              <Link
                to="/product/$slug"
                params={{ slug: breed.slug }}
                className="mt-4 inline-flex min-h-11 items-center font-semibold text-barn"
              >
                View listing
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function OurBreedsPage() {
  return (
    <Shell>
      <p className="text-xs font-semibold uppercase tracking-widest text-barn">The flock</p>
      <h1 className="mt-2 text-4xl">Our Breeds</h1>
      <p className="mt-3 max-w-3xl text-lg">
        Every breed from the farm store is listed here, with its description and photo. All listings are currently sold out.
      </p>
      <BreedSection title="Birds" kind="birds" />
      <BreedSection title="Hatching eggs" kind="eggs" />
    </Shell>
  );
}
