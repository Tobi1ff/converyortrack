import { Heart, Target, TrendingUp } from 'lucide-react';

const goals = [
  {
    icon: Target,
    number: '01',
    title: 'Expand our offering',
    description: 'Grow our product and service range to meet the changing needs of our customers.',
  },
  {
    icon: TrendingUp,
    number: '02',
    title: 'Grow our presence',
    description: 'Increase our regional market share through strategic partnerships and focused marketing.',
  },
  {
    icon: Heart,
    number: '03',
    title: 'Keep raising the standard',
    description: 'Maintain high customer satisfaction through dependable, exceptional service.',
  },
];

export function Goals() {
  return (
    <section className="relative overflow-hidden bg-[#111414] py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-brand-orange/20" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-16 xl:px-24">
        <div className="mb-12 flex flex-col gap-7 border-b border-white/15 pb-10 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-orange sm:text-sm">
              <span className="h-px w-8 bg-brand-orange" />
              Our direction
            </p>
            <h2 className="font-condensed text-6xl font-bold uppercase leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
              Our <span className="text-brand-orange">goals</span>
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-white/65 sm:text-lg">
            We are working to grow our offering and strengthen the service we bring to the industries we support.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {goals.map((goal) => (
            <article
              key={goal.number}
              className="group relative flex min-h-[290px] flex-col border-t-4 border-brand-orange bg-[#f2f0eb] p-6 text-brand-dark transition-transform duration-300 hover:-translate-y-1 sm:p-8"
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="font-condensed text-sm font-bold tracking-[0.18em] text-brand-gray">{goal.number}</span>
                <div className="flex h-12 w-12 items-center justify-center bg-brand-dark text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-brand-dark">
                  <goal.icon className="h-6 w-6" strokeWidth={1.8} />
                </div>
              </div>
              <h3 className="mb-3 max-w-[15ch] font-condensed text-2xl font-bold uppercase leading-tight sm:text-3xl">
                {goal.title}
              </h3>
              <p className="mt-auto max-w-sm text-sm leading-relaxed text-brand-dark/65 sm:text-base">
                {goal.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-l-4 border-brand-orange pl-5 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:pl-7">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-orange sm:text-xs">Our commitment</p>
            <p className="font-condensed text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
              “Empowering Progress, One Conveyor at a Time”
            </p>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/55 sm:text-right">
            Join us on our journey to empower progress in the industries we serve.
          </p>
        </div>
      </div>
    </section>
  );
}
