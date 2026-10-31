import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ongoing Projects & Construction Updates | Pardis",
  description:
    "Live construction progress of Pardis projects in Chembur, Mumbai: Sai Saburi, Pardis Chitragandha and Pardis Shivansh.",
  alternates: { canonical: "https://pardis.in/ongoing-projects" },
};

type Stage = { label: string; note: string; state: "done" | "live" | "next" };

type Project = {
  id: string;
  name: string;
  badge: string;
  nearPossession?: boolean;
  headline: string;
  slabs: number; // number of slabs cast: draws one bar per slab
  solid?: boolean; // true = show one solid block (used when the building is complete up to superstructure)
  caption: string;
  stages: Stage[];
};

// UPDATE HERE when work progresses: change slabs, headline, caption and stage states.
const LAST_UPDATED = "October 2026";

const projects: Project[] = [
  {
    id: "sai-saburi",
    name: "Sai Saburi",
    badge: "Nearing possession",
    nearPossession: true,
    headline: "Superstructure is ready. Plastering is in progress.",
    slabs: 1,
    solid: true,
    caption: "Superstructure complete",
    stages: [
      { label: "Slabs and superstructure", note: "Complete", state: "done" },
      { label: "Plastering", note: "In progress", state: "live" },
      { label: "Finishing and handover", note: "Next", state: "next" },
    ],
  },
  {
    id: "chitragandha",
    name: "Pardis Chitragandha",
    badge: "Under construction",
    headline: "11th slab cast.",
    slabs: 11,
    caption: "11 slabs cast",
    stages: [
      { label: "Foundation and podium", note: "Complete", state: "done" },
      { label: "Slab casting", note: "11th slab done, upper floors continue", state: "live" },
      { label: "Plastering and finishing", note: "Upcoming", state: "next" },
    ],
  },
  {
    id: "shivansh",
    name: "Pardis Shivansh",
    badge: "Under construction",
    headline: "4th slab cast.",
    slabs: 4,
    caption: "4 slabs cast",
    stages: [
      { label: "Foundation", note: "Complete", state: "done" },
      { label: "Slab casting", note: "4th slab done, upper floors continue", state: "live" },
      { label: "Plastering and finishing", note: "Upcoming", state: "next" },
    ],
  },
];

function SlabStack({ slabs, solid }: { slabs: number; solid?: boolean }) {
  if (solid) {
    return <div className="h-24 w-24 rounded-sm bg-[#1D427A]" aria-hidden="true" />;
  }
  return (
    <div className="flex w-24 flex-col-reverse gap-[3px]" aria-hidden="true">
      {Array.from({ length: slabs }).map((_, i) => (
        <div
          key={i}
          className={`h-[11px] rounded-[1px] ${i === slabs - 1 ? "bg-[#A6192E]" : "bg-[#1D427A]"}`}
        />
      ))}
    </div>
  );
}

function dotClass(state: Stage["state"]) {
  if (state === "done") return "border-[#1D427A] bg-[#1D427A]";
  if (state === "live") return "border-[#A6192E] bg-[#A6192E]";
  return "border-gray-300 bg-white";
}

export default function OngoingProjectsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-[#1D427A] pb-16 pt-32 text-white md:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
            Ongoing projects, on site today
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-200">
            Where each Pardis building stands right now. Updated as work moves
            from slab to slab.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {projects.map((p) => (
          <article
            key={p.id}
            id={p.id}
            className="grid grid-cols-1 gap-6 border-b border-gray-200 py-10 md:grid-cols-[160px_1fr] md:gap-10"
          >
            <figure className="flex flex-col justify-end md:items-start">
              <SlabStack slabs={p.slabs} solid={p.solid} />
              <figcaption className="mt-2 text-sm text-gray-500">{p.caption}</figcaption>
            </figure>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#1D427A] md:text-3xl">
                {p.name}
              </h2>
              <span
                className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-semibold text-white ${
                  p.nearPossession ? "bg-[#1D427A]" : "bg-[#A6192E]"
                }`}
              >
                {p.badge}
              </span>
              <p className="mt-4 text-lg font-semibold text-gray-900">{p.headline}</p>

              <ol className="mt-6 border-l-2 border-gray-200">
                {p.stages.map((s) => (
                  <li key={s.label} className="relative pb-5 pl-6 last:pb-0">
                    <span
                      className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 ${dotClass(s.state)}`}
                    />
                    <span className="block font-medium text-gray-900">{s.label}</span>
                    <span className="block text-sm text-gray-500">{s.note}</span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        ))}

        <p className="pt-6 text-sm text-gray-500">
          Progress last updated: {LAST_UPDATED}. Completed Pardis buildings are on the{" "}
          <Link href="/projects" className="text-[#1D427A] underline hover:text-[#A6192E]">
            Projects
          </Link>{" "}
          page.
        </p>
      </section>

      {/* Call to action */}
      <section className="mt-8 bg-[#1D427A] py-12 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-xl font-semibold">
            Want to visit a site or know more about a project?
          </p>
          <p className="mt-2 text-slate-200">
            Call{" "}
            <a href="tel:+919833555680" className="underline hover:text-white">
              +91 9833555680
            </a>{" "}
            or email{" "}
            <a href="mailto:sales.pardis@gmail.com" className="underline hover:text-white">
              sales.pardis@gmail.com
            </a>
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-md border-2 border-white px-6 py-2 font-bold transition-all duration-300 hover:bg-white hover:text-[#1D427A]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
