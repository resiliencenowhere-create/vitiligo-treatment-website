import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    title: 'Melanocyte Activation',
    description:
      'Fractional laser stimulation may enhance cellular activity and tyrosinase function, supporting melanin synthesis within depigmented areas.',
  },
  {
    title: 'Cytokine & Growth Factor Release',
    description:
      'Controlled laser-induced stimulation promotes the release of cytokines and growth factors that may support melanocyte proliferation and regeneration.',
  },
  {
    title: 'Melanocyte Migration',
    description:
      'The treatment may promote the activity of matrix metalloproteinase-2 (MMP-2), helping activate melanocytes in surrounding pigmented skin and supporting their migration toward depigmented areas.',
  },
  {
    title: 'Skin Repair & Remodeling',
    description:
      "Fractional laser creates controlled micro-injuries that initiate the skin's natural repair response, promoting dermal remodeling and collagen production and reorganization.",
  },
];

export default function FractionalLaserPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              01 — Laser Therapy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Fractional Laser Therapy
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              Fractional laser therapy delivers controlled micro-stimulation to support melanocyte
              activation, tissue remodeling, and gradual pigment recovery in selected vitiligo
              lesions.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src="/images/treatments/fractional-laser.png"
              alt="Fractional laser therapy applied to a vitiligo lesion"
              className="w-full h-auto object-contain"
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
              Controlled fractional stimulation supports melanocyte activation, migration,
              repigmentation, and skin regeneration.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              Fractional laser parameters are individualized according to lesion characteristics and
              skin response. Treatment may be combined with phototherapy and other modalities as part
              of a comprehensive plan determined by a qualified physician.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
