import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const processFlow = [
  'Assessment',
  'Medication Selection',
  'Targeted Action',
  'Melanocyte Support',
];

const medicationTypes = [
  'Topical Therapy',
  'Oral Therapy',
  'Immunomodulatory Therapy',
  'Adjunctive Therapy',
];

const sections = [
  {
    title: 'Assessment & Diagnosis',
    description:
      'Treatment begins with an assessment of disease activity, lesion distribution, duration, and individual patient characteristics.',
  },
  {
    title: 'Individualized Medication Selection',
    description:
      "Medications are selected according to the patient's condition and treatment needs. Depending on the clinical assessment, treatment may include topical agents, oral medications, or immunomodulatory approaches.",
  },
  {
    title: 'Targeted Pharmacological Action',
    description:
      'Pharmacological treatment may help regulate abnormal immune responses, reduce inflammation, and create a more favorable environment for melanocyte survival and function.',
  },
  {
    title: 'Supporting Repigmentation',
    description:
      'By helping stabilize disease activity and support melanocyte function, medication therapy may be combined with phototherapy and other treatment approaches to promote gradual repigmentation.',
  },
];

export default function MedicationTherapyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              Modern Medical Therapy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Medication Therapy
            </h1>
            <p className="mt-3 text-lg text-navy-700">
              Individualized Pharmacological Support for Vitiligo
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src="/images/treatments/medication-therapy.png"
              alt="Medication therapy four-step treatment workflow"
              className="w-full h-auto object-contain"
              loading="eager"
            />
          </div>

          {/* Core visual flow */}
          <section className="mt-16">
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 text-center">
              {processFlow.map((step, i) => (
                <div key={step} className="flex items-center gap-3 md:gap-4">
                  <div
                    className={`rounded-full border px-5 py-3 ${
                      step === 'Medication Selection'
                        ? 'border-softblue-400 bg-softblue-50 text-navy-900 shadow-sm scale-105'
                        : 'border-navy-100 bg-white text-navy-700'
                    }`}
                  >
                    <span className="text-sm md:text-base font-medium">{step}</span>
                  </div>
                  {i < processFlow.length - 1 && (
                    <span className="text-navy-300 text-sm">→</span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {medicationTypes.map((type) => (
                <span
                  key={type}
                  className="rounded-full border border-navy-100 bg-softblue-50/60 px-4 py-2 text-sm text-navy-700"
                >
                  {type}
                </span>
              ))}
            </div>
          </section>

          <section className="mt-20">
            <div className="space-y-10 max-w-3xl">
              {sections.map((item, i) => (
                <div key={item.title} className="flex gap-5">
                  <span className="font-serif text-sm text-softblue-400 tabular-nums pt-1 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h2 className="text-lg font-medium text-navy-900">{item.title}</h2>
                    <p className="mt-2 text-navy-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-20 rounded-3xl border border-navy-100 bg-navy-900 px-8 py-12 md:px-14 md:py-14">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
              Medication + Phototherapy + Individualized Care
            </p>
            <p className="mt-5 max-w-3xl text-navy-200 leading-relaxed">
              Medication therapy is often integrated with other treatment modalities according to the
              patient&apos;s clinical condition.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
