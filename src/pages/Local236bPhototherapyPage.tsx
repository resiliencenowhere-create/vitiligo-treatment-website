import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    title: 'Targeted UVB Treatment',
    description:
      '236B delivers focused UVB light directly to localized depigmented areas, allowing treatment to be concentrated on affected skin while minimizing exposure to surrounding healthy skin.',
  },
  {
    title: 'Direct Melanocyte Stimulation',
    description:
      'Controlled UVB exposure helps activate residual melanocytes within or around vitiligo lesions and supports their functional recovery.',
  },
  {
    title: 'Promotes Melanin Production',
    description:
      'Phototherapy stimulates melanocyte activity and melanin synthesis, contributing to gradual repigmentation of treated areas.',
  },
  {
    title: 'Supports Melanocyte Proliferation',
    description:
      'Repeated, controlled exposure may promote melanocyte proliferation and migration toward depigmented areas.',
  },
  {
    title: 'Localized & Precise',
    description:
      'The compact treatment head is suitable for small or scattered lesions, particularly areas that require precise light exposure.',
  },
];

export default function Local236bPhototherapyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              04 — Phototherapy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              236B Local Phototherapy
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              A compact local UVB phototherapy system designed to deliver focused light exposure to
              selected vitiligo lesions with controlled precision.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src="/images/treatments/local-236b-phototherapy.png"
              alt="236B local phototherapy treatment of the hands"
              className="w-full h-auto object-contain"
              loading="eager"
            />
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

          <section className="mt-20 rounded-3xl border border-navy-100 bg-navy-900 px-8 py-12 md:px-14">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
              Key Advantage
            </p>
            <p className="mt-5 max-w-3xl text-lg text-white leading-relaxed">
              Focused UVB phototherapy for localized vitiligo lesions, providing precise treatment
              with controlled exposure.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              Local phototherapy dosing and schedule are individualized according to lesion size,
              location, and clinical response. 236B therapy may be combined with other modalities as
              part of a comprehensive plan determined by a qualified physician.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
