import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface Acupoint {
  name: string;
  meridian: string;
  description: string;
}

const acupoints: Acupoint[] = [
  {
    name: 'Quchi (LI11)',
    meridian: 'Large Intestine Meridian',
    description:
      'Traditionally used in TCM to help clear heat, regulate qi and blood, and support healthy skin function.',
  },
  {
    name: 'Xuehai (SP10)',
    meridian: 'Spleen Meridian',
    description:
      'Traditionally associated with regulating and nourishing the blood and supporting healthy circulation.',
  },
  {
    name: 'Sanyinjiao (SP6)',
    meridian: 'Spleen Meridian',
    description:
      'A commonly used acupoint traditionally used to support the spleen, liver, and kidney systems and promote overall balance.',
  },
  {
    name: 'Zusanli (ST36)',
    meridian: 'Stomach Meridian',
    description:
      'Traditionally used to support qi, digestion, and general vitality as part of a holistic TCM approach.',
  },
  {
    name: 'Hegu (LI4)',
    meridian: 'Large Intestine Meridian',
    description:
      'Traditionally used to regulate qi and support circulation, and is commonly included in systemic acupuncture treatments.',
  },
  {
    name: 'Taichong (LR3)',
    meridian: 'Liver Meridian',
    description:
      'Traditionally used to help regulate liver qi and support the smooth circulation of qi throughout the body.',
  },
  {
    name: 'Geshu (BL17)',
    meridian: 'Bladder Meridian',
    description:
      'Traditionally known as an important point associated with the blood and is used to support blood regulation and circulation.',
  },
  {
    name: 'Feishu (BL13)',
    meridian: 'Bladder Meridian',
    description:
      "Traditionally used to support lung function and the body's defensive qi within the TCM framework.",
  },
  {
    name: 'Dazhui (GV14)',
    meridian: 'Governing Vessel',
    description:
      "Traditionally used to regulate yang and support the body's overall balance and resistance.",
  },
  {
    name: 'Shenshu (BL23)',
    meridian: 'Bladder Meridian',
    description:
      'Traditionally associated with supporting kidney essence and kidney yang within the TCM framework.',
  },
];

export default function AcupointTherapyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              Traditional Chinese Medicine
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Acupoint Therapy
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              Traditional Chinese Medicine uses selected acupoints to support circulation, internal
              balance, and skin vitality as part of an individualized care pathway.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src="/images/treatments/acupoint-therapy.png"
              alt="Acupoint Therapy for Vitiligo overview"
              className="w-full h-auto object-contain"
              loading="eager"
            />
          </div>

          <div className="mt-10 max-w-3xl space-y-5 text-lg md:text-xl text-navy-700 leading-relaxed">
            <p>
              <strong className="font-semibold text-navy-900">
                Acupoint Stimulation, Acupuncture &amp; Herbal Medicine
              </strong>{' '}
              work together along the meridians to help{' '}
              <strong className="font-semibold text-navy-900">regulate the flow of Qi</strong>.
            </p>
            <p>
              The combined approach is designed to{' '}
              <strong className="font-semibold text-navy-900">
                target corresponding tissues and organs
              </strong>{' '}
              through the meridian system.
            </p>
            <p>
              By integrating acupoints and herbal medicine, the treatment aims to{' '}
              <strong className="font-semibold text-navy-900">
                enhance combined therapeutic effects
              </strong>{' '}
              and{' '}
              <strong className="font-semibold text-navy-900">support immune regulation</strong>.
            </p>
          </div>

          <section className="mt-16">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">
              Key Acupoints
            </h2>
            <p className="mt-3 text-navy-600 leading-relaxed max-w-2xl">
              The following points are commonly considered in TCM-based care planning. Selection is
              individualized according to each patient&apos;s condition.
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
              {acupoints.map((point, i) => (
                <article
                  key={point.name}
                  className="rounded-2xl border border-navy-100 bg-white px-6 py-6"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-sm text-softblue-400 tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-lg font-medium text-navy-900">{point.name}</h3>
                  </div>
                  <p className="mt-2 text-xs tracking-wide uppercase text-gold-600">
                    {point.meridian}
                  </p>
                  <p className="mt-3 text-sm text-navy-600 leading-relaxed">{point.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-16 rounded-3xl border border-navy-100 bg-softblue-50/40 px-8 py-10 md:px-12">
            <h2 className="font-serif text-2xl text-navy-900">Clinical Note</h2>
            <ul className="mt-4 space-y-2 text-sm text-navy-600 leading-relaxed">
              <li>Acupoint therapy should be performed by qualified TCM practitioners.</li>
              <li>Treatment is individualized based on each patient&apos;s condition.</li>
              <li>This therapy is used as part of a comprehensive Traditional Chinese Medicine approach.</li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
