/**
 * Cleaned breed write-ups for the public storefront.
 * Facts come only from the GoDaddy Our Breeds text and the shop descriptions.
 * Scraped run-ons, HTML entities, and the Black Bresse paragraph that had been
 * pasted into the Ayam Cemani and French Wheaten Maran write-ups are left out.
 */

export type BreedTrait = { label: string; value?: string; text?: string };
export type BreedSection = { heading: string; paragraphs?: string[]; bullets?: BreedTrait[] };
export type BreedCopy = {
  intro: string[];
  traits: BreedTrait[];
  sections: BreedSection[];
};

const eggNotes = (fee: string): BreedSection[] => [
  {
    heading: "Hatching eggs",
    bullets: [
      { label: "Fertile & fresh", text: "Eggs are collected daily and shipped as fresh as they come. A mix of sizes and egg colors from the selected flock is normal." },
      { label: "NPIP certified", text: "The farm is an NPIP certified breeder and takes biosecurity seriously." },
      { label: "Sizes & colors", text: "Because of genetic diversity and hens of various ages, eggs come in a mix of sizes and shades. As hens mature, they lay larger eggs with lighter shells. That does not affect growth or future egg size." },
    ],
  },
  {
    heading: "Shipping and hatching",
    paragraphs: [
      "Eggs are packed in foam shippers and sent USPS Priority, early in the week to avoid weekend delays. The farm guarantees that at least 50% of the listed quantity will hatch, or it will send a replacement for the difference, up to 50% of the original order. A claim needs photos or videos of the unhatched eggs, cracked open, showing how many hatched and how many did not.",
      "A flat-rate " + fee + " shipping fee applies, regardless of quantity. Shipping eggs carries some risk, and buyers assume responsibility for issues related to shipping, including handling by the postal service.",
      "Temperature, humidity, and handling can affect hatch rates, so hatch success is not guaranteed. The farm has found its eggs to be fertile and high quality. Follow incubation best practices for the best results.",
    ],
  },
];

