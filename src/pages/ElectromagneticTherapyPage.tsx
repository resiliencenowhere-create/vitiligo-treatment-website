import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    title: 'Improves Microcirculation & Metabolism',
    description:
      'Electromagnetic stimulation may support local blood circulation and cellular metabolism, creating a more favorable environment for tissue repair and regeneration.',
  },
  {
    title: 'Supports Cellular Activity',
    description:
      'By improving the local physiological environment, electromagnetic therapy may enhance cellular activity and provide supportive conditions for tissue recovery.',
  },
  {
    title: 'Melanocyte Activation',
    description:
      'Melanocytes are responsive to changes in their surrounding cellular environment. Electromagnetic stimulation may support melanocyte proliferation and functional activity.',
  },
  {
    title: 'Supports Melanin Synthesis',
    description:
      'Enhanced melanocyte activity may contribute to increased melanin production and gradual repigmentation of depigmented skin.',
  },
];

export default function ElectromagneticTherapyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              01 — Physical Therapy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Electromagnetic Therapy
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              Electromagnetic therapy is used as a supportive physical modality to help improve the
              local physiological environment and create more favorable conditions for tissue repair
              and pigment recovery.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden p-6 md:p-10">
            <img
              src="/images/treatments/electromagnetic-therapy.png"
              alt="Electromagnetic therapy treatment system"
              className="w-full h-auto object-contain mx-auto max-h-[420px]"
              loading="eager"
            />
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
              Supports microcirculation, cellular activity, and melanocyte function to create a
              favorable environment for skin repigmentation.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              Electromagnetic therapy is typically used as part of an integrated treatment protocol.
              Suitability and treatment parameters should be determined by a qualified physician
              according to the patient&apos;s individual condition.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
