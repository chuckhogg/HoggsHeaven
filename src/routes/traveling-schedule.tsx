import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/traveling-schedule")({
  component: TravelingSchedulePage,
  head: () => ({ meta: [{ title: "Traveling Schedule | Hogg's Heaven Farm" }] }),
});

const stops = [
  { city: "CINcinnati", dates: "Feb 24,25,26", note: "locations and times are TBD" },
  { city: "Knoxville", dates: "March 11", note: "Location and time TBD" },
  { city: "Indianapolis", dates: "March 18 or 19", note: "Grand Park Sports Complex, time TBD" },
  { city: "Cincinnati", dates: "March 18 or 19", note: "location and time TBD" },
  { city: "lexington", dates: "March 25", note: "location and time TBD" },
  { city: "Cleveland", dates: "April 14 or 15", note: "Location and time TBD" },
  { city: "Columbus", dates: "April 14 or 15", note: "Location and time TBD" },
  { city: "indianapolis", dates: "April 21 or 22", note: "Location and time TBD" },
  { city: "Cincinnati", dates: "April 27-30", note: "Location and time TBD—locations will differ each day" },
];

function TravelingSchedulePage() {
  return (
    <Shell>
      <p className="text-xs font-semibold uppercase tracking-widest text-barn">Meetups</p>
      <h1 className="mt-2 text-4xl">Welcome</h1>
      <p className="mt-4 max-w-3xl text-lg">
        We have two VERY competitive soccer player children that keep us on the move! We travel almost every single weekend March-early June. On this page you can see upcoming locations and dates. We are willing to meet you at our locations (possibly on the way there too) if you can meet directly off the interstate at a convenient/quick exit location.
      </p>

      <section className="mt-10">
        <h2 className="text-3xl">Locations and Dates</h2>
        <div className="mt-4 overflow-hidden rounded-card border border-line bg-paper">
          <div className="hidden grid-cols-[1fr_12rem_1.4fr] gap-4 border-b border-line bg-cream px-5 py-3 text-sm font-semibold uppercase tracking-widest text-barn md:grid">
            <span>Cities</span>
            <span>Dates</span>
            <span>Notes</span>
          </div>
          <ul>
            {stops.map((stop) => (
              <li
                key={stop.city + stop.dates}
                className="grid gap-1 border-b border-line px-5 py-4 last:border-b-0 md:grid-cols-[1fr_12rem_1.4fr] md:gap-4"
              >
                <strong className="text-lg">{stop.city}</strong>
                <span>{stop.dates}</span>
                <span className="text-muted">{stop.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}