export const listingCopy: Record<string, BreedCopy> = {
  "ayam-cemani": {
    intro: [
      "Ayam Cemani hatching eggs come from exotic black Indonesian birds, renowned for a striking all-black appearance from feathers to beaks, combs, and even internal organs.",
      "Often referred to as the \"Lamborghini of Chickens,\" these birds are a distinctive addition to a homestead flock.",
    ],
    traits: [
      { label: "Origin", value: "Indonesia" },
      { label: "Appearance", value: "All black, including feathers, beak, comb, and internal organs" },
      { label: "Egg color", value: "Small to medium white to cream" },
      { label: "Temperament", value: "Calm, personable, curious, and intelligent; highly effective foragers" },
    ],
    sections: [
      {
        heading: "Why the Hogg's Heaven Ayam Cemani",
        paragraphs: [
          "The Hogg's Heaven Ayam Cemani has been raised from multiple import lines since 2018, with a stringent selection and culling process each year. We have been fascinated by these birds from the start and enjoy the challenge of refining the breed.",
          "As a registered breeder with the ACBA, the farm breeds to the Standard of Perfection and works to maintain integrity, genetic purity, and overall quality.",
          "Customers often mention the hens' rodent-catching skills. They lay around 80-100 small to medium white to cream eggs a year, which helps keep the breed rare.",
        ],
      },
      {
        heading: "Hatching eggs",
        bullets: [
          { label: "Fertile & fresh", text: "Eggs are collected daily. Expect a mix of sizes and egg colors from the selected flock." },
          { label: "NPIP certified", text: "Buy from a certified breeder. The farm takes biosecurity seriously." },
          { label: "Selective breeding", text: "Years of work have gone into cream egg color, consistent type, and a calm disposition." },
          { label: "Sizes & colors", text: "Eggs vary in size and shade. As hens mature, they lay larger eggs with lighter shells. That does not affect growth or future egg size." },
        ],
      },
      ...eggNotes("$25").slice(1),
    ],
  },
  bresse: {
    intro: [
      "At Hogg's Heaven, the Bresse has become a family staple. It produces 240+ eggs a year and is among the best chicken meat the farm has raised.",
    ],
    traits: [
      { label: "Egg color", value: "Large cream to whitish cream" },
      { label: "Laying", value: "240+ eggs a year" },
      { label: "Use", value: "Dual purpose, eggs and meat" },
    ],
    sections: [
      {
        heading: "On the farm",
        paragraphs: [
          "The roosters do like their girls, so the farm keeps a higher ratio of hens to roosters with them without any problem.",
          "They show why they are becoming one of the most sought-after dual-purpose birds.",
        ],
      },
    ],
  },
  "white-bresse-hatching-eggs": {
    intro: [
      "White American Bresse hatching eggs are for anyone who wants gourmet-quality poultry. The breed is often called the \"Wagyu of Chickens,\" known for tender, richly marbled meat.",
    ],
    traits: [
      { label: "Egg color", value: "Beautiful tan eggs" },
      { label: "Temperament", value: "Easy-going, mild, calm yet alert" },
      { label: "Use", value: "Meat and eggs; great layers" },
    ],
    sections: [
      {
        heading: "Why American Bresse",
        paragraphs: [
          "These chickens are easy-going, great layers, and suited to both meat and eggs. Their mild temperament makes them a pleasure to raise, and their foraging ability and resilience help them thrive on a homestead.",
        ],
      },
      {
        heading: "The farm's lines",
        paragraphs: [
          "The farm acquired 2 lines of White American Bresse in 2021, one directly from Greenfire Farms (a 2019 import) and another from a breeder who worked with the original 2017 imported line. After crossing those lines, the farm spent 3 years refining them for fast growth, egg production, and a calm yet alert nature.",
        ],
      },
      {
        heading: "Hatching eggs",
        bullets: [
          { label: "Fertile & fresh", text: "Eggs are collected daily. Expect a mix of sizes and egg colors from the selected flock." },
          { label: "NPIP certified", text: "The farm is a certified breeder and takes biosecurity seriously." },
          { label: "Sizes & colors", text: "Eggs come in a mix of sizes and shades. As hens mature, they lay larger eggs with lighter shells." },
        ],
      },
      {
        heading: "On the homestead",
        paragraphs: [
          "Bresse hens are excellent layers, producing beautiful tan eggs, and they start laying as early as 5 months.",
        ],
      },
      ...eggNotes("$25").slice(1),
    ],
  },
  "black-bresse-hatching-eggs": {
    intro: [
      "Black American Bresse hatching eggs are for raising a flavorful dual-purpose bird, often called the \"Wagyu of Chickens\" for tender, richly marbled meat.",
      "Similar to the White Bresse, the Black Bresse are slightly smaller, and they lay 240+ eggs per year.",
    ],
    traits: [
      { label: "Egg color", value: "Beautiful tan eggs" },
      { label: "Laying", value: "240+ eggs per year" },
      { label: "Temperament", value: "Easy-going and mild" },
      { label: "Use", value: "Meat and eggs" },
    ],
    sections: [
      {
        heading: "Why American Black Bresse",
        paragraphs: [
          "These chickens are easy-going, great layers, and suited to both meat and eggs. Their mild temperament, foraging ability, and resilience make them a good homestead bird.",
        ],
      },
      {
        heading: "The farm's lines",
        paragraphs: [
          "The farm acquired 3 lines of Black American Bresse in 2022. Those lines had heavy leakage, so breeding focused on reducing leakage and keeping pure black coloration. Most chicks from this pen will be solid black, and some silver leakage is still possible.",
          "Over the past 2 years, the farm has refined this stock for growth, temperament, and meat production.",
        ],
      },
      {
        heading: "On the homestead",
        paragraphs: [
          "Black Bresse hens are excellent layers, producing beautiful tan eggs, and they start laying as early as 5 months.",
        ],
      },
      ...eggNotes("$20"),
    ],
  },
  "gold-deathlayer": {
    intro: [
      "Purchased directly from Greenfire Farms and raised here since 2021. These birds are the best scavengers on the farm.",
    ],
    traits: [
      { label: "Egg color", value: "Large, beautiful white eggs" },
      { label: "Habits", value: "Prefer to eat, sleep, and play outside; rarely go inside their shelter" },
      { label: "Source", value: "Greenfire Farms, raised here since 2021" },
    ],
    sections: [
      {
        heading: "Outdoors",
        paragraphs: [
          "They are strong scavengers and very much prefer life outside the shelter.",
        ],
      },
    ],
  },
  "gold-deathlayer-gld-dth": {
    intro: [
      "Gold Deathlayer hatching eggs are from hardy, productive birds known for a striking appearance and steady laying. The breed is called the \"Royalty\" of poultry.",
      "There is one rare Lemon Deathlayer hen in the Deathlayer pen, so it is possible to receive Lemon Deathlayer eggs.",
    ],
    traits: [
      { label: "Origin", value: "Germany, with a history dating back over 400 years" },
      { label: "Egg color", value: "Medium-sized, beautifully white; large white eggs" },
      { label: "Temperament", value: "Highly independent, excellent scavengers, prefer the outdoors" },
    ],
    sections: [
      {
        heading: "Why Gold Deathlayers",
        paragraphs: [
          "Gold Deathlayers are known as prolific layers. They are beautiful, independent, and among the best scavengers in the poultry world. They prefer the outdoors and love to forage.",
          "They were purchased directly from Greenfire Farms and have been raised on the farm since 2021. They thrive outdoors and rarely go into their shelter.",
          "They are called Deathlayers because they lay one large white egg every day, consistently.",
        ],
      },
      {
        heading: "Hatching eggs",
        bullets: [
          { label: "Fertile & fresh", text: "Eggs are gathered daily from the Gold Deathlayer hens. They are medium-sized and white." },
          { label: "NPIP certified", text: "The farm is a certified breeder and prioritizes the health of its birds." },
        ],
      },
      {
        heading: "On the homestead",
        paragraphs: [
          "These hardy, independent birds are outdoor chickens. They forage constantly, which suits free-range settings, and they provide a steady supply of eggs.",
        ],
      },
      ...eggNotes("$20").slice(1),
    ],
  },
  "french-wheaten-maran": {
    intro: [
      "The French Wheaten Maran is a great dark brown egg layer. Instead of a dark black hen, these girls carry whites, tans, and browns, with feathered shanks.",
    ],
    traits: [
      { label: "Egg color", value: "Dark brown" },
      { label: "Appearance", value: "Whites, tans, and browns, with feathered shanks" },
      { label: "Temperament", value: "Kind and sweet" },
      { label: "Tail feathers", value: "Black (regular), gray (blue), or all white (splash)" },
    ],
    sections: [
      {
        heading: "On the farm",
        paragraphs: [
          "This breed is one of the very first the farm began breeding. They are excellent egg layers once they get going.",
        ],
      },
    ],
  },
  "french-wheaten-maran-bbs": {
    intro: [
      "French Wheaten Maran hatching eggs are known for rich, darker tan eggs and stunning feather patterns. These birds combine classic beauty with steady performance.",
    ],
    traits: [
      { label: "Egg color", value: "Rich, darker tan; deep brown once mature" },
      { label: "Appearance", value: "Soft wheaten tones of tan, white, and brown, with feathered shanks" },
      { label: "Temperament", value: "Calm and gentle" },
      { label: "Tail feathers", value: "Black (regular), gray (blue), or white (splash)" },
    ],
    sections: [
      {
        heading: "Why French Wheaten Marans",
        paragraphs: [
          "These hens are calm, gentle, and visually striking. Tail feather color reveals their genetic variation: black (regular), gray (blue), or white (splash).",
          "This breed has been with the farm since the beginning and remains a cornerstone of the breeding program because of consistent temperament and beauty. Once mature, egg production is strong and steady.",
          "The farm has one Splash hen in this pen. Years of work have gone into rich egg color, consistent type, and a calm disposition.",
        ],
      },
      ...eggNotes("$20"),
    ],
  },
  "black-copper-maran": {
    intro: [
      "The Black Copper Marans on the farm come from three different lines.",
    ],
    traits: [
      { label: "Lines", value: "Three breeding lines, including birds from Greenfire Farms" },
    ],
    sections: [
      {
        heading: "The farm's lines",
        paragraphs: [
          "One line comes from a fellow breeder who has won awards with the brother of our rooster. The farm was excited to bring her line here to keep improving the breed.",
          "Some birds came directly from Greenfire Farms. Others came from another breeder who has worked on her line for several years.",
          "These three lines are meant to provide high quality birds.",
        ],
      },
    ],
  },
  "black-copper-maran-blc-cpp-mrn": {
    intro: [
      "Black Copper Maran hatching eggs are from birds that produce some of the darkest eggs in the chicken world: rich, dark chocolate brown.",
    ],
    traits: [
      { label: "Egg color", value: "Rich, dark chocolate brown" },
      { label: "Appearance", value: "Striking black and copper plumage" },
      { label: "Temperament", value: "Hardy, calm, friendly yet independent; excellent foragers" },
    ],
    sections: [
      {
        heading: "Why Black Copper Marans",
        paragraphs: [
          "Black Copper Marans are renowned for exceptional egg color. They are also hardy, calm, and excellent foragers. Their friendly yet independent nature makes them a pleasure to keep.",
        ],
      },
      {
        heading: "The farm's lines",
        paragraphs: [
          "The Black Copper Marans come from three lines. One is from a fellow breeder who has won awards with the brother of our rooster. Some birds came directly from Greenfire Farms. Others came from another breeder who has worked on her own line for several years.",
        ],
      },
      {
        heading: "Hatching eggs",
        bullets: [
          { label: "Fertile & fresh", text: "Eggs are collected daily. Expect a mix of egg sizes and shades, with dark brown shells characteristic of the breed." },
          { label: "NPIP certified", text: "The farm is a certified breeder and takes biosecurity seriously." },
          { label: "Egg color", text: "Hens produce a range of dark brown eggs that can vary slightly in shade. As hens mature, eggs may increase in size while the shell stays a deep chocolate brown." },
        ],
      },
      {
        heading: "On the homestead",
        paragraphs: [
          "They are calm and easy to manage. Their hardy nature helps them adapt to different climates, and their foraging skills suit free-range settings.",
        ],
      },
      ...eggNotes("$20").slice(1),
    ],
  },
};

