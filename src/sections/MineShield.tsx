import { CheckCircle, ShieldCheck, Clock, Zap, DollarSign, ArrowUpRight, Download } from 'lucide-react';

export function MineShield() {
  return (
    <section id="mineshield" className="bg-white">
      {/* Featured Header */}
      <div className="relative min-h-[440px] overflow-hidden bg-brand-dark sm:min-h-[500px]">
        <img
          src="/gallery-14.jpg"
          alt="Conveyor belt repair work at an industrial site"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/75 to-brand-dark/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/65 to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-[440px] max-w-7xl items-end px-6 pb-14 pt-32 sm:min-h-[500px] sm:px-8 sm:pb-16 lg:px-16 xl:px-24">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-white/75 sm:text-sm">
              <span className="h-1.5 w-1.5 bg-brand-orange" />
              Featured repair system
            </div>
            <h2 className="font-condensed text-6xl font-bold uppercase leading-[0.9] tracking-tight text-white sm:text-7xl lg:text-8xl">Mine-Shield</h2>
            <p className="mt-4 font-condensed text-xl font-bold uppercase tracking-[0.16em] text-brand-orange sm:text-2xl">
              Polyurethane belt repair
            </p>
            <p className="mt-3 max-w-xl text-base font-medium text-white/80 sm:text-lg">
              Fast, durable repairs that help reduce belt damage and keep operations moving.
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 sm:px-8 lg:px-16 xl:px-24 py-24 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-lg text-brand-dark leading-relaxed mb-8">
              A high performance, two-component polyurethane system designed for the repair and protection of conveyor belts. Engineered for the toughest mining and industrial environments.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: ShieldCheck, title: 'EXTENDS BELT LIFE', desc: 'Restores and protects against wear, impact and abrasion.' },
                { icon: Clock, title: 'MINIMISES DOWNTIME', desc: 'Quick and easy application gets your conveyor back in action faster.' },
                { icon: Zap, title: 'STRONG & DURABLE', desc: 'Exceptional adhesion and flexibility for long-lasting repairs.' },
                { icon: DollarSign, title: 'COST EFFECTIVE', desc: 'Reduce replacement costs and maintenance expenses.' },
              ].map((item) => (
                <div key={item.title} className="bg-brand-dark text-white p-6 border border-brand-dark">
                  <item.icon className="h-8 w-8 text-brand-orange mb-4" />
                  <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                  <p className="text-gray-300 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex min-h-14 items-center justify-center gap-3 bg-brand-orange px-6 font-bold uppercase tracking-wide text-brand-dark transition-colors hover:bg-brand-dark hover:text-white"
              >
                Ask about Mine-Shield <ArrowUpRight className="h-5 w-5" />
              </button>
              <a
                href="/ConveyorTrack_MineShield_Brochure_with_Email-1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-3 border border-brand-dark/20 px-6 font-bold uppercase tracking-wide text-brand-dark transition-colors hover:border-brand-dark hover:bg-brand-dark hover:text-white"
              >
                Product brochure <Download className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div className="bg-brand-dark text-white p-10 grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-condensed font-bold text-2xl mb-6 text-brand-orange">IDEAL FOR REPAIRING:</h4>
              <ul className="space-y-3">
                {['Cuts and tears', 'Impact damage', 'Pulley lagging', 'Edge damage', 'Worn conveyor belts'].map(item => (
                  <li key={item} className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-brand-orange" /> {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-condensed font-bold text-2xl mb-6 text-brand-orange">SUITABLE FOR:</h4>
              <ul className="space-y-3">
                {['MINING', 'QUARRYING', 'AGGREGATES', 'CEMENT', 'POWER GENERATION'].map(item => (
                  <li key={item} className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-brand-orange" /> {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
