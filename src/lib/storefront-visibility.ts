/**
 * Public storefront visibility.
 *
 * Chuck asked on December 28, 2026 to show only Gold Deathlayers, Bresse,
 * Ayam Cemani, French Wheaten Marans, and Black Copper Marans.
 * Product rows stay in the database. Admin still loads the full catalog.
 * To show every listing again, set LIMIT_PUBLIC_BREEDS to false.
 */
export const LIMIT_PUBLIC_BREEDS = true;

export const PUBLIC_LISTING_SLUGS = [
  "gold-deathlayer",
  "gold-deathlayer-gld-dth",
  "bresse",
  "white-bresse-hatching-eggs",
  "black-bresse-hatching-eggs",
  "ayam-cemani",
  "french-wheaten-maran",
  "french-wheaten-maran-bbs",
  "black-copper-maran",
  "black-copper-maran-blc-cpp-mrn",
] as const;

const publicSlugs = new Set<string>(PUBLIC_LISTING_SLUGS);

export function isPublicListing(slug: string): boolean {
  if (!LIMIT_PUBLIC_BREEDS) return true;
  return publicSlugs.has(slug);
}

export type PublicBreed = {
  id: string;
  name: string;
  imageSlug: string;
  listings: { slug: string; label: string }[];
};

/** The five breeds shown on /our-breeds while LIMIT_PUBLIC_BREEDS is true. */
export const PUBLIC_BREEDS: PublicBreed[] = [
  {
    id: "gold-deathlayers",
    name: "Gold Deathlayers",
    imageSlug: "gold-deathlayer",
    listings: [
      { slug: "gold-deathlayer", label: "Gold Deathlayer" },
      { slug: "gold-deathlayer-gld-dth", label: "Gold/Lemon Deathlayer Hatching Eggs" },
    ],
  },
  {
    id: "bresse",
    name: "Bresse",
    imageSlug: "bresse",
    listings: [
      { slug: "bresse", label: "Bresse" },
      { slug: "white-bresse-hatching-eggs", label: "White Bresse Hatching Eggs" },
      { slug: "black-bresse-hatching-eggs", label: "Black Bresse Hatching Eggs" },
    ],
  },
  {
    id: "ayam-cemani",
    name: "Ayam Cemani",
    imageSlug: "ayam-cemani",
    listings: [{ slug: "ayam-cemani", label: "Ayam Cemani Hatching Eggs" }],
  },
  {
    id: "french-wheaten-marans",
    name: "French Wheaten Marans",
    imageSlug: "french-wheaten-maran",
    listings: [
      { slug: "french-wheaten-maran", label: "French Wheaten Maran (BBS)" },
      { slug: "french-wheaten-maran-bbs", label: "French Wheaten Maran Hatching Eggs (BBS)" },
    ],
  },
  {
    id: "black-copper-marans",
    name: "Black Copper Marans",
    imageSlug: "black-copper-maran",
    listings: [
      { slug: "black-copper-maran", label: "Black Copper Maran" },
      { slug: "black-copper-maran-blc-cpp-mrn", label: "Black Copper Maran Hatching Eggs" },
    ],
  },
];
