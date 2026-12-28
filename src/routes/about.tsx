import { createFileRoute } from "@tanstack/react-router";
import { LOGO_URL, reviews } from "@/lib/catalog";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/about")({ component: AboutPage });

export const FACEBOOK_REVIEWS_URL = "https://www.facebook.com/hoggsheaven/reviews/";

// Chuck's About story, kept word for word as he provided it.
const story = [
  "Hogg\u2019s Heaven Farm began when Chuck and Angela Hogg moved to a peaceful 5-acre plot in Shelby County, Kentucky. Initially, the land served as a playground for dirt bikes and family fun \u2013 first with their son, then their daughter, and later, another son! The large backyard quickly became the site of soccer practice and countless family memories.",
  "In 2009, they took the first step towards farm life by starting a small flock of chickens for their family to enjoy. This humble beginning sparked a deeper passion for raising animals. By 2018, Angela and Hannah decided to expand their flock, adding chicks and ducklings that reignited their love for poultry farming. By 2019, their small flock had grown, prompting a search for rare and exotic chicken breeds that weren\u2019t commonly found in Kentucky.",
  "Chuck\u2019s hobby of hatching Ayam Cemani chicks blossomed into a full-fledged venture, sourcing high-quality birds from across the country, including lines from Raven and Greenfire Farms. In tandem, Chuck\u2019s fascination with incubators led him to build his own, outfitting them with sensors and electronics from scratch.",
  "By 2020, the farm\u2019s passion for rare breeds continued to grow. Chuck and Angela sought out unique poultry lines, some of which had never been seen in Kentucky. That same year, the farm expanded its protection efforts with the addition of two Bulgarian Shepherds \u2013 Athena and Apollo \u2013 Karakachans, a rare breed in the U.S. Their first litter arrived in 2022, further solidifying the farm\u2019s commitment to animal welfare.",
  "As the demand for Hogg\u2019s Heaven Farm chicks grew, by 2022 they were hatching 100-200 chicks every three days to meet the needs of local customers. People travel from up to 5 hours away to get their hands on these healthy, high-quality birds. While the farm doesn\u2019t yet ship, they hope to begin offering shipping in 2023.",
  "At the heart of it all, Hogg\u2019s Heaven Farm remains a husband-and-wife team dedicated to educating others and providing healthy, high-quality chicks that represent the best of each breed.",
];

function AboutPage() {
  return (
    <Shell>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 text-lg">
          <p className="text-xs font-semibold uppercase tracking-widest text-barn">About us</p>
          <h1 className="text-4xl">Hogg's Heaven Farm</h1>
          {story.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
        <div className="space-y-5">
          <figure className="overflow-hidden rounded-card border border-line bg-paper">
            <img
              src="/about-farm.png"
              alt="A boy holding a buff-colored hen in front of a wooden barn, with chickens in the yard"
              width={400}
              height={533}
              className="mx-auto h-auto w-full max-w-md object-cover"
            />
          </figure>
          <aside className="rounded-card border border-line bg-paper p-5">
            <img src={LOGO_URL} alt="Hogg's Heaven Farm" className="h-24 w-auto max-w-full object-contain" />
            <h2 className="mt-4 text-2xl">Visit</h2>
            <p className="mt-2 text-muted">
              Shelbyville, Kentucky 40065
              <br />
              Message ahead for a farm visit.
              <br />
              <a className="text-barn" href="mailto:farm@hoggs.org">farm@hoggs.org</a>
            </p>
            <p className="mt-3">
              <a className="font-semibold text-barn" href="https://www.facebook.com/hoggsheaven" target="_blank" rel="noreferrer">Facebook</a>
            </p>
          </aside>
        </div>
      </div>
      <section className="mt-12">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-4xl">Reviews</h2>
            <p className="mt-1 text-sm text-muted">100% recommend · 17 reviews on Facebook</p>
          </div>
          <a className="font-semibold text-barn" href={FACEBOOK_REVIEWS_URL} target="_blank" rel="noreferrer">
            See all reviews on Facebook
          </a>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {reviews.map((review) => (
            <article key={review.name + review.date} className="rounded-card border border-line bg-paper p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-barn">Recommends</p>
              <p className="mt-2">&ldquo;{review.text}&rdquo;</p>
              <p className="mt-3 font-semibold">{review.name}</p>
              <p className="text-sm text-muted">{review.date}</p>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}
