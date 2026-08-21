import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    title: 'Targeted Drug Delivery',
    description:
      'Photonic energy is combined with a topical herbal preparation and applied directly to the affected skin, supporting the targeted delivery of active ingredients.',
  },
  {
    title: 'Enhanced Penetration',
    description:
      'Controlled photonic stimulation helps facilitate the penetration and distribution of active ingredients through the skin, allowing them to reach deeper target tissues.',
  },
  {
    title: 'Microcirculation Support',
    description:
      'The treatment may improve local microcirculation and cellular metabolism, creating a favorable environment for tissue repair and melanocyte activity.',
  },
  {
    title: 'Melanocyte Support',
    description:
      'By combining photonic stimulation with topical treatment, the therapy aims to support melanocyte function and melanin synthesis, contributing to gradual repigmentation.',
  },
];

export default function PhotonicGuidedTherapyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              04 — Physical Therapy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Photonic Guided Therapy
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              An integrated approach that combines photonic energy with topical medication to support
              targeted delivery, skin penetration, microcirculation, and melanocyte activity.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-navy-100 bg-white overflow-hidden">
              <img
                src="/images/treatments/physical-photonic-guided.jpg"
                alt="Photonic guided therapy clinical application"
                className="w-full h-auto object-contain"
                loading="eager"
              />
            </div>
            <div className="rounded-2xl border border-navy-100 bg-white overflow-hidden">
              <img
                src="/images/treatments/photonic-drug-delivery.png"
                alt="Photonic guided therapy with herbal preparation process"
                className="w-full h-auto object-contain"
                loading="eager"
              />
            </div>
          </div>

          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">
              Mechanism &amp; Treatment Features
            </h2>
            <div className="mt-10 space-y-10 max-w-3xl">
              {features.map((item, i) => (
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

          <section className="mt-20 rounded-3xl border border-navy-100 bg-navy-900 px-8 py-12 md:px-14">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
              Key Advantage
            </p>
            <p className="mt-5 max-w-3xl text-lg text-white leading-relaxed">
              Combines photonic energy with topical medication to support targeted delivery, skin
              penetration, microcirculation, and melanocyte activity.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              Photonic guided therapy is typically used as part of an integrated treatment protocol.
              Suitability, preparation selection, and treatment parameters should be determined by a
              qualified physician according to the patient&apos;s individual condition.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
