import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Construction Progress & Project Updates | Pardis",
  description:
    "Latest construction progress of Pardis projects in Chembur, Mumbai: Pardis Shingadia, Sai Saburi, Pardis 71, Pardis Chitragandha and Pardis Shivansh.",
  alternates: { canonical: "https://pardis.in/ongoing-projects" },
};

type Status = "completed" | "advanced" | "construction";
type Stage = { label: string; note: string; state: "done" | "live" | "next" };
type Project = {
  id: string;
  name: string;
  status: Status;
  badge: string;
  headline: string;
  milestone?: string; // highlighted line, used for completed projects
  slabs: number; // slabs completed so far
  totalSlabs: number; // total slabs in the building
  caption: string;
  stages: Stage[];
};

// UPDATE HERE when work progresses.
const LAST_UPDATED = "October 2026";

const projects: Project[] = [
  {
    id: "pardis-shingadia",
    name: "Pardis Shingadia",
    status: "completed",
    badge: "Completed",
    headline:
      "Pardis Shingadia has been completed with all 10 slabs, and the Occupation Certificate (OC) has been received.",
    milestone: "OC received on 24 September 2026",
    slabs: 10,
    totalSlabs: 10,
    caption: "All 10 slabs completed",
    stages: [],
  },
  {
    id: "sai-saburi",
    name: "Sai Saburi",
    status: "advanced",
    badge: "Nearing possession",
    headline:
      "Sai Saburi is nearing possession. All 10 slabs and the superstructure are complete, and plastering is currently in progress.",
    slabs: 10,
    totalSlabs: 10,
    caption: "All 10 slabs completed",
    stages: [
      { label: "Slabs and superstructure", note: "Completed", state: "done" },
      { label: "Plastering", note: "In progress", state: "live" },
      { label: "Finishing and handover", note: "Upcoming", state: "next" },
    ],
  },
  {
    id: "pardis-71",
    name: "Pardis 71",
    status: "advanced",
    badge: "Advanced stage",
    headline:
      "All 9 slabs and the superstructure of Pardis 71 are complete. Final tank work is currently in progress.",
    slabs: 9,
    totalSlabs: 9,
    caption: "All 9 slabs completed",
    stages: [
      { label: "Slabs and superstructure", note: "Completed", state: "done" },
      { label: "Final tank work", note: "In progress", state: "live" },
      { label: "Finishing and handover", note: "Upcoming", state: "next" },
    ],
  },
  {
    id: "chitragandha",
    name: "Pardis Chitragandha",
    status: "construction",
    badge: "Under construction",
    headline:
      "Pardis Chitragandha has completed 11 of its 14 slabs, and construction is progressing steadily.",
    slabs: 11,
    totalSlabs: 14,
    caption: "11 of 14 slabs completed",
    stages: [
      { label: "Foundation and podium", note: "Completed", state: "done" },
      { label: "Slab casting", note: "11 of 14 slabs completed; upper floors in progress", state: "live" },
      { label: "Plastering and finishing", note: "Upcoming", state: "next" },
    ],
  },
  {
    id: "shivansh",
    name: "Pardis Shivansh",
    status: "construction",
    badge: "Under construction",
    headline:
      "Pardis Shivansh has completed 4 of its 14 slabs. Work on the 5th slab will commence shortly.",
    slabs: 4,
    totalSlabs: 14,
    caption: "4 of 14 slabs completed",
    stages: [
      { label: "Foundation", note: "Completed", state: "done" },
      { label: "Slab casting", note: "4 of 14 slabs completed; 5th slab to commence shortly", state: "live" },
      { label: "Plastering and finishing", note: "Upcoming", state: "next" },
    ],
  },
  {
    id: "parvati-pardis",
    name: "Parvati Pardis",
    status: "construction",
    badge: "Under construction",
    headline:
      "Parvati Pardis has moved into the construction stage. Excavation is currently in progress.",
    slabs: 0,
    totalSlabs: 10,
    caption: "10 slabs planned",
    stages: [
      { label: "Excavation", note: "In progress", state: "live" },
      { label: "Foundation", note: "Upcoming", state: "next" },
      { label: "Slab casting", note: "10 slabs planned", state: "next" },
      { label: "Plastering and finishing", note: "Upcoming", state: "next" },
    ],
  },
];

const statusStyle: Record<Status, { bar: string; pill: string; dot: string }> = {
  completed: { bar: "bg-[#15803D]", pill: "bg-[#15803D]", dot: "bg-[#15803D]" },
  advanced: { bar: "bg-[#1D427A]", pill: "bg-[#1D427A]", dot: "bg-[#1D427A]" },
  construction: { bar: "bg-[#A6192E]", pill: "bg-[#A6192E]", dot: "bg-[#A6192E]" },
};

const summary: { status: Status; label: string }[] = [
  { status: "completed", label: "Completed" },
  { status: "advanced", label: "Advanced stage" },
  { status: "construction", label: "Under construction" },
];

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

