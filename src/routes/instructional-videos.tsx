import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/instructional-videos")({
  component: InstructionalVideosPage,
  head: () => ({ meta: [{ title: "Instructional Videos | Hogg's Heaven Farm" }] }),
});

const videos = [
  {
    title: "prepping eggs for incubation",
    description:
      "In this video it is discussed how to prep the eggs before you put them into the incubator.  Pretty easy and quick!",
    src: "https://player.vimeo.com/video/787401040?h=196e4b19a0&autoplay=0&title=0&portrait=0&byline=0&badge=0&loop=0&muted=0&controls=1",
  },
  {
    title: "Starting Incubation",
    description:
      "Adding eggs to your incubator can be exciting! This video it is discussed how we begin our incubation process.",
    src: "https://player.vimeo.com/video/787401642?h=8ed36f9bfd&autoplay=0&title=0&portrait=0&byline=0&badge=0&loop=0&muted=0&controls=1",
  },
  {
    title: "Candling the Eggs",
    description:
      "In this video we try to show you how easy candling eggs can be!  We usually candle on the 10th or 11th day to check for development and see how the hatch is going.",
    src: "https://player.vimeo.com/video/791017842?h=1a6bbe854c&autoplay=0&title=0&portrait=0&byline=0&badge=0&loop=0&muted=0&controls=1",
  },
];

function InstructionalVideosPage() {
  return (
    <Shell>
      <p className="text-xs font-semibold uppercase tracking-widest text-barn">Learn</p>
      <h1 className="mt-2 text-4xl">Instructional Videos</h1>
      <div className="mt-8 grid gap-8">
        {videos.map((video) => (
          <article key={video.src} className="overflow-hidden rounded-card border border-line bg-paper">
            <div className="aspect-video bg-ink">
              <iframe
                title={video.title}
                src={video.src}
                className="h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-5">
              <h2 className="text-2xl">{video.title}</h2>
              <p className="mt-2 text-lg">{video.description}</p>
            </div>
          </article>
        ))}
      </div>
    </Shell>
  );
}
