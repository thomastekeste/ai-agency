"use client";

import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Content — edit these to make the site yours                        */
/* ------------------------------------------------------------------ */

const STATS = [
  { value: "1 in 4", label: "calls to service businesses go unanswered — straight to a competitor" },
  { value: "78%", label: "of customers hire whoever picks up first" },
  { value: "$1,200+", label: "average value of a single missed service call" },
];

const PILLARS = [
  {
    title: "Websites that win work",
    body: "Fast, modern sites that look the part and turn visitors into booked jobs — not a brochure that just sits there.",
  },
  {
    title: "Custom apps & tools",
    body: "Internal tools, customer apps, and dashboards built around how your business actually runs. No off-the-shelf compromises.",
  },
  {
    title: "Workflows & automation",
    body: "Kill the paperwork. Scheduling, dispatch, invoicing, and follow-ups that run themselves so your team can stay on the work.",
  },
  {
    title: "AI that answers & books",
    body: "Calls, texts, and chats handled 24/7 — booked into your schedule and synced to the software you already use. Never miss a lead again.",
  },
];

const STEPS = [
  {
    no: "01",
    title: "We learn your business",
    body: "An hour with you to capture how you answer calls, what you charge, and how you like to book. Your voice, your rules.",
  },
  {
    no: "02",
    title: "We design & build it",
    body: "Site, app, or automation — we build it and tune it until it fits how you work, then connect it to the tools you already use.",
  },
  {
    no: "03",
    title: "It goes to work",
    body: "Live in days, not months. You watch the booked jobs roll in — and we stay on to keep it sharp.",
  },
];

const RESULTS = [
  { value: "Days", label: "from kickoff to launched — not months" },
  { value: "90%", label: "of calls captured and booked" },
  { value: "24/7", label: "automations running for you" },
];

const TIMELINE = [
  { day: "Day 1", title: "Discovery call", note: "We learn your business" },
  { day: "Day 3", title: "Design approved", note: "You sign off on the look" },
  { day: "Day 5", title: "Build complete", note: "Site, app & automations wired up" },
  { day: "Day 7", title: "Go live", note: "Booked jobs start rolling in" },
];

const INDUSTRIES = [
  "HVAC",
  "Plumbing",
  "Electrical",
  "Trucking",
  "Logistics",
  "Fleet & dispatch",
  "Roofing",
  "Garage doors",
  "Pest control",
  "Refrigeration",
];

