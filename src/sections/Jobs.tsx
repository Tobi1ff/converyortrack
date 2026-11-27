import { useEffect } from 'react';
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';

export function Jobs() {
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.href;

    document.title = 'Jobs | Conveyor Track';
    if (description) {
      description.content = 'View current career opportunities at Conveyor Track. No open vacancies are listed at this time.';
    }
    if (canonical) canonical.href = 'https://www.conveyortrack.co.za/jobs';

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) description.content = previousDescription;
      if (canonical && previousCanonical) canonical.href = previousCanonical;
    };
  }, []);

  return (
    <main className="bg-[#f2f0eb]">
      <section className="relative overflow-hidden bg-[#111414] py-24 text-white sm:py-32">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-brand-orange/20" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-16 xl:px-24">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-orange sm:text-sm">
            <span className="h-px w-8 bg-brand-orange" />
            Careers at Conveyor Track
          </p>
          <h1 className="max-w-4xl font-condensed text-6xl font-bold uppercase leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
            Work that keeps<br />
            <span className="text-brand-orange">industry moving.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65 sm:text-xl">
            Explore career opportunities with Conveyor Track. Open vacancies will be listed here.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-16 xl:px-24">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-dark/55">Current openings</p>
            <h2 className="font-condensed text-4xl font-bold uppercase leading-tight text-brand-dark sm:text-5xl">
              Find your next move
            </h2>
          </div>

          <div className="border-t-4 border-brand-orange bg-white p-7 shadow-sm sm:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center bg-brand-dark text-brand-orange">
              <BriefcaseBusiness className="h-7 w-7" strokeWidth={1.7} />
            </div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">No open vacancies</p>
            <h3 className="font-condensed text-3xl font-bold uppercase text-brand-dark sm:text-4xl">
              Nothing open right now
            </h3>
            <p className="mt-4 max-w-xl leading-relaxed text-brand-dark/65">
              There are no open positions listed at this time. Please check back for future opportunities.
            </p>
            <a
              href="/#contact"
              className="mt-7 inline-flex min-h-12 items-center gap-3 bg-brand-dark px-6 font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-orange hover:text-brand-dark"
            >
              Contact our team <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