/** Combined write-up for each of the five breeds on /our-breeds. */
export const breedPageCopy: Record<string, BreedCopy> = {
  "gold-deathlayers": {
    intro: [
      "Gold Deathlayers were purchased directly from Greenfire Farms and have been raised here since 2021. They are the best scavengers on the farm, and they lay large, beautiful white eggs.",
      "There is one rare Lemon Deathlayer hen in the Deathlayer pen, so hatching eggs may include Lemon Deathlayer eggs.",
    ],
    traits: [
      { label: "Origin", value: "Germany, with a history dating back over 400 years" },
      { label: "Egg color", value: "Large, beautiful white eggs" },
      { label: "Habits", value: "Prefer to eat, sleep, and play outside; rarely go inside their shelter" },
    ],
    sections: [
      {
        heading: "Why Gold Deathlayers",
        paragraphs: [
          "They are known as prolific layers, highly independent, and among the best scavengers in the poultry world. They thrive outdoors.",
          "They are called Deathlayers because they lay one large white egg every day, consistently.",
        ],
      },
    ],
  },
  bresse: {
    intro: [
      "At Hogg's Heaven, the Bresse has become a family staple. The breed produces 240+ eggs a year and is among the best chicken meat the farm has raised.",
      "American Bresse is often called the \"Wagyu of Chickens\" for tender, richly marbled meat.",
    ],
    traits: [
      { label: "Egg color", value: "Large cream to whitish cream; tan eggs from the Bresse hens" },
      { label: "Laying", value: "240+ eggs a year" },
      { label: "Temperament", value: "Easy-going, mild, calm yet alert" },
      { label: "Use", value: "Dual purpose, eggs and meat" },
    ],
    sections: [
      {
        heading: "White and Black Bresse",
        paragraphs: [
          "The farm acquired 2 lines of White American Bresse in 2021, one directly from Greenfire Farms (a 2019 import) and another from a breeder who worked with the original 2017 imported line, then spent 3 years refining them.",
          "Three lines of Black American Bresse came in 2022. Those lines had heavy leakage, so breeding focused on pure black coloration. Most chicks will be solid black, and some silver leakage is still possible. Black Bresse are slightly smaller than White Bresse and lay 240+ eggs per year.",
          "Bresse hens are excellent layers and start laying as early as 5 months. The roosters do like their girls, so the farm keeps a higher ratio of hens to roosters.",
        ],
      },
    ],
  },
  "ayam-cemani": listingCopy["ayam-cemani"],
  "french-wheaten-marans": {
    intro: [
      "French Wheaten Marans are great dark brown egg layers. Instead of a dark black hen, these birds carry whites, tans, and browns, with feathered shanks.",
    ],
    traits: [
      { label: "Egg color", value: "Dark brown to rich, darker tan" },
      { label: "Appearance", value: "Whites, tans, and browns, with feathered shanks" },
      { label: "Temperament", value: "Kind, sweet, calm, and gentle" },
      { label: "Tail feathers", value: "Black (regular), gray (blue), or all white (splash)" },
    ],
    sections: [
      {
        heading: "On the farm",
        paragraphs: [
          "This breed is one of the very first the farm began breeding, and it remains a cornerstone of the breeding program. They are excellent egg layers once they get going.",
          "The hatching-egg pen includes one Splash hen.",
        ],
      },
    ],
  },
  "black-copper-marans": {
    intro: [
      "Black Copper Marans are renowned for rich, dark chocolate brown eggs. The birds on the farm come from three different lines.",
    ],
    traits: [
      { label: "Egg color", value: "Rich, dark chocolate brown" },
      { label: "Appearance", value: "Striking black and copper plumage" },
      { label: "Temperament", value: "Hardy, calm, and excellent foragers" },
    ],
    sections: [
      {
        heading: "The farm's lines",
        paragraphs: [
          "One line comes from a fellow breeder who has won awards with the brother of our rooster. Some birds came directly from Greenfire Farms. Others came from another breeder who has worked on her line for several years.",
          "They are calm and easy to manage, hardy across climates, and strong foragers.",
        ],
      },
    ],
  },
};
