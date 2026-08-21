import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const processSteps = [
  {
    title: 'Donor Skin Collection',
    description: 'A small sample of healthy skin is collected from the patient.',
  },
  {
    title: 'Tissue Processing',
    description: 'The donor skin is carefully processed to isolate pigment-producing cells.',
  },
  {
    title: 'Cell Suspension Preparation',
    description: 'The isolated cells are prepared into a melanocyte-rich cell suspension.',
  },
  {
    title: 'Targeted Transplantation',
    description: 'The cell suspension is precisely applied to the depigmented area.',
  },
  {
    title: 'Repigmentation',
    description:
      'The transplanted cells support melanocyte regeneration and gradual pigment restoration.',
  },
];

const features = [
  {
    title: 'Autologous',
    description: "Uses the patient's own skin cells.",
  },
  {
    title: 'Cell Suspension',
    description: 'Delivers melanocyte-rich cells directly to the treatment area.',
  },
  {
    title: 'Targeted',
    description: 'Focuses treatment on localized depigmented skin.',
  },
  {
    title: 'Repigmentation',
    description: 'Supports the restoration of natural skin pigmentation.',
  },
];

export default function MycellCellSuspensionPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              02 — Surgical Treatment
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              MyCell Cell Suspension Transplantation
            </h1>
            <p className="mt-3 text-lg text-navy-700">
              Autologous Melanocyte Cell Suspension Therapy
            </p>
            <p className="mt-5 text-navy-600 leading-relaxed">
              MyCell cell suspension transplantation is an autologous surgical approach that prepares
              pigment-producing cells from the patient&apos;s own skin and applies them to selected
              depigmented areas to support gradual pigment restoration.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src="/images/treatments/mycell-cell-suspension.png"
              alt="MyCell cell suspension transplantation process"
              className="w-full h-auto object-contain"
              loading="eager"
            />
          </div>

          <section className="mt-16">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Treatment Process</h2>
            <div className="mt-10 space-y-8 max-w-3xl">
              {processSteps.map((step, i) => (
                <div key={step.title} className="flex gap-5">
                  <span className="font-serif text-sm text-softblue-400 tabular-nums pt-1 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-navy-900">{step.title}</h3>
                    <p className="mt-2 text-navy-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Key Features</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {features.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-navy-100 bg-white px-5 py-6"
                >
                  <p className="text-xs font-semibold tracking-[0.18em] text-softblue-600 uppercase">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-16 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              MyCell cell suspension transplantation may be considered for selected patients with
              stable vitiligo. Suitability, donor site planning, and post-procedure care should be
              determined by a qualified physician.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
