import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    title: 'Full-body Phototherapy',
    description:
      'The full-body cabin provides comprehensive UVB exposure to extensive areas of the skin, suitable for patients with widespread or multiple areas of vitiligo.',
  },
  {
    title: 'Half-body Phototherapy',
    description:
      'The half-body configuration focuses UVB exposure on a selected region of the body, providing a more targeted option for patients with localized or region-specific lesions.',
  },
  {
    title: 'Uniform UVB Distribution',
    description:
      'Multiple light sources surround the treatment area to provide consistent and controlled UVB exposure.',
  },
  {
    title: 'Immune Modulation',
    description:
      'UVB phototherapy helps regulate abnormal immune activity and reduce inflammatory responses associated with melanocyte damage.',
  },
  {
    title: 'Melanocyte Activation',
    description:
      'Controlled UVB exposure stimulates melanocyte activity and supports melanin production in depigmented areas.',
  },
  {
    title: 'Progressive Repigmentation',
    description:
      'Repeated treatment under an individualized schedule promotes gradual repigmentation and helps restore a more even skin tone.',
  },
];

const gallery = [
  {
    src: '/images/treatments/wofmann-7002.png',
    alt: 'Wofmann UV 7002 full-body phototherapy system',
  },
  {
    src: '/images/treatments/wofmann-7001.png',
    alt: 'Wofmann UV 7001 UVB phototherapy system',
  },
  {
    src: '/images/treatments/wofmann-cabin.png',
    alt: 'Wofmann phototherapy cabin interior with UV lamps',
  },
];

const clinical = [
  {
    src: '/images/treatments/wofmann-clinical-1.png',
    alt: 'Clinical half-body phototherapy treatment',
  },
  {
    src: '/images/treatments/wofmann-clinical-2.png',
    alt: 'Clinical UVB phototherapy of lower limbs',
  },
];

export default function WofmannPhototherapyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              03 — Phototherapy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Wofmann 7001/7002 Full-body &amp; Half-body Phototherapy System
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              A flexible full-body and half-body UVB phototherapy platform designed to adapt
              treatment coverage according to lesion distribution and clinical needs.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {gallery.map((img) => (
              <div
                key={img.src}
                className="rounded-2xl border border-navy-100 bg-white overflow-hidden p-4 flex items-center justify-center"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto max-h-[320px] object-contain"
                  loading="eager"
                />
              </div>
            ))}
          </div>

          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">
              Mechanism &amp; Treatment Features
            </h2>
            <div className="mt-10 space-y-10 max-w-3xl">
              {features.map((item, i) => (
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

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-5">
            {clinical.map((img) => (
              <div
                key={img.src}
                className="rounded-2xl border border-navy-100 bg-white overflow-hidden"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <section className="mt-20 rounded-3xl border border-navy-100 bg-navy-900 px-8 py-12 md:px-14">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
              Key Advantage
            </p>
            <p className="mt-5 max-w-3xl text-lg text-white leading-relaxed">
              Flexible full-body and half-body configurations allow UVB phototherapy to be adapted
              to both extensive and localized vitiligo.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              Treatment mode, dosing, and schedule are individualized according to lesion
              distribution and clinical response. Full-body or half-body phototherapy may be combined
              with other modalities as part of a comprehensive plan determined by a qualified
              physician.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
