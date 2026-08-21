import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const mechanisms = [
  {
    title: 'Photobiomodulation & Cellular Activation',
    description:
      'NB-UVB light interacts with molecules in the skin, triggering photobiological and photochemical responses that influence cellular and molecular activity.',
  },
  {
    title: 'Immune Modulation',
    description:
      'Targeted UVB exposure may help reduce pathogenic T-cell activity and inflammatory signaling, protecting melanocytes from immune-mediated damage.',
  },
  {
    title: 'Immune System Regulation',
    description:
      'UVB-induced cytokine modulation contributes to the regulation of local and systemic immune responses.',
  },
  {
    title: 'Melanocyte Activation',
    description:
      'NB-UVB stimulates melanocyte activity and tyrosinase function, supporting melanin synthesis and repigmentation.',
  },
  {
    title: 'Melanin Transfer & Skin Repigmentation',
    description:
      'It may enhance the ability of keratinocytes to receive and distribute melanin, helping gradually restore more even skin coloration.',
  },
];

export default function NbUvbPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              02 — Phototherapy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              NB-UVB Narrowband UVB
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              Narrowband UVB phototherapy delivers controlled ultraviolet light to support immune
              regulation, melanocyte activation, and gradual restoration of skin pigmentation.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src="/images/treatments/nb-uvb.png"
              alt="NB-UVB narrowband phototherapy treatment"
              className="w-full h-auto object-contain"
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

          <section className="mt-16 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              NB-UVB treatment schedules and dosing are individualized according to skin type, lesion
              characteristics, and clinical response. Therapy may be combined with other modalities
              as part of a comprehensive plan determined by a qualified physician.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