/* ------------------------------------------------------------------ */

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineSectionRef = useRef<HTMLDivElement>(null);
  const [showAfter, setShowAfter] = useState(false);
  const [timelineActive, setTimelineActive] = useState(false);

  useEffect(() => {
    const els = rootRef.current?.querySelectorAll(".reveal");
    if (!els?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.16 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = timelineSectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimelineActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="relative overflow-clip">
      {/* ---------------------------------------------------------- nav */}
      <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-blue text-sm font-bold text-white">
              M
            </span>
            <span className="display text-xl font-semibold">Mainline</span>
          </a>
          <nav className="hidden items-center gap-9 text-sm font-medium text-muted md:flex">
            <a href="#what" className="transition-colors hover:text-ink">What it does</a>
            <a href="#how" className="transition-colors hover:text-ink">How it works</a>
            <a href="#difference" className="transition-colors hover:text-ink">Before &amp; after</a>
            <a href="#results" className="transition-colors hover:text-ink">Results</a>
            <a href="#industries" className="transition-colors hover:text-ink">Industries</a>
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-blue px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue/20 transition-colors hover:bg-blue-deep"
          >
            Book a call
          </a>
        </div>
      </header>

      {/* --------------------------------------------------------- hero */}
      <section id="top" className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              className="label mb-6 inline-flex items-center gap-2 rounded-full border border-line-blue bg-blue-tint px-4 py-1.5 text-[11px] text-blue-deep"
              style={{ animation: "rise 0.7s both 0.05s" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue" />
              Technology built for the trades
            </p>
            <h1
              className="display text-[clamp(2.6rem,6.5vw,5rem)] font-semibold"
              style={{ animation: "rise 0.8s both 0.12s" }}
            >
              Update your business with{" "}
              <span className="serif-italic text-blue">technology.</span>
            </h1>
            <p
              className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
              style={{ animation: "rise 0.8s both 0.24s" }}
            >
              We build the websites, apps, and automated workflows that modern
              service businesses run on — from a site that books jobs to AI that
              answers every call. Custom-built around how you actually work.
            </p>
            <div
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animation: "rise 0.8s both 0.36s" }}
            >
              <a
                href="#contact"
                className="group flex items-center justify-center gap-2 rounded-full bg-blue px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue/25 transition-colors hover:bg-blue-deep"
              >
                Book a free call
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#what"
                className="flex items-center justify-center gap-2 rounded-full border border-line-blue bg-surface px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-blue-tint"
              >
                See how it works
              </a>
            </div>
            <p
              className="mt-6 text-sm text-muted-2"
              style={{ animation: "rise 0.8s both 0.46s" }}
            >
              Live in days · Works with your current software · No long contracts
            </p>
          </div>

          {/* floating mock call card */}
          <div className="lg:col-span-5">
            <div
              className="relative mx-auto max-w-sm"
              style={{ animation: "rise 0.9s both 0.4s" }}
            >
              <div
                className="rounded-3xl border border-line-blue bg-surface p-6 shadow-2xl shadow-blue/10"
                style={{ animation: "floaty 6s ease-in-out infinite" }}
              >
                <div className="flex items-center justify-between">
                  <span className="label text-[10px] text-muted-2">Incoming call</span>
                  <span className="flex items-center gap-1.5 rounded-full bg-blue-tint px-2.5 py-1 text-[11px] font-semibold text-blue-deep">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue" />
                    Live
                  </span>
                </div>
                <p className="mt-4 text-sm text-muted-2">Caller</p>
                <p className="display text-2xl font-semibold">Sarah · New AC unit</p>

                <div className="mt-5 space-y-2.5">
                  <div className="rounded-2xl rounded-bl-md bg-cream-2 px-4 py-3 text-sm text-ink">
                    “My AC just quit and it&apos;s 95° out — can someone come today?”
                  </div>
                  <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-blue px-4 py-3 text-sm text-white">
                    Absolutely. I can get a tech to you between 2–4pm today. Want me to lock it in?
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-2xl border border-line-blue bg-blue-tint px-4 py-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-2">Booked</p>
                    <p className="font-semibold text-ink">Today · 2:00 PM</p>
                  </div>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-blue text-white">✓</span>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 -z-10 h-28 w-28 rounded-full bg-sky/40 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- trust strip */}
      <div className="border-y border-line/70 bg-surface/60">
        <div className="mx-auto max-w-6xl px-5 py-5 sm:px-8">
          <div className="overflow-hidden">
            <div className="ticker-track items-center text-sm font-semibold text-muted-2">
              {[0, 1].map((dup) => (
                <span key={dup} className="flex shrink-0 items-center">
                  <span className="px-6 text-muted-2">Trusted across the trades:</span>
                  {INDUSTRIES.map((ind) => (
                    <span key={ind} className="flex items-center">
                      <span className="px-6 text-ink/70">{ind}</span>
                      <span className="text-blue-soft">•</span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------- stats */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <p className="label mb-4 text-xs text-blue-deep">Why it matters</p>
          <h2 className="display text-[clamp(1.9rem,4.5vw,3.2rem)] font-semibold">
            Falling behind on tech quietly{" "}
            <span className="serif-italic text-blue">costs you</span> customers.
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {STATS.map((s, i) => (
            <div
              key={s.value}
              className="reveal rounded-3xl border border-line-blue bg-surface p-8 text-center shadow-sm"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="display text-[clamp(2.6rem,5vw,3.6rem)] font-semibold text-blue">
                {s.value}
              </div>
              <p className="mx-auto mt-2 max-w-[26ch] leading-relaxed text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------- what */}
      <section id="what" className="border-y border-line/70 bg-surface/70">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="reveal mb-14 max-w-2xl">
            <p className="label mb-4 text-xs text-blue-deep">What we build</p>
            <h2 className="display text-[clamp(2rem,5vw,3.6rem)] font-semibold">
              Everything your business needs to{" "}
              <span className="serif-italic text-blue">run modern.</span>
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {PILLARS.map((p, i) => (
              <article
                key={p.title}
                className="reveal group rounded-3xl border border-line-blue bg-cream p-8 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue/10"
                style={{ transitionDelay: `${(i % 2) * 0.1}s` }}
              >
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-blue-tint text-blue-deep">
                  <span className="text-lg font-bold">{i + 1}</span>
                </div>
                <h3 className="display mb-3 text-2xl font-semibold">{p.title}</h3>
                <p className="leading-relaxed text-muted">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- how */}
      <section id="how" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="reveal mb-14 max-w-2xl">
          <p className="label mb-4 text-xs text-blue-deep">How it works</p>
          <h2 className="display text-[clamp(2rem,5vw,3.6rem)] font-semibold">
            Up and running in{" "}
            <span className="serif-italic text-blue">days.</span> Not months.
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div
              key={s.no}
              className="reveal relative rounded-3xl border border-line bg-surface p-8 shadow-sm"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <span className="display text-5xl font-semibold text-blue-soft/60">{s.no}</span>
              <h3 className="display mt-4 mb-3 text-xl font-semibold">{s.title}</h3>
              <p className="leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------ before / after */}
      <section id="difference" className="border-y border-line/70 bg-surface/70">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="reveal mx-auto mb-12 max-w-2xl text-center">
            <p className="label mb-4 text-xs text-blue-deep">See the difference</p>
            <h2 className="display text-[clamp(2rem,5vw,3.6rem)] font-semibold">
              Picture your business{" "}
              <span className="serif-italic text-blue">before &amp; after.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">
              Most trade businesses leave money on the table every single day. Here&apos;s
              what changes when your front office finally runs on modern tech.
            </p>
          </div>

          {/* toggle */}
          <div className="reveal mb-10 flex justify-center">
            <div className="inline-flex rounded-full border border-line-blue bg-cream p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setShowAfter(false)}
                aria-pressed={!showAfter}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  !showAfter ? "bg-surface text-ink shadow-sm" : "text-muted-2 hover:text-ink"
                }`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setShowAfter(true)}
                aria-pressed={showAfter}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  showAfter ? "bg-blue text-white shadow-sm" : "text-muted-2 hover:text-ink"
                }`}
              >
                After
              </button>
            </div>
          </div>

          {/* cards */}
          <div className="reveal grid items-stretch gap-5 md:grid-cols-2">
            {/* BEFORE */}
            <article
              className={`rounded-3xl border p-7 transition-all duration-500 ${
                showAfter
                  ? "border-line bg-cream-2/60 opacity-50 md:scale-[0.97] md:saturate-[0.4]"
                  : "border-line bg-cream-2 opacity-100 shadow-md"
              } ${showAfter ? "hidden md:block" : "block"}`}
            >
              <div className="flex items-center justify-between">
                <span className="label text-[10px] text-muted-2">Before</span>
                <span className="flex items-center gap-1.5 rounded-full bg-[#e9d9d2] px-2.5 py-1 text-[11px] font-semibold text-[#9c5246]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c0604f]" />
                  3 missed calls today
                </span>
              </div>
              <p className="display mt-4 text-2xl font-semibold text-ink/80">Comfort Air HVAC</p>
              <p className="mt-1 text-sm text-muted-2">Website: none · Booking: phone only</p>

              <div className="mt-5 space-y-2.5">
                <div className="flex items-center gap-3 rounded-2xl border border-line bg-cream/60 px-4 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#e9d9d2] text-[#9c5246]">✕</span>
                  <span className="text-sm text-muted">Calls go to voicemail after hours</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-line bg-cream/60 px-4 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#e9d9d2] text-[#9c5246]">✕</span>
                  <span className="text-sm text-muted">Jobs scribbled on a paper schedule</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-line bg-cream/60 px-4 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#e9d9d2] text-[#9c5246]">✕</span>
                  <span className="text-sm text-muted">Follow-ups forgotten, leads gone cold</span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-line bg-cream/60 px-4 py-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-2">Lost this week</p>
                  <p className="display text-xl font-semibold text-[#9c5246]">~$4,800</p>
                </div>
                <span className="text-2xl">📞</span>
              </div>
            </article>

            {/* AFTER */}
            <article
              className={`rounded-3xl border p-7 transition-all duration-500 ${
                showAfter
                  ? "border-line-blue bg-blue-tint opacity-100 shadow-xl shadow-blue/10"
                  : "border-line-blue bg-surface opacity-50 md:scale-[0.97]"
              } ${showAfter ? "block" : "hidden md:block"}`}
            >
              <div className="flex items-center justify-between">
                <span className="label text-[10px] text-blue-deep">After</span>
                <span className="flex items-center gap-1.5 rounded-full bg-[#dcefe1] px-2.5 py-1 text-[11px] font-semibold text-[#2e7d4f]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3a9b63]" />
                  0 missed jobs
                </span>
              </div>
              <p className="display mt-4 text-2xl font-semibold">Comfort Air HVAC</p>
              <p className="mt-1 text-sm text-blue-deep">Branded site · AI answers 24/7</p>

              <div className="mt-5 space-y-2.5">
                <div className="flex items-center gap-3 rounded-2xl border border-line-blue bg-surface px-4 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#dcefe1] text-[#2e7d4f]">✓</span>
                  <span className="text-sm text-ink">AI books every call, day or night</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-line-blue bg-surface px-4 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#dcefe1] text-[#2e7d4f]">✓</span>
                  <span className="text-sm text-ink">Online booking — next slot tomorrow 9am</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-line-blue bg-surface px-4 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#dcefe1] text-[#2e7d4f]">✓</span>
                  <span className="text-sm text-ink">Automatic reminders &amp; follow-ups</span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-line-blue bg-surface px-4 py-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-2">Booked this week</p>
                  <p className="display text-xl font-semibold text-blue-deep">+$12,400</p>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-blue text-white">✓</span>
              </div>
            </article>
          </div>

          {/* speed timeline */}
          <div ref={timelineSectionRef} className="reveal mt-16">
            <p className="label mb-8 text-center text-xs text-blue-deep">
              And we ship it in{" "}
              <span className="text-blue">7 days</span>
            </p>
            <div className="relative">
              {/* base line (horizontal on md+) */}
              <div className="absolute left-0 top-5 hidden h-0.5 w-full bg-line-blue md:block" />
              <div
                className="absolute left-0 top-5 hidden h-0.5 bg-blue transition-[width] duration-[1600ms] ease-out md:block"
                style={{ width: timelineActive ? "100%" : "0%" }}
              />
              <div className="grid gap-8 md:grid-cols-4">
                {TIMELINE.map((t, i) => (
                  <div key={t.day} className="relative flex gap-4 md:flex-col md:gap-0">
                    <span
                      className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 bg-cream text-sm font-bold transition-all duration-500"
                      style={{
                        transitionDelay: timelineActive ? `${i * 0.32}s` : "0s",
                        borderColor: timelineActive ? "var(--blue)" : "var(--line-blue)",
                        color: timelineActive ? "var(--blue-deep)" : "var(--muted-2)",
                      }}
                    >
                      {i + 1}
                    </span>
                    <div className="md:mt-5">
                      <p className="label text-[11px] text-blue-deep">{t.day}</p>
                      <p className="display mt-1 text-lg font-semibold">{t.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{t.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ results */}
      <section id="results" className="mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
        <div className="reveal overflow-hidden rounded-[2rem] border border-line-blue bg-gradient-to-br from-blue to-blue-deep p-8 text-white sm:p-14">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="label mb-4 text-xs text-sky">The difference</p>
              <blockquote className="display text-2xl font-medium leading-snug sm:text-3xl">
                “They rebuilt our site, automated our scheduling, and put AI on the phones. Booked jobs are up and the office finally runs itself.”
              </blockquote>
              <p className="mt-6 text-sm text-white/70">
                — Owner, regional HVAC company
                <span className="block text-white/50">[ replace with a real customer quote ]</span>
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-3 lg:col-span-7">
              {RESULTS.map((r) => (
                <div key={r.label} className="bg-blue-deep/40 p-7 text-center backdrop-blur-sm">
                  <div className="display text-[clamp(2.4rem,4vw,3.2rem)] font-semibold">{r.value}</div>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{r.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- industries */}
      <section id="industries" className="border-y border-line/70 bg-surface/70">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="reveal lg:col-span-5">
              <p className="label mb-4 text-xs text-blue-deep">Who it&apos;s for</p>
              <h2 className="display text-[clamp(1.9rem,4vw,3rem)] font-semibold">
                Built for businesses that run on the{" "}
                <span className="serif-italic text-blue">phone.</span>
              </h2>
              <p className="mt-5 max-w-sm leading-relaxed text-muted">
                If your work happens in trucks and in the field — and every
                booking starts with a phone call — Mainline was made for you.
              </p>
            </div>
            <div className="reveal flex flex-wrap content-start gap-3 lg:col-span-7">
              {INDUSTRIES.map((ind) => (
                <span
                  key={ind}
                  className="rounded-full border border-line-blue bg-cream px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-blue hover:bg-blue-tint"
                >
                  {ind}
                </span>
              ))}
              <span className="rounded-full border border-dashed border-line-blue px-5 py-2.5 text-sm font-medium text-muted-2">
                + your trade
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ contact */}
      <section id="contact" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="label mb-5 text-xs text-blue-deep">Let&apos;s talk</p>
          <h2 className="display text-[clamp(2.2rem,6vw,4.2rem)] font-semibold">
            Let&apos;s build something{" "}
            <span className="serif-italic text-blue">that lasts.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Book a free 20-minute call. Tell us where your business is stuck —
            we&apos;ll show you exactly what we&apos;d build to fix it.
          </p>

          <form
            className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              aria-label="Work email"
              placeholder="you@yourbusiness.com"
              className="flex-1 rounded-full border border-line-blue bg-surface px-6 py-3.5 text-ink placeholder:text-muted-2 focus:border-blue focus:outline-none focus:ring-4 focus:ring-blue/15"
            />
            <button
              type="submit"
              className="group flex items-center justify-center gap-2 rounded-full bg-blue px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue/25 transition-colors hover:bg-blue-deep"
            >
              Book a call
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </form>
          <p className="mt-4 text-sm text-muted-2">No commitment · No tech skills needed · No pressure</p>
        </div>
      </section>

      {/* ------------------------------------------------------- footer */}
      <footer className="border-t border-line/70 bg-surface/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-blue text-sm font-bold text-white">M</span>
            <span className="display text-lg font-semibold">Mainline</span>
          </div>
          <p className="text-sm text-muted-2">
            © {new Date().getFullYear()} Mainline — Your front office, always on.
          </p>
        </div>
      </footer>
    </div>
  );
}
