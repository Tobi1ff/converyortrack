import {
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Disc,
  Frame,
  MoveRight,
  Navigation,
  RefreshCw,
  Scissors,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';

const supplyRange = [
  { icon: MoveRight, name: 'Conveyor Belts', detail: 'Heavy-duty belts for varied applications' },
  { icon: Zap, name: 'Motors', detail: 'Drive motors for conveyor systems' },
  { icon: CircleDot, name: 'Idlers', detail: 'Precision-engineered idler rollers' },
  { icon: Disc, name: 'Pulleys', detail: 'Drive and tail pulleys' },
  { icon: ShieldAlert, name: 'Impact Systems', detail: 'Impact beds and cradles' },
  { icon: Frame, name: 'Conveyor Frames', detail: 'Through and return frames' },
  { icon: Scissors, name: 'Belt Scrapers', detail: 'Primary and secondary cleaners' },
  { icon: RefreshCw, name: 'Rollers', detail: 'Carrying and return rollers' },
  { icon: Navigation, name: 'Steering Frames', detail: 'Belt tracking solutions' },
];

const featuredProducts = [
  { src: '/Converyorbelt.jpg', name: 'Conveyor Belts', type: 'Belt systems' },
  { src: '/idlers.jpg', name: 'Idler Sets', type: 'Conveyor components' },
  { src: '/industrial-conveyor-rollers.jpg', name: 'Conveyor Rollers', type: 'Conveyor components' },
  { src: '/pully.jpg', name: 'Conveyor Pulleys', type: 'Drive components' },
  { src: '/K-series helical bevel gearboxes.jpg', name: 'Helical Gearboxes', type: 'Drive components' },
  { src: '/Lagged-conveyor-pulley-assembly.jpg', name: 'Lagged Pulleys', type: 'Drive components' },
  { src: '/3-Roll -Throughing-Idlers-Sets.jpg', name: 'Troughing Idlers', type: 'Conveyor components' },
];

function startProductEnquiry(productName: string) {
  window.dispatchEvent(new CustomEvent('product-enquiry', { detail: productName }));
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

export function Products() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  return (
    <section id="products" className="relative overflow-hidden bg-[#f2f0eb] py-24 lg:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-white/45" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-16 xl:px-24">
        <div className="mb-14 flex flex-col gap-6 border-b border-brand-dark/15 pb-10 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-dark/60 sm:text-sm">
              <span className="h-1.5 w-1.5 bg-brand-orange" />
              What we supply
            </p>
            <h2 className="font-condensed text-5xl font-bold uppercase leading-[0.92] tracking-tight text-brand-dark sm:text-6xl lg:text-7xl">
              The right parts<br />
              <span className="text-brand-orange">keep you moving.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-brand-dark/65 sm:text-lg">
            Conveyor components and spare parts for maintenance, repair and plant operations. Tell us what you need and our team can help with a quote.
          </p>
        </div>

        <div className="mb-20">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-dark/50 sm:text-xs">Supply range</p>
              <h3 className="font-condensed text-3xl font-bold uppercase text-brand-dark sm:text-4xl">What we can source</h3>
            </div>
            <span className="hidden text-sm text-brand-dark/45 sm:block">Components for your conveyor system</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {supplyRange.map((item, index) => (
              <article
                key={item.name}
                className="group flex min-h-28 items-center gap-4 border border-brand-dark/10 bg-white p-5 transition-all duration-300 hover:border-brand-orange hover:shadow-industrial"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center bg-brand-dark text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-brand-dark">
                  <item.icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-baseline justify-between gap-2">
                    <h4 className="font-condensed text-lg font-bold text-brand-dark">{item.name}</h4>
                    <span className="text-[10px] font-bold tracking-widest text-brand-dark/35">0{index + 1}</span>
                  </div>
                  <p className="text-sm leading-snug text-brand-dark/55">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-dark/50 sm:text-xs">A closer look</p>
              <h3 className="font-condensed text-3xl font-bold uppercase text-brand-dark sm:text-4xl">Crucial products</h3>
            </div>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="text-xs text-brand-dark/55 sm:text-right">Swipe or use arrows to browse</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Scroll featured products left"
                  onClick={() => emblaApi?.scrollPrev()}
                  className="flex h-11 w-11 items-center justify-center bg-brand-dark text-white transition-colors hover:bg-brand-orange hover:text-brand-dark"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll featured products right"
                  onClick={() => emblaApi?.scrollNext()}
                  className="flex h-11 w-11 items-center justify-center bg-brand-dark text-white transition-colors hover:bg-brand-orange hover:text-brand-dark"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="-ml-4 flex touch-pan-y">
              {featuredProducts.map((item) => (
                <div key={item.name} className="min-w-0 flex-[0_0_88%] pl-4 sm:flex-[0_0_52%] lg:flex-[0_0_34%]">
                  <article className="group flex h-full flex-col border border-brand-dark/10 bg-white transition-shadow duration-300 hover:shadow-industrial">
                    <div className="relative aspect-[4/3] overflow-hidden bg-white">
                      <img
                        src={item.src}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 bg-brand-dark px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-white">
                        {item.type}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h4 className="mb-4 font-condensed text-xl font-bold text-brand-dark">{item.name}</h4>
                      <button
                        type="button"
                        aria-label={`Enquire about ${item.name}`}
                        onClick={() => startProductEnquiry(item.name)}
                        className="mt-auto flex min-h-11 w-full items-center justify-between gap-2 bg-brand-dark px-4 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-orange hover:text-brand-dark"
                      >
                        Enquire about this product
                        <MoveRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
