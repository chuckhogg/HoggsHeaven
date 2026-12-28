import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { BreedDescription } from "@/components/breed-description";
import { breedProfiles } from "@/lib/breed-profiles";
import { breedPageCopy } from "@/lib/breed-copy";
import { LIMIT_PUBLIC_BREEDS, PUBLIC_BREEDS } from "@/lib/storefront-visibility";
import { STORE_CLOSED_UNTIL } from "@/lib/store-season";

export const Route = createFileRoute("/our-breeds")({
  component: OurBreedsPage,
  head: () => ({ meta: [{ title: "Our Breeds | Hogg's Heaven Farm" }] }),
});

function OurBreedsPage() {
  const breeds = LIMIT_PUBLIC_BREEDS
    ? PUBLIC_BREEDS
    : breedProfiles.map((breed) => ({
        id: breed.slug,
        name: breed.name,
        imageSlug: breed.slug,
        listings: [{ slug: breed.slug, label: breed.name }],
      }));

  return (
    <Shell>
      <p className="text-xs font-semibold uppercase tracking-widest text-barn">The flock</p>
      <h1 className="mt-2 text-4xl">Our Breeds</h1>
      <p className="mt-3 max-w-prose text-lg leading-8">
        These are the breeds we plan to offer again in {STORE_CLOSED_UNTIL}: Gold Deathlayers, Bresse, Ayam Cemani, French Wheaten Marans, and Black Copper Marans. The farm is closed for the season and is not taking orders right now.
      </p>
      <div className="mt-10 grid gap-8">
        {breeds.map((breed) => {
          const profile = breedProfiles.find((item) => item.slug === breed.imageSlug);
          const copy = breedPageCopy[breed.id];
          return (
            <article
              key={breed.id}
              className="grid items-start gap-6 overflow-hidden rounded-card border border-line bg-paper p-5 md:grid-cols-[18rem_minmax(0,1fr)] md:gap-8 md:p-7"
            >
              <img
                src={profile?.image}
                alt={breed.name}
                className="h-64 w-full rounded-xl bg-line object-cover md:h-80"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-widest text-barn">Coming {STORE_CLOSED_UNTIL}</p>
                <h2 className="mt-1 text-3xl">{breed.name}</h2>
                <div className="mt-4">{copy ? <BreedDescription copy={copy} /> : null}</div>
                <div className="mt-5 flex flex-wrap gap-3">
                  {breed.listings.map((listing) => (
                    <Link
                      key={listing.slug}
                      to="/product/$slug"
                      params={{ slug: listing.slug }}
                      className="inline-flex min-h-11 items-center rounded-full border border-line bg-cream px-4 font-semibold text-barn"
                    >
                      {listing.label}
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Shell>
  );
}
