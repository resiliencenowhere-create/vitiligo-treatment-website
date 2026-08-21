import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface MechanismStep {
  title: string;
  description: string;
}

interface TherapySection {
  title: string;
  image?: string;
  imageAlt?: string;
  steps: MechanismStep[];
}

const therapies: TherapySection[] = [
  {
    title: 'Herbal Bath Therapy',
    image: '/images/treatments/herbal-bath-therapy.png',
    imageAlt: 'Herbal bath therapy mechanism of action',
    steps: [
      {
        title: 'Herbal Preparation',
        description:
          "Herbal medicines are selected and proportionally formulated according to the patient's individual constitution and treatment needs. The combined action of water and light is traditionally used to activate the properties of the herbal ingredients and support their application to affected areas.",
      },
      {
        title: 'Warm Water & Skin Absorption',
        description:
          'Controlled water temperature helps relax and open the skin pores, creating favorable conditions for the absorption of herbal components and light energy.',
      },
      {
        title: 'Metabolic Support',
        description:
          'The warm herbal bath promotes local circulation and supports skin metabolism, creating a favorable environment for pigment regeneration.',
      },
    ],
  },
  {
    title: 'Whole-Body Herbal Fumigation',
    image: '/images/treatments/herbal-fumigation-device.png',
    imageAlt: 'Whole-body herbal fumigation system',
    steps: [
      {
        title: 'Full-Body Herbal Exposure',
        description:
          'A specialized herbal fumigation system vaporizes the prepared herbal formulation and delivers it to the surface of the skin, allowing the skin to come into direct contact with the herbal steam.',
      },
      {
        title: 'Transdermal Application',
        description:
          'Under the effects of heat and steam, the skin surface is softened and the stratum corneum becomes more receptive to topical herbal components. This approach is traditionally used to support the absorption and utilization of herbal preparations.',
      },
      {
        title: 'Circulation & Metabolism',
        description:
          'The combination of warm steam and herbal exposure promotes sweating and supports blood circulation and overall metabolism. Within traditional Chinese medicine, this process is also associated with the elimination of unwanted substances through perspiration.',
      },
    ],
  },
  {
    title: 'Local Herbal Fumigation',
    steps: [
      {
        title: 'Heat, Herbal Medicine & Pressure',
        description:
          'The coordinated effects of heat, herbal medicine, and controlled pressure help relax the local tissues, open the pores, and support circulation according to traditional Chinese medicine principles.',
      },
      {
        title: 'Targeted Herbal Delivery',
        description:
          'Vaporized herbal molecules are directed toward the affected skin under controlled pressure. The warm steam helps expand the pores and soften the skin, supporting local contact and absorption of the herbal preparation.',
      },
      {
        title: 'Localized Treatment',
        description:
          'By concentrating the herbal steam on the affected area, local fumigation provides a more targeted approach and can be incorporated into an individualized treatment protocol.',
      },
    ],
  },
];

export default function HerbalFumigationPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              Traditional Chinese Medicine
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Herbal Fumigation & Herbal Bath
            </h1>
            <p className="mt-3 text-lg text-navy-700">
              Traditional Herbal Therapy Through Heat, Steam and Transdermal Application
            </p>
            <p className="mt-5 text-navy-600 leading-relaxed">
              Herbal fumigation therapy combines specially selected herbal preparations with
              controlled heat, steam, and water to support the localized application of traditional
              herbal medicine. Different treatment methods can be selected according to the
              patient&apos;s individual condition and treatment plan.
            </p>
          </div>

          <div className="mt-20 space-y-24">
            {therapies.map((therapy) => (
              <section key={therapy.title}>
                <h2 className="font-serif text-3xl text-navy-900 tracking-tight">{therapy.title}</h2>
                <p className="mt-2 text-sm tracking-wide uppercase text-gold-600">
                  Mechanism of Action
                </p>

                {therapy.image && (
                  <div className="mt-8 rounded-2xl border border-navy-100 bg-white overflow-hidden">
                    <img
                      src={therapy.image}
                      alt={therapy.imageAlt ?? therapy.title}
                      className="w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="mt-10 space-y-8 max-w-3xl">
                  {therapy.steps.map((step, i) => (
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
            ))}
          </div>

          <p className="mt-24 max-w-3xl text-navy-600 leading-relaxed border-l-2 border-gold-300 pl-5">
            Herbal fumigation and herbal bath therapies are used as part of an integrated Traditional
            Chinese Medicine approach and may be combined with other treatments according to the
            patient&apos;s individual condition.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
