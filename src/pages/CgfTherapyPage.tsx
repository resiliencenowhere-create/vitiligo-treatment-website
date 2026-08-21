import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const processSteps = [
  {
    title: 'Blood Collection',
    description: "A small amount of the patient's own blood is collected.",
  },
  {
    title: 'Centrifugation',
    description: 'The blood is centrifuged to separate its components.',
  },
  {
    title: 'CGF Collection',
    description: 'The CGF layer rich in growth factors and regenerative components is collected.',
  },
  {
    title: 'Activation',
    description: 'CGF is activated to support the release of bioactive components.',
  },
  {
    title: 'Application',
    description: 'The preparation is applied to depigmented areas using micro-needling techniques.',
  },
];

const supportItems = [
  {
    title: 'Supports Melanocyte Activity',
    description:
      'Growth factors may support melanocyte proliferation, migration, and activity.',
  },
  {
    title: 'Supports the Local Microenvironment',
    description: 'May help create a more favorable environment for pigment cell function.',
  },
  {
    title: 'Supports Skin Regeneration',
    description: 'May contribute to tissue repair and gradual repigmentation.',
  },
];

const features = [
  {
    title: 'Autologous Approach',
    description: "Uses the patient's own blood-derived components.",
  },
  {
    title: 'Growth Factor Rich',
    description: 'Contains concentrated growth factors and other regenerative components.',
  },
  {
    title: 'Minimally Invasive',
    description: 'Can be applied using micro-needling techniques.',
  },
  {
    title: 'Combination Therapy',
    description: 'May be incorporated with phototherapy and other treatment approaches.',
  },
];

const suitability = [
  'Non-segmental vitiligo',
  'Localized or limited lesions',
  'Stable or relatively stable lesions',
  'Patients seeking regenerative treatment approaches',
];

export default function CgfTherapyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          {/* Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-10 items-start">
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
                Modern Medical Therapy
              </p>
              <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
                CGF Therapy
              </h1>
              <p className="mt-3 text-lg tracking-wide text-navy-700 uppercase">
                A Regenerative Approach for Vitiligo
              </p>
              <p className="mt-5 text-navy-600 leading-relaxed">
                CGF (Concentrated Growth Factors) therapy uses the patient&apos;s own blood to obtain
                a concentrated preparation rich in growth factors and regenerative components, which
                may support melanocyte activity and skin repigmentation.
              </p>
            </div>
            <div className="hidden lg:flex items-center justify-center rounded-full border border-navy-100 bg-softblue-50/50 w-[200px] h-[200px] overflow-hidden p-6">
              <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
                <circle cx="60" cy="60" r="18" fill="#74a8d8" opacity="0.35" />
                <circle cx="60" cy="60" r="8" fill="#3a5d99" />
                <circle cx="32" cy="40" r="10" fill="#a3c8e8" opacity="0.7" />
                <circle cx="88" cy="38" r="9" fill="#c08f2e" opacity="0.45" />
                <circle cx="90" cy="78" r="11" fill="#74a8d8" opacity="0.55" />
                <circle cx="34" cy="82" r="8" fill="#5088c4" opacity="0.5" />
                <path
                  d="M48 52 C40 44 34 42 28 38 M72 52 C80 44 86 40 92 36 M72 70 C82 76 88 82 94 86 M48 70 C38 78 34 84 30 88"
                  fill="none"
                  stroke="#9eb6d4"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>

          {/* How it works */}
          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">
              How CGF Therapy Works
            </h2>

            <div className="mt-8 rounded-2xl border border-navy-100 bg-white overflow-hidden">
              <img
                src="/images/treatments/cgf-process.png"
                alt="Six-step CGF therapy process illustration"
                className="w-full h-auto object-contain"
                loading="eager"
              />
            </div>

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

          <div className="mt-16 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src="/images/treatments/cgf-clinical.png"
              alt="Clinical application of CGF therapy"
              className="w-full h-auto object-contain"
              loading="lazy"
            />
          </div>

          {/* Three modules */}
          <section className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div>
              <h2 className="font-serif text-2xl text-navy-900 tracking-tight">
                How CGF May Support Vitiligo
              </h2>
              <div className="mt-6 space-y-6">
                {supportItems.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-base font-medium text-navy-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-navy-600 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-navy-900 tracking-tight">Key Features</h2>
              <div className="mt-6 space-y-6">
                {features.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-base font-medium text-navy-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-navy-600 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-navy-900 tracking-tight">
                Who May Be Considered?
              </h2>
              <p className="mt-6 text-sm text-navy-600 leading-relaxed">
                CGF therapy may be considered as part of an individualized treatment plan for
                patients with:
              </p>
              <ul className="mt-4 space-y-3">
                {suitability.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-navy-700">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-softblue-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <p className="mt-20 max-w-3xl text-navy-600 leading-relaxed border-l-2 border-gold-300 pl-5">
            Treatment response varies from person to person. A personalized assessment by a qualified
            physician is recommended.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
