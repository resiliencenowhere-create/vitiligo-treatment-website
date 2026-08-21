import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const woodsApps = [
  'Identify subtle depigmented areas',
  'Define lesion borders',
  'Assess residual pigmentation',
  'Compare pigmentation before and after treatment',
];

const dermoscopyApps = [
  'Examine pigmentation patterns',
  'Assess perifollicular pigmentation',
  'Observe subtle skin changes',
  'Support diagnosis and treatment monitoring',
];

export default function OpticalExaminationPage() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              Examinations
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Optical Examination
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              Two complementary optical methods — Wood&apos;s Lamp and dermoscopy — support pigment
              assessment, lesion evaluation, and treatment monitoring.
            </p>
          </div>

          {/* Part 1: Two devices */}
          <section className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <article
              id="woods-lamp"
              className="scroll-mt-28 rounded-2xl border border-navy-100 bg-white overflow-hidden"
            >
              <div className="aspect-[4/3] bg-softblue-50/40 p-4 flex items-center justify-center">
                <img
                  src="/images/examinations/optical-device-1.png"
                  alt="Wood's Lamp examination workstation"
                  className="h-full w-full object-contain"
                  loading="eager"
                />
              </div>
              <div className="px-6 py-7">
                <h2 className="font-serif text-2xl text-navy-900 tracking-tight">Wood&apos;s Lamp</h2>
                <p className="mt-2 text-sm font-medium text-gold-700">
                  Ultraviolet Fluorescence Examination
                </p>
                <p className="mt-4 text-sm text-navy-600 leading-relaxed">
                  Wood&apos;s Lamp emits long-wave ultraviolet (UVA) light, allowing differences in
                  skin pigmentation and fluorescence to become more visible.
                </p>
                <p className="mt-3 text-sm text-navy-600 leading-relaxed">
                  Under Wood&apos;s Lamp examination, areas of reduced or absent pigmentation can
                  appear more clearly defined, helping clinicians assess the extent and distribution
                  of depigmentation.
                </p>
                <h3 className="mt-6 text-xs font-semibold tracking-[0.18em] text-navy-400 uppercase">
                  Key Applications
                </h3>
                <ul className="mt-3 space-y-2">
                  {woodsApps.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-navy-700">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-softblue-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article
              id="dermoscopy"
              className="scroll-mt-28 rounded-2xl border border-navy-100 bg-white overflow-hidden"
            >
              <div className="aspect-[4/3] bg-softblue-50/40 p-4 flex items-center justify-center">
                <img
                  src="/images/examinations/optical-device-2.png"
                  alt="Dermoscopy examination workstation"
                  className="h-full w-full object-contain"
                  loading="eager"
                />
              </div>
              <div className="px-6 py-7">
                <h2 className="font-serif text-2xl text-navy-900 tracking-tight">Dermoscopy</h2>
                <p className="mt-2 text-sm font-medium text-gold-700">
                  Magnified Skin Structure Analysis
                </p>
                <p className="mt-4 text-sm text-navy-600 leading-relaxed">
                  Dermoscopy provides a magnified view of skin structures that may not be clearly
                  visible to the naked eye.
                </p>
                <p className="mt-3 text-sm text-navy-600 leading-relaxed">
                  It allows clinicians to examine pigment patterns, perifollicular changes and other
                  surface or subsurface features, providing additional information for clinical
                  assessment.
                </p>
                <h3 className="mt-6 text-xs font-semibold tracking-[0.18em] text-navy-400 uppercase">
                  Key Applications
                </h3>
                <ul className="mt-3 space-y-2">
                  {dermoscopyApps.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-navy-700">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold-300 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </section>

          {/* Part 2: Principle comparison */}
          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Principle Comparison</h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-navy-100 bg-softblue-50/40 px-6 py-8">
                <h3 className="text-lg font-medium text-navy-900">Wood&apos;s Lamp</h3>
                <p className="mt-3 text-sm font-medium text-softblue-700 tracking-wide">
                  UV Light → Skin Fluorescence → Pigment Contrast
                </p>
                <p className="mt-4 text-sm text-navy-600 leading-relaxed">
                  Wood&apos;s Lamp enhances the visual contrast between normally pigmented and
                  depigmented skin, making subtle areas of pigment loss easier to identify.
                </p>
              </div>
              <div className="rounded-2xl border border-navy-100 bg-gold-50/40 px-6 py-8">
                <h3 className="text-lg font-medium text-navy-900">Dermoscopy</h3>
                <p className="mt-3 text-sm font-medium text-gold-700 tracking-wide">
                  Magnification → Structural Visualization → Detailed Assessment
                </p>
                <p className="mt-4 text-sm text-navy-600 leading-relaxed">
                  Dermoscopy magnifies the skin surface and reveals pigmentary and vascular
                  structures that may not be visible during routine examination.
                </p>
              </div>
            </div>
          </section>

          {/* Part 3: Treatment progress */}
          <section className="mt-20">
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl text-navy-900 tracking-tight">
                Treatment Progress Under Wood&apos;s Lamp
              </h2>
              <p className="mt-3 text-lg text-navy-700">
                Visualizing Changes in Skin Repigmentation
              </p>
            </div>
            <div className="mt-8 rounded-2xl border border-navy-100 bg-white overflow-hidden">
              <img
                src="/images/examinations/woods-lamp-progress.png"
                alt="Wood's Lamp before-and-after comparison of treatment progress"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
