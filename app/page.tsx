import Script from "next/script";

const PHONE_DISPLAY = "(209) 891-9898";
const PHONE_HREF = "tel:+12098919898";

const SERVICES = [
  {
    num: "01",
    title: "Gas Stove + Appliance Install",
    body:
      "New stove delivered but the installer won't hook it up? Angel shows up the same day with tools in the truck. Call by 5 pm — done before bedtime.",
  },
  {
    num: "02",
    title: "Security Cameras",
    body:
      "Full residential or commercial camera system: mount, run wire, configure the feed, walk you through the app. No guesswork, no ladders in your way.",
  },
  {
    num: "03",
    title: "Data + Computer Wiring",
    body:
      "Ethernet runs, wall plates, network drops. Clean cable behind drywall the way a tech does it — not duct-taped along a baseboard.",
  },
  {
    num: "04",
    title: "General Home Repairs",
    body:
      "The small stuff, the weird stuff, the 'can you also look at this?' stuff. Local guides say Angel solves unexpected problems without complaint.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "A new gas stove showed up — delivery wouldn't install it. Angel called back within an hour, arrived shortly after, and got it hooked up. A real life saver. Very affordable.",
    attribution: "Google review — gas stove install",
  },
  {
    quote:
      "Hired Angel for two separate jobs. Each one had surprises. He rolled with them, solved them easily, no complaints. Arrived ready to do whatever needs doing and far exceeded expectations.",
    attribution: "Local Guide — multi-job customer",
  },
  {
    quote:
      "Compared a few options. Angel was the fastest to respond and had the fairest price — no overcharging. Very happy with the work.",
    attribution: "Google review — repeat customer",
  },
];

const STATS = [
  { figure: "5.0", label: "Google rating" },
  { figure: "6", label: "Five-star reviews" },
  { figure: "1 HR", label: "Typical callback" },
  { figure: "2 HR", label: "Typical arrival" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Angel's Touch Handyman Service",
  telephone: PHONE_DISPLAY,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1443 Jackson Ct",
    addressLocality: "Merced",
    addressRegion: "CA",
    postalCode: "95340",
    addressCountry: "US",
  },
  priceRange: "$$",
  areaServed: "Merced, CA",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "18:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "6",
  },
};

function Star({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5l2.95 6.55 7.05.75-5.3 4.9 1.55 7-6.25-3.75L5.75 21.7l1.55-7L2 9.8l7.05-.75L12 2.5z" />
    </svg>
  );
}