function SlabStack({ slabs, totalSlabs }: { slabs: number; totalSlabs: number }) {
  const inProgress = slabs < totalSlabs;
  return (
    <div className="flex w-24 flex-col-reverse gap-[3px]" aria-hidden="true">
      {Array.from({ length: totalSlabs }).map((_, i) => {
        const done = i < slabs;
        const latest = inProgress && i === slabs - 1;
        return (
          <div
            key={i}
            className={`h-[11px] rounded-[2px] ${
              latest ? "bg-[#A6192E]" : done ? "bg-[#1D427A]" : "bg-gray-200"
            }`}
          />
        );
      })}
    </div>
  );
}

function stageDot(state: Stage["state"]) {
  if (state === "done") return "border-[#15803D] bg-[#15803D]";
  if (state === "live") return "border-[#A6192E] bg-[#A6192E]";
  return "border-gray-300 bg-white";
}

export default function OngoingProjectsPage() {
  const featured = projects.filter((p) => p.status === "completed");
  const others = projects.filter((p) => p.status !== "completed");

  return (
    <main className="bg-slate-50 text-gray-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1D427A] pb-28 pt-32 text-white md:pt-40">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#2d5595] opacity-60" />
        <div className="pointer-events-none absolute -bottom-32 right-40 h-72 w-72 rounded-full bg-[#A6192E] opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl">
            Construction progress, straight from the site
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-200 md:text-xl">
            Track every Pardis project from foundation to handover. Updated as work moves from slab to slab.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            {summary.map((s) => (
              <div key={s.status} className="flex items-center gap-4 rounded-xl bg-white/10 px-6 py-4 ring-1 ring-white/20">
                <span className={`h-3 w-3 rounded-full ${statusStyle[s.status].dot} ring-2 ring-white`} />
                <span className="text-4xl font-extrabold leading-none">
                  {projects.filter((p) => p.status === s.status).length}
                </span>
                <span className="text-sm font-semibold text-slate-100">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Completed projects: featured banner */}
      <section className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        {featured.map((p) => (
          <article
            key={p.id}
            id={p.id}
            className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#15803D] to-[#14532D] p-8 text-white shadow-2xl md:p-12"
          >
            <div className="flex flex-col gap-8 md:flex-row md:items-center">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-2 ring-white/40 md:h-36 md:w-36">
                <CheckIcon className="h-16 w-16 md:h-20 md:w-20" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-white px-4 py-1 text-sm font-bold text-[#14532D]">
                  {p.badge}
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">{p.name}</h2>
                <p className="mt-3 max-w-2xl text-lg text-green-50">{p.headline}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {p.milestone && (
                    <p className="rounded-lg bg-white px-5 py-3 text-lg font-bold text-[#14532D]">
                      {p.milestone}
                    </p>
                  )}
                  <p className="rounded-lg bg-white/15 px-5 py-3 text-lg font-semibold ring-1 ring-white/40">
                    {p.caption}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Ongoing projects */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {others.map((p) => (
            <article key={p.id} id={p.id} className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-gray-100">
              <div className={`h-2 ${statusStyle[p.status].bar}`} />
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold text-white ${statusStyle[p.status].pill}`}>
                      {p.badge}
                    </span>
                    <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#1D427A] md:text-3xl">
                      {p.name}
                    </h2>
                  </div>
                  <figure className="flex shrink-0 flex-col items-center">
                    <SlabStack slabs={p.slabs} totalSlabs={p.totalSlabs} />
                    <figcaption className="mt-2 max-w-[8rem] text-center text-xs font-semibold text-gray-600">
                      {p.caption}
                    </figcaption>
                  </figure>
                </div>

                <p className="mt-5 text-base leading-relaxed text-gray-700">{p.headline}</p>

                <ol className="mt-6 border-l-2 border-gray-200">
                  {p.stages.map((s) => (
                    <li key={s.label} className="relative pb-5 pl-6 last:pb-0">
                      <span className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 ${stageDot(s.state)}`} />
                      <span className="block font-semibold text-gray-900">{s.label}</span>
                      <span className="block text-sm text-gray-500">{s.note}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-sm text-gray-500">
          Progress last updated: {LAST_UPDATED}. Earlier completed Pardis buildings are on the{" "}
          <Link href="/projects" className="text-[#1D427A] underline hover:text-[#A6192E]">
            Projects
          </Link>{" "}
          page.
        </p>
      </section>

      {/* Call to action */}
      <section className="bg-[#1D427A] py-14 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-2xl font-bold">Want to visit a site or know more about a project?</p>
          <p className="mt-3 text-slate-200">
            Call{" "}
            <a href="tel:+919833555680" className="font-semibold underline hover:text-white">
              +91 9833555680
            </a>{" "}
            or email{" "}
            <a href="mailto:sales.pardis@gmail.com" className="font-semibold underline hover:text-white">
              sales.pardis@gmail.com
            </a>
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-md border-2 border-white px-8 py-3 font-bold transition-all duration-300 hover:bg-white hover:text-[#1D427A]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
