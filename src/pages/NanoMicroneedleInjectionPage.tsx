import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const howItWorks = [
  {
    title: 'Preparation',
    description:
      "The selected therapeutic preparation is prepared according to the patient's individual treatment plan.",
  },
  {
    title: 'Microneedle Application',
    description:
      'A specialized microneedle array is gently applied to the targeted skin area, creating controlled microscopic channels.',
  },
  {
    title: 'Local Delivery',
    description:
      'The microchannels provide pathways for topical preparations to reach the treated skin area more effectively.',
  },
  {
    title: 'Targeted Treatment',
    description:
      'The procedure allows treatment to be focused on specific areas while minimizing unnecessary exposure to surrounding skin.',
  },
];

const features = [
  {
    title: 'Minimally Invasive',
    description:
      'Uses microscopic needles to create controlled microchannels with minimal skin disruption.',
  },
  {
    title: 'Localized Delivery',
    description:
      'Supports the targeted application of therapeutic preparations to selected areas.',
  },
  {
    title: 'Controlled Treatment',
    description:
      "Treatment depth and parameters can be adjusted according to the patient's skin condition and treatment plan.",
  },
];

export default function NanoMicroneedleInjectionPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              01 — Modern Medical Therapy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Nano Microneedle Injection
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              Nano microneedle injection is a minimally invasive technique that uses a specialized
              array of microscopic needles to create controlled microchannels in the skin. These
              microchannels facilitate the localized delivery of therapeutic preparations to the
              targeted treatment area.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src="/images/treatments/nano-microneedle-injection.png"
              alt="Nano microneedle injection treatment overview"
              className="w-full h-auto object-contain"
              loading="eager"
            />
          </div>

          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">How It Works</h2>
            <div className="mt-8 space-y-8 max-w-3xl">
              {howItWorks.map((item, i) => (
                <div key={item.title} className="flex gap-5">
                  <span className="font-serif text-sm text-softblue-400 tabular-nums pt-1 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-navy-900">{item.title}</h3>
                    <p className="mt-2 text-navy-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Treatment Features</h2>
            <div className="mt-8 max-w-3xl divide-y divide-navy-100 border-t border-b border-navy-100">
              {features.map((item) => (
                <div key={item.title} className="py-6">
                  <h3 className="text-base font-medium text-navy-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-navy-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <p className="mt-20 max-w-3xl text-navy-600 leading-relaxed border-l-2 border-gold-300 pl-5">
            Nano microneedle injection is used as part of an integrated treatment protocol and may
            be combined with other therapeutic approaches according to the patient&apos;s individual
            condition.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