function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Script id="ld-json" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[oklch(0.19_0.025_55)] text-[oklch(0.982_0.008_80)] overflow-hidden border-b border-[oklch(0.56_0.21_30)]">
        <div className="flex whitespace-nowrap ticker py-2 text-[11px] uppercase tracking-[0.25em] font-medium">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-6 pr-6">
              {["Merced, CA", "5.0 Google", "Callback in 1 hour", "Upfront pricing", "Mon–Sat · 7–6", "209 · 891 · 9898", "Gas, cameras, wiring, repairs"].flatMap((t, j) => [
                <span key={`t-${i}-${j}`} className="opacity-80">{t}</span>,
                <span key={`d-${i}-${j}`} className="text-[oklch(0.56_0.21_30)]">✦</span>,
              ])}
            </div>
          ))}
        </div>
      </div>

      <header className="px-6 lg:px-12 pt-6 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[oklch(0.56_0.21_30)] text-[oklch(0.982_0.008_80)] flex items-center justify-center font-display text-lg" aria-hidden="true">A</div>
          <div className="leading-tight">
            <div className="font-display text-sm uppercase">Angel&apos;s Touch</div>
            <div className="text-xs text-[oklch(0.38_0.02_55)]">Merced, CA</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#services" className="hover:text-[oklch(0.56_0.21_30)]">Services</a>
          <a href="#reviews" className="hover:text-[oklch(0.56_0.21_30)]">Reviews</a>
          <a href="#how" className="hover:text-[oklch(0.56_0.21_30)]">How it works</a>
          <a href="#contact" className="hover:text-[oklch(0.56_0.21_30)]">Contact</a>
        </nav>
        <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.19_0.025_55)] text-[oklch(0.982_0.008_80)] px-5 py-2.5 text-sm font-medium">
          <span>Call Angel</span>
          <span className="w-7 h-7 rounded-full bg-[oklch(0.56_0.21_30)] text-[oklch(0.982_0.008_80)] flex items-center justify-center"><Arrow size={14} /></span>
        </a>
      </header>

      <main id="main">
        <section className="px-6 lg:px-12 pt-8 pb-16 lg:pt-16 lg:pb-28">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-6">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[oklch(0.56_0.21_30)] font-medium">
                <span className="w-8 h-[2px] bg-[oklch(0.56_0.21_30)]" aria-hidden="true" />
                Handyman · Merced, CA
              </div>
              <h1 className="font-display mt-6 text-[clamp(3.5rem,12vw,11rem)] uppercase text-[oklch(0.19_0.025_55)]">
                <span className="block">Call by 5.</span>
                <span className="block text-[oklch(0.56_0.21_30)]">Done by dark.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg text-[oklch(0.38_0.02_55)] leading-relaxed">
                Angel runs a one-man crew out of Merced — gas stove installs, security cameras, data wiring, and the long list of little repairs nobody else wants to drive out for. Callback within an hour. Arrival within two. Upfront price, no surprises.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href={PHONE_HREF} className="group inline-flex items-center gap-3 rounded-full bg-[oklch(0.56_0.21_30)] text-[oklch(0.982_0.008_80)] pl-6 pr-2 py-2 text-base font-medium active:scale-[0.98] transition-transform duration-200">
                  <span>Call {PHONE_DISPLAY}</span>
                  <span className="w-10 h-10 rounded-full bg-[oklch(0.982_0.008_80)] text-[oklch(0.56_0.21_30)] flex items-center justify-center"><Arrow size={16} /></span>
                </a>
                <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-[oklch(0.19_0.025_55_/_0.2)] px-6 py-3 text-sm font-medium hover:bg-[oklch(0.955_0.012_75)]">See what Angel fixes</a>
              </div>
              <div className="mt-10 inline-flex items-center gap-3 text-sm text-[oklch(0.38_0.02_55)]">
                <div className="flex text-[oklch(0.56_0.21_30)]">{[1, 2, 3, 4, 5].map((i) => (<Star key={i} />))}</div>
                <span>5.0 average · 6 Google reviews · Mon–Sat 7am–6pm</span>
              </div>
            </div>
            <aside className="lg:col-span-4 flex flex-col gap-4">
              <div className="rounded-3xl bg-[oklch(0.19_0.025_55)] text-[oklch(0.982_0.008_80)] p-8">
                <div className="text-xs uppercase tracking-[0.25em] text-[oklch(0.56_0.21_30)]">Fastest response in town</div>
                <p className="mt-5 text-2xl leading-snug font-medium">&ldquo;Called, Angel picked up, and arrived shortly after. A real life saver.&rdquo;</p>
                <p className="mt-4 text-sm opacity-70">— Google reviewer, gas stove install</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {STATS.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-[oklch(0.955_0.012_75)] p-5">
                    <div className="font-display text-3xl">{s.figure}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.2em] text-[oklch(0.38_0.02_55)]">{s.label}</div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section id="services" className="bg-[oklch(0.19_0.025_55)] text-[oklch(0.982_0.008_80)] px-6 lg:px-12 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-[oklch(0.56_0.21_30)]">What Angel fixes</div>
              <h2 className="font-display mt-4 text-[clamp(2.5rem,7vw,5.5rem)] uppercase">One truck.<br />A long list of tools.</h2>
            </div>
            <p className="max-w-md opacity-70 text-base leading-relaxed">Traditional handyman work plus the modern stuff — network cabling and security cameras — from someone who has done it enough times to quote it on the phone.</p>
          </div>
          <div className="mt-14 grid md:grid-cols-2 gap-px bg-[oklch(0.982_0.008_80_/_0.1)]">
            {SERVICES.map((s) => (
              <article key={s.num} className="bg-[oklch(0.19_0.025_55)] p-8 lg:p-10">
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl text-[oklch(0.56_0.21_30)]">{s.num}</span>
                  <span className="w-10 h-10 rounded-full border border-[oklch(0.982_0.008_80_/_0.2)] flex items-center justify-center"><Arrow size={16} /></span>
                </div>
                <h3 className="mt-8 font-display text-2xl uppercase">{s.title}</h3>
                <p className="mt-4 opacity-70 text-base leading-relaxed">{s.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="px-6 lg:px-12 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="text-xs uppercase tracking-[0.3em] text-[oklch(0.56_0.21_30)]">How Angel works</div>
              <h2 className="font-display mt-4 text-[clamp(2.25rem,6vw,4.5rem)] uppercase">No quote emails.<br />No ghosting.</h2>
              <p className="mt-6 text-[oklch(0.38_0.02_55)] leading-relaxed max-w-md">You call, Angel picks up or calls back within an hour. Most jobs get priced on the phone from the description. If there&rsquo;s a surprise, he tells you before he starts — not after.</p>
            </div>
            <ol className="lg:col-span-7 space-y-4">
              {[
                { step: "Step 01", title: "Call or leave a message", body: "Callback within the hour during business hours (Mon–Sat 7–6). Text the address if it helps." },
                { step: "Step 02", title: "Get a price before tools come out", body: "Upfront pricing — no hourly ticker, no vague estimates. If the scope changes, you hear about it first." },
                { step: "Step 03", title: "Job done same day when possible", body: "Gas stove installs, camera runs, drywall patches — most jobs wrap the same day Angel arrives." },
              ].map((step) => (
                <li key={step.step} className="rounded-2xl bg-[oklch(0.955_0.012_75)] p-6 lg:p-8 flex gap-6">
                  <span className="font-display text-xs uppercase tracking-[0.3em] text-[oklch(0.56_0.21_30)] w-20 shrink-0 pt-1">{step.step}</span>
                  <div>
                    <h3 className="font-display uppercase text-xl">{step.title}</h3>
                    <p className="mt-2 text-[oklch(0.38_0.02_55)] leading-relaxed">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="reviews" className="bg-[oklch(0.955_0.012_75)] px-6 lg:px-12 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-[oklch(0.56_0.21_30)]">What Merced says</div>
              <h2 className="font-display mt-4 text-[clamp(2.25rem,6vw,4.5rem)] uppercase">Every review,<br />five stars.</h2>
            </div>
            <div className="flex items-center gap-2 text-[oklch(0.56_0.21_30)]">
              {[1, 2, 3, 4, 5].map((i) => (<Star key={i} size={22} />))}
              <span className="ml-3 text-sm text-[oklch(0.38_0.02_55)]">6 Google reviews · Birdeye verified</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.attribution} className="bg-[oklch(0.982_0.008_80)] rounded-3xl p-8 flex flex-col justify-between min-h-[260px]">
                <p className="text-lg leading-snug">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-8 flex items-center justify-between text-sm">
                  <cite className="not-italic text-[oklch(0.38_0.02_55)]">{t.attribution}</cite>
                  <span className="flex text-[oklch(0.56_0.21_30)]">{[1, 2, 3, 4, 5].map((i) => (<Star key={i} size={14} />))}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="contact" className="px-6 lg:px-12 py-20 lg:py-28">
          <div className="rounded-[2rem] bg-[oklch(0.56_0.21_30)] text-[oklch(0.982_0.008_80)] p-10 lg:p-16 overflow-hidden relative">
            <div className="relative grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7">
                <div className="text-xs uppercase tracking-[0.3em]">Ready when you are</div>
                <h2 className="font-display mt-4 text-[clamp(2.5rem,7vw,6rem)] uppercase leading-[0.9]">Got something broken?<br />Angel&rsquo;s in Merced.</h2>
                <p className="mt-6 max-w-lg text-lg leading-relaxed opacity-90">Call direct — voicemail is fine if he&rsquo;s on a ladder. Callbacks happen within the hour during business hours.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={PHONE_HREF} className="group inline-flex items-center gap-3 rounded-full bg-[oklch(0.982_0.008_80)] text-[oklch(0.56_0.21_30)] pl-6 pr-2 py-2 text-base font-medium active:scale-[0.98] transition-transform duration-200">
                    <span>{PHONE_DISPLAY}</span>
                    <span className="w-10 h-10 rounded-full bg-[oklch(0.56_0.21_30)] text-[oklch(0.982_0.008_80)] flex items-center justify-center"><Arrow size={16} /></span>
                  </a>
                </div>
              </div>
              <dl className="lg:col-span-5 space-y-5">
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] opacity-70">Hours</dt>
                  <dd className="mt-1 text-lg">Mon–Sat 7:00 am – 6:00 pm · Sun closed</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] opacity-70">Service area</dt>
                  <dd className="mt-1 text-lg">Merced, CA &amp; surrounding</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] opacity-70">Based</dt>
                  <dd className="mt-1 text-lg">1443 Jackson Ct, Merced, CA 95340</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] opacity-70">Reviews</dt>
                  <dd className="mt-1 text-lg">5.0 · 6 Google reviews · additional reviews on Birdeye</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-6 lg:px-12 py-10 border-t border-[oklch(0.19_0.025_55_/_0.12)] text-sm text-[oklch(0.38_0.02_55)] flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div>© {new Date().getFullYear()} Angel&rsquo;s Touch Handyman Service · Merced, CA</div>
        <div className="flex gap-6">
          <a href={PHONE_HREF} className="hover:text-[oklch(0.56_0.21_30)]">{PHONE_DISPLAY}</a>
          <a href="https://www.google.com/maps/search/?api=1&query=Angel%27s%20Touch%20Handyman%20Service&query_place_id=ChIJj3UQtDJDkYARTl01tKpfUVc" target="_blank" rel="noreferrer" className="hover:text-[oklch(0.56_0.21_30)]">Google Maps</a>
        </div>
      </footer>
    </>
  );
}
