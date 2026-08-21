import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    title: 'Photonic Energy Stimulation',
    description:
      'Photonic energy is delivered to the targeted skin area through controlled light irradiation, supporting cellular activity and tissue regeneration.',
  },
  {
    title: 'Cellular Activation',
    description:
      'Light energy interacts with cells and may enhance cellular metabolism, creating a supportive environment for tissue repair and regeneration.',
  },
  {
    title: 'Microcirculation Support',
    description:
      'Photonic stimulation may help improve local microcirculation, supporting the delivery of oxygen and nutrients to the treated area.',
  },
  {
    title: 'Melanocyte Function',
    description:
      'By supporting the local cellular environment, photonic energy may help promote melanocyte activity and melanin production, contributing to gradual repigmentation.',
  },
];

export default function PhotonicEnergyTherapyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              03 — Physical Therapy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Photonic Energy Therapy
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              Targeted photonic stimulation is used to support cellular activity, microcirculation,
              tissue repair, and melanocyte function as part of an individualized care pathway.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-navy-100 bg-white overflow-hidden">
              <img
                src="/images/treatments/photonic-energy-1.png"
                alt="Photonic energy therapy clinical application"
                className="w-full h-auto object-contain"
                loading="eager"
              />
            </div>
            <div className="rounded-2xl border border-navy-100 bg-white overflow-hidden">
              <img
                src="/images/treatments/photonic-energy-2.png"
                alt="Photonic energy therapy with clinical monitoring"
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
              Targeted photonic stimulation supports cellular activity, microcirculation, tissue
              repair, and melanocyte function.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              Photonic energy therapy is typically used as a supportive modality within an integrated
              treatment protocol. Suitability and treatment parameters should be determined by a
              qualified physician according to the patient&apos;s individual condition.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
