import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const processSteps = [
  {
    title: 'Blood Collection',
    description: "A sample of the patient's own blood is collected.",
  },
  {
    title: 'PRP Preparation',
    description: 'The blood is centrifuged to obtain platelet-rich plasma.',
  },
  {
    title: 'Epidermal Graft Harvest',
    description: 'An epidermal graft is harvested from the patient\'s own healthy skin.',
  },
  {
    title: 'PRP + Epidermal Graft',
    description:
      'PRP is combined with the autologous epidermal graft to create a synergistic preparation.',
  },
  {
    title: 'Transplantation & Repigmentation',
    description:
      'The prepared graft is applied to the vitiligo area to support tissue repair and pigment restoration.',
  },
];

const benefits = [
  {
    title: 'Growth Factor Support',
    description: 'PRP provides growth factors that may support tissue repair.',
  },
  {
    title: 'Autologous Cells',
    description: "Uses the patient's own epidermal tissue.",
  },
  {
    title: 'Enhanced Graft Survival',
    description: 'PRP may provide a supportive environment for graft healing.',
  },
  {
    title: 'Repigmentation Support',
    description: 'Supports melanocyte activity and gradual pigment restoration.',
  },
];

export default function PrpAutologousEpidermalGraftingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              03 — Surgical Treatment
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              PRP + Autologous Epidermal Grafting
            </h1>
            <p className="mt-3 text-lg text-navy-700">
              Combining Growth Factors with Autologous Epidermal Grafting to Support Repigmentation
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src="/images/treatments/prp-autologous-epidermal-grafting.png"
              alt="PRP combined with autologous epidermal grafting process"
              className="w-full h-auto object-contain"
              loading="eager"
            />
          </div>

          <section className="mt-16">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Treatment Process</h2>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {processSteps.map((step, i) => (
                <div key={step.title} className="relative px-1 py-2">
                  <span className="font-serif text-sm text-softblue-400 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 text-base font-medium text-navy-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-navy-600 leading-relaxed">{step.description}</p>
                  {i < processSteps.length - 1 && (
                    <span className="hidden lg:block absolute -right-2 top-8 text-navy-300 text-sm">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Combination highlight */}
          <section className="mt-20 rounded-3xl border border-gold-200 bg-gradient-to-b from-gold-50/60 to-white px-8 py-12 md:px-14 text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase mb-6">
              Combination Approach
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-lg md:text-xl font-medium text-navy-900">
              <span>PRP</span>
              <span className="text-gold-600">＋</span>
              <span>Autologous Epidermal Graft</span>
            </div>
            <div className="mt-5 text-navy-400">↓</div>
            <p className="mt-5 text-base md:text-lg text-navy-800 font-medium">
              Growth Factors + Pigment Cells
            </p>
            <div className="mt-5 text-navy-400">↓</div>
            <p className="mt-5 text-lg md:text-xl font-serif text-navy-900">
              Enhanced Tissue Repair &amp; Repigmentation
            </p>
            <p className="mt-6 max-w-2xl mx-auto text-sm text-navy-600 leading-relaxed">
              This approach combines growth-factor support from PRP with autologous epidermal tissue,
              rather than using either method alone.
            </p>
          </section>

          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Key Advantages</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {benefits.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-navy-100 bg-white px-5 py-6"
                >
                  <h3 className="text-base font-medium text-navy-900">{item.title}</h3>
                  <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-16 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              PRP combined with autologous epidermal grafting may be considered for selected patients
              with stable vitiligo. Patient selection and surgical planning should be determined by a
              qualified physician.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
