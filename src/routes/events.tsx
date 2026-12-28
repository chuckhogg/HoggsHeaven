import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/events")({
  component: EventsPage,
  head: () => ({ meta: [{ title: "Events | Hogg's Heaven Farm" }] }),
});

function EventsPage() {
  return (
    <Shell>
      <p className="text-xs font-semibold uppercase tracking-widest text-barn">Farm calendar</p>
      <h1 className="mt-2 text-4xl">Events</h1>

      <section className="mt-8">
        <h2 className="text-3xl">Upcoming Hatches</h2>
        <article className="mt-4 rounded-card border border-line bg-paper p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-2xl">First Hatch</h3>
            <p className="font-semibold text-barn">Feb. 7</p>
          </div>
          <p className="mt-3 text-lg">50 Bresse eggs to begin filling orders</p>
          <p className="mt-2 text-lg">
            Black copper maran, French Wheaten Maran, Speckled Sussex, both color varieties of the PIta Pinta Asturiana, and a couple Ayam Cemani
          </p>
        </article>
      </section>

      <section className="mt-10">
        <h2 className="text-3xl">NOn Hatching Events</h2>
        <p className="mt-3 text-muted">No non-hatching events are listed right now.</p>
      </section>
    </Shell>
  );
}
