import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
              AI-Powered Cold Outreach
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
              Cold emails that{" "}
              <span className="bg-gradient-to-r from-brand-600 to-blue-500 bg-clip-text text-transparent">
                actually get replies
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Paste a prospect&apos;s LinkedIn or website. Get a personalized 5-email outreach sequence
              with A/B subject lines — in seconds, not hours.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/auth/signup" className="btn-primary px-8 py-3 text-base">
                Start Free — 5 Sequences
              </Link>
              <Link href="/pricing" className="btn-secondary px-8 py-3 text-base">
                View Pricing
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-400">No credit card required. 5 free sequences included.</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-gray-100 bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">How it works</h2>
            <p className="mt-3 text-gray-600">Three steps to personalized outreach at scale</p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "1",
                title: "Paste a URL",
                desc: "Drop in a prospect's LinkedIn profile or company website. We'll extract everything we need.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.813a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.25 8.688" />
                ),
              },
              {
                step: "2",
                title: "AI generates your sequence",
                desc: "Our AI crafts 5 personalized emails — initial outreach, follow-ups, and a breakup email — with A/B subject lines.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                ),
              },
              {
                step: "3",
                title: "Copy & send",
                desc: "Review, tweak if needed, and copy your emails straight into your outreach tool of choice.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                ),
              },
            ].map((item) => (
              <div key={item.step} className="card text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100">
                  <svg className="h-6 w-6 text-brand-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    {item.icon}
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-gray-100 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">Built for closers</h2>
            <p className="mt-3 text-gray-600">Everything you need to book more meetings</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "5-Email Sequences", desc: "Initial outreach, 3 follow-ups, and a breakup email — the proven cadence." },
              { title: "A/B Subject Lines", desc: "Two subject line variants per email so you can test what resonates." },
              { title: "LinkedIn & Web Scraping", desc: "Paste any LinkedIn profile or company website for instant context." },
              { title: "Tone Control", desc: "Professional, casual, or bold — match your brand voice." },
              { title: "Prospect Intelligence", desc: "AI extracts name, title, company, and industry to personalize every line." },
              { title: "Sequence History", desc: "All your generated sequences saved and searchable in your dashboard." },
            ].map((feat) => (
              <div key={feat.title} className="rounded-lg border border-gray-100 p-5">
                <h3 className="font-semibold text-gray-900">{feat.title}</h3>
                <p className="mt-1.5 text-sm text-gray-600">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-100 bg-brand-600 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">Stop writing cold emails manually</h2>
          <p className="mt-4 text-lg text-brand-100">
            Join salespeople, recruiters, and founders who use EmailPilot to book more meetings in less time.
          </p>
          <Link href="/auth/signup" className="mt-8 inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-base font-semibold text-brand-600 transition-colors hover:bg-brand-50">
            Get Started Free
          </Link>
        </div>
      </section>
    </>
  );
}
