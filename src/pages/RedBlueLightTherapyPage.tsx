import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const redLight = [
  {
    title: 'Cellular Energy & Repair',
    description:
      'Red light is absorbed by cells and converted into cellular energy, supporting cellular activity and tissue repair.',
  },
  {
    title: 'Skin Regeneration',
    description:
      'It may stimulate collagen and elastin production, helping improve skin elasticity and support the regeneration of damaged skin.',
  },
  {
    title: 'Microcirculation Support',
    description:
      'Red light may promote local circulation and create a more favorable environment for skin recovery.',
  },
];

const blueLight = [
  {
    title: 'Antimicrobial Support',
    description:
      'Blue light may help inhibit certain bacteria on the skin, supporting a cleaner environment for skin regeneration.',
  },
  {
    title: 'Cellular Regulation',
    description:
      "It can influence cellular activity and signaling, helping support the skin's natural repair processes.",
  },
  {
    title: 'Post-phototherapy Care',
    description:
      'Red and blue light therapy may also be used as supportive care after phototherapy to help soothe stressed skin and promote recovery.',
  },
];

export default function RedBlueLightTherapyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              02 — Physical Therapy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Red &amp; Blue Light Therapy
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              Non-thermal photobiomodulation that uses red and blue light wavelengths to support
              cellular activity, skin repair, and recovery as part of an individualized care plan.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-navy-100 bg-white overflow-hidden">
              <img
                src="/images/treatments/red-blue-light-red.png"
                alt="Red light therapy system in clinical use"
                className="w-full h-auto object-contain"
                loading="eager"
              />
            </div>
            <div className="rounded-2xl border border-navy-100 bg-white overflow-hidden">
              <img
                src="/images/treatments/red-blue-light-blue.png"
                alt="Blue light therapy system in clinical use"
                className="w-full h-auto object-contain"
                loading="eager"
              />
            </div>
          </div>

          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Red Light</h2>
            <div className="mt-8 space-y-8 max-w-3xl">
              {redLight.map((item, i) => (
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

          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Blue Light</h2>
            <div className="mt-8 space-y-8 max-w-3xl">
              {blueLight.map((item, i) => (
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
              Non-thermal photobiomodulation that supports cellular activity, skin repair, and
              recovery without causing thermal damage.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              Red and blue light therapy is typically used as a supportive modality within an
              integrated treatment protocol. Suitability and treatment parameters should be
              determined by a qualified physician according to the patient&apos;s individual
              condition.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
