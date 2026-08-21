import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const mechanisms = [
  {
    title: 'Immune Imbalance',
    description:
      'In vitiligo, abnormal immune responses may target melanocytes, contributing to the loss of skin pigmentation.',
  },
  {
    title: 'Immune Modulation',
    description:
      'The treatment approach focuses on regulating abnormal immune responses and supporting a more balanced immune environment.',
  },
  {
    title: 'Melanocyte Protection',
    description:
      'By reducing factors that may affect melanocytes, immune regulation may help create a favorable environment for melanocyte function and pigment production.',
  },
];

export default function ImmunomodulationTherapyPage() {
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
              Immunomodulation Therapy
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              Immunomodulation therapy focuses on supporting a more balanced immune environment to
              help protect melanocytes and create conditions favorable for pigment recovery.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src="/images/treatments/immunomodulation-therapy.png"
              alt="Immunomodulation therapy five-stage process for vitiligo"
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

          <section className="mt-20 rounded-3xl border border-navy-100 bg-navy-900 px-8 py-12 md:px-14 md:py-14">
            <h2 className="font-serif text-2xl md:text-3xl text-white tracking-tight">
              Why Immune Regulation Matters
            </h2>
            <p className="mt-5 max-w-3xl text-navy-200 leading-relaxed">
              Vitiligo involves more than pigment loss. The immune environment surrounding
              melanocytes also plays an important role in disease activity and repigmentation.
            </p>
          </section>

          <p className="mt-16 max-w-3xl text-navy-600 leading-relaxed border-l-2 border-gold-300 pl-5">
            Immunomodulation therapy is used as part of an integrated treatment protocol and may be
            combined with other therapeutic approaches according to the patient&apos;s individual
            condition.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
