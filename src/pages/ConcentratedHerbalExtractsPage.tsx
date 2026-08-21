import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * Template page for a treatment material catalog.
 * Copy this file for other treatments and only replace:
 * - PAGE_TITLE / PAGE_INTRO
 * - items array (cn, en, image, description)
 */
export interface CatalogItem {
  cn: string;
  en: string;
  image: string;
  description: string;
}

const PAGE_TITLE = 'Concentrated Herbal Extracts & Oral Medicines';
const PAGE_INTRO =
  'Selected concentrated herbal extracts and oral medicines used in our integrated care pathway. Each botanical is chosen to support internal balance as part of individualized treatment planning.';

const items: CatalogItem[] = [
  {
    cn: '白芍',
    en: 'White Peony Root',
    image: '/images/herbs/白芍.png',
    description:
      'A classic root used in traditional formulas to nourish blood and support calm, balanced regulation of body functions.',
  },
  {
    cn: '白术',
    en: 'Atractylodes',
    image: '/images/herbs/白术.png',
    description:
      'A digestive-supportive rhizome traditionally included to strengthen the spleen and help maintain healthy fluid metabolism.',
  },
  {
    cn: '柏子仁',
    en: 'Platycladus Seed',
    image: '/images/herbs/柏子仁.png',
    description:
      'A mild seed traditionally used to support restful balance and gentle nourishment of the heart and mind.',
  },
  {
    cn: '柴胡',
    en: 'Bupleurum Root',
    image: '/images/herbs/柴胡.png',
    description:
      'A root commonly used to support free flow of qi and help the body adapt to stress-related internal disharmony.',
  },
  {
    cn: '陈皮',
    en: 'Aged Tangerine Peel',
    image: '/images/herbs/陈皮.png',
    description:
      'Aged citrus peel traditionally used to regulate qi, ease digestive discomfort, and refine herbal formula harmony.',
  },
  {
    cn: '丹皮',
    en: 'Moutan Cortex',
    image: '/images/herbs/丹皮.png',
    description:
      'Tree peony root bark traditionally used to clear heat and support healthy circulation within complex formulas.',
  },
  {
    cn: '当归',
    en: 'Angelica Root',
    image: '/images/herbs/当归.png',
    description:
      'A foundational blood-nourishing root frequently used to support vitality, circulation, and systemic balance.',
  },
  {
    cn: '茯苓',
    en: 'Poria',
    image: '/images/herbs/茯苓.png',
    description:
      'A mild fungal sclerotium traditionally used to support digestion, calm the spirit, and promote fluid balance.',
  },
  {
    cn: '合欢皮',
    en: 'Albizia Bark',
    image: '/images/herbs/合欢皮.png',
    description:
      'A bark traditionally included to ease emotional tension and support a more settled, restorative state.',
  },
  {
    cn: '黄芪',
    en: 'Astragalus Root',
    image: '/images/herbs/黄芪.png',
    description:
      'A tonifying root traditionally used to support qi, defensive vitality, and overall resilience.',
  },
  {
    cn: '麦冬',
    en: 'Ophiopogon Root',
    image: '/images/herbs/麦冬.png',
    description:
      'A moistening tuber traditionally used to nourish yin fluids and support comfort of the lungs and stomach.',
  },
  {
    cn: '人参',
    en: 'Ginseng',
    image: '/images/herbs/人参.png',
    description:
      'A carefully dosed tonic root traditionally used to replenish qi and support recovery of overall strength.',
  },
  {
    cn: '沙参',
    en: 'Glehnia Root',
    image: '/images/herbs/沙参.png',
    description:
      'A yin-nourishing root traditionally used to moisten dryness and support gentle recovery of body fluids.',
  },
  {
    cn: '砂仁',
    en: 'Amomum Fruit',
    image: '/images/herbs/砂仁.png',
    description:
      'An aromatic fruit traditionally used to awaken the spleen, ease dampness, and improve formula digestibility.',
  },
  {
    cn: '石斛',
    en: 'Dendrobium',
    image: '/images/herbs/石斛.png',
    description:
      'A valued botanical traditionally used to nourish yin, generate fluids, and support sustained internal moisture.',
  },
  {
    cn: '熟地',
    en: 'Rehmannia Root',
    image: '/images/herbs/熟地.png',
    description:
      'A prepared root traditionally used to enrich blood and essence as part of longer-term restorative formulas.',
  },
  {
    cn: '酸枣仁',
    en: 'Suan Zao Ren / Ziziphus Seed',
    image: '/images/herbs/酸枣仁.png',
    description:
      'A seed traditionally used to support restful sleep quality and help settle the mind within balancing formulas.',
  },
];

export default function ConcentratedHerbalExtractsPage() {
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
              {PAGE_TITLE}
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">{PAGE_INTRO}</p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <article
                key={item.cn}
                className="rounded-2xl border border-navy-100 bg-white overflow-hidden"
              >
                <div className="aspect-[4/3] bg-softblue-50/40 flex items-center justify-center p-4">
                  <img
                    src={item.image}
                    alt={`${item.en} (${item.cn})`}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="px-5 py-5">
                  <h2 className="font-serif text-xl text-navy-900">{item.cn}</h2>
                  <p className="mt-1 text-sm font-medium text-gold-700">{item.en}</p>
                  <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
