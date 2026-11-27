import { ArrowDown, ArrowUpRight, Phone } from 'lucide-react';

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[760px] h-[100svh] max-h-[1100px] overflow-hidden bg-brand-dark text-white">
      <img
        src="/hero-bg.jpg"
        alt="Conveyor system operating at an industrial site"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#101111]/95 via-[#101111]/75 to-[#101111]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#101111]/80 via-transparent to-[#101111]/15" />
      <div className="absolute left-0 top-0 h-full w-2 bg-brand-orange" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pb-24 pt-28 sm:px-8 lg:px-16 xl:px-24">
        <div className="max-w-4xl">
          <div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-white/75 sm:text-sm">
            <span className="h-px w-10 bg-brand-orange" />
            Conveyor belt solutions · Limpopo, South Africa
          </div>
          <h1 className="max-w-4xl font-condensed text-6xl font-bold uppercase leading-[0.88] tracking-tight sm:text-7xl md:text-8xl lg:text-[7.5rem]">
            Keep material
            <span className="mt-2 block text-brand-orange">moving.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
            Conveyor belt supply, repairs and plant maintenance for mining, manufacturing and logistics operations.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => scrollTo('services')}
              className="group inline-flex min-h-14 items-center justify-center gap-3 bg-brand-orange px-7 font-bold uppercase tracking-wide text-brand-dark transition-colors hover:bg-white"
            >
              Explore our services
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
            <a
              href="tel:+27649865970"
              className="inline-flex min-h-14 items-center justify-center gap-3 border border-white/40 bg-white/5 px-7 font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-brand-dark"
            >
              <Phone className="h-4 w-4 text-brand-orange" />
              064 986 5970
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-6 right-6 flex items-end justify-between border-t border-white/25 pt-5 sm:left-8 sm:right-8 lg:left-16 lg:right-16 xl:left-24 xl:right-24">
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-white/75 sm:gap-x-12">
            <span><strong className="mr-2 text-white">01</strong> Supply</span>
            <span><strong className="mr-2 text-white">02</strong> Repair</span>
            <span><strong className="mr-2 text-white">03</strong> Maintain</span>
          </div>
          <button
            onClick={() => scrollTo('about')}
            className="hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-brand-orange sm:flex"
          >
            Scroll to discover <ArrowDown className="h-4 w-4" />
          </button>
        </div>

        <div className="absolute right-6 top-28 border-l-2 border-brand-orange bg-brand-dark/65 px-4 py-3 backdrop-blur-sm sm:right-8 lg:right-16 xl:right-24">
          <div className="text-lg font-bold leading-none">Level 1</div>
          <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/65">BBBEE</div>
        </div>
      </div>
    </section>
  );
}
