import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const mechanisms = [
  {
    title: 'Targeted Immune Regulation',
    description:
      'The 308nm wavelength targets pathogenic T lymphocytes within vitiligo lesions, helping reduce abnormal immune activity while providing effective UVB penetration into the superficial dermis.',
  },
  {
    title: 'Melanocyte Activation',
    description:
      '308nm excimer laser irradiation stimulates melanocyte activity and supports melanocyte proliferation, helping restore pigment-producing function in depigmented skin.',
  },
  {
    title: 'Pigment Regeneration',
    description:
      'By delivering focused laser energy directly to the affected areas, the treatment promotes biological and chemical responses involved in melanin synthesis, supporting gradual repigmentation and more even skin tone.',
  },
];

export default function Excimer308nmLaserPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              01 — Phototherapy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              308nm Excimer Laser
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              A targeted phototherapy approach that delivers focused 308nm laser energy to
              depigmented lesions to support immune regulation, melanocyte activation, and gradual
              pigment recovery.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden p-6 md:p-10">
            <img
              src="/images/treatments/excimer-308nm-laser.png"
              alt="308nm XTRAC Ultra Excimer Laser system"
              className="w-full h-auto object-contain mx-auto max-h-[480px]"
              loading="eager"
            />
          </div>

          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">
              Mechanism of Action
            </h2>
            <div className="mt-10 space-y-10 max-w-3xl">
              {mechanisms.map((item, i) => (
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

          <section className="mt-20 rounded-3xl border border-navy-100 bg-navy-900 px-8 py-12 md:px-14 text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">
              Targeted · Precise · Regenerative
            </p>
            <p className="mt-5 max-w-2xl mx-auto text-navy-200 leading-relaxed">
              308nm excimer laser therapy focuses energy on selected lesions, supporting a precise
              and regenerative approach within an individualized phototherapy plan.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              Treatment parameters are individualized according to lesion characteristics and skin
              response. 308nm excimer laser therapy may be combined with other modalities as part of
              a comprehensive care plan determined by a qualified physician.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
