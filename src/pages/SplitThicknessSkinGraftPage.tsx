import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import stsgDetailImg from '../assets/treatments/surgical-stsg-detail.png';

const features = [
  {
    title: 'Autologous Tissue',
    description: "Uses the patient's own skin.",
  },
  {
    title: 'Larger Area Coverage',
    description: 'Suitable for broader depigmented areas.',
  },
  {
    title: 'Uniform Grafting',
    description: 'Allows relatively even tissue coverage.',
  },
  {
    title: 'Repigmentation Support',
    description: 'Provides melanocytes to the recipient site.',
  },
];

export default function SplitThicknessSkinGraftPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              03 · Surgical Treatment
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Split-Thickness Skin Graft (STSG)
            </h1>
          </div>

          <section className="mt-12">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Overview</h2>
            <p className="mt-5 max-w-3xl text-navy-600 leading-relaxed">
              STSG is a surgical repigmentation technique in which a thin layer of autologous skin
              is harvested from a donor site and transplanted to a prepared depigmented area.
            </p>
          </section>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src={stsgDetailImg}
              alt="Split-thickness skin graft treatment process"
              className="w-full h-auto object-contain"
              loading="eager"
            />
          </div>

          <section className="mt-20 max-w-3xl">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">How It Works</h2>
            <p className="mt-5 text-navy-600 leading-relaxed">
              The donor skin contains melanocyte-rich epidermal tissue. After harvesting, the graft
              is carefully prepared and transferred to the recipient site, where it supports
              repigmentation through the introduction of functional pigment-producing cells.
            </p>
          </section>

          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Key Features</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-navy-100 bg-white px-5 py-6"
                >
                  <h3 className="text-base font-medium text-navy-900">{feature.title}</h3>
                  <p className="mt-3 text-sm text-navy-600 leading-relaxed">{feature.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-16 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <p className="max-w-3xl text-sm text-navy-600 leading-relaxed">
              STSG can be considered for stable vitiligo that has not responded adequately to medical
              treatment, with patient selection based on disease stability, lesion characteristics,
              donor-site suitability, and treatment goals.
            </p>
          </section>

          <section className="mt-16 rounded-3xl border border-gold-200 bg-gradient-to-b from-gold-50/60 to-white px-8 py-12 md:px-14 text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase">Treatment Goal</p>
            <p className="mt-5 max-w-2xl mx-auto text-lg md:text-xl font-serif text-navy-900 leading-relaxed">
              To restore pigmentation and achieve a more uniform color match between the treated
              area and surrounding skin.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
