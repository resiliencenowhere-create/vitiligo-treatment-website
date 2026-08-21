export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-24 overflow-hidden">
      {/* subtle background field */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80rem] h-[40rem] bg-gradient-to-b from-softblue-50 to-transparent rounded-full blur-3xl opacity-70" />
        <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-gradient-to-t from-gold-50 to-transparent rounded-full blur-3xl opacity-60" />
      </div>

      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-6">
          Beijing Guodan Hospital · Vitiligo Specialty Treatment Center
        </p>
        <h1 className="font-serif text-navy-900 text-5xl md:text-7xl leading-[1.05] tracking-tightest text-balance max-w-4xl mx-auto">
          Precision diagnosis,
          <br />
          restorative treatment.
        </h1>
        <p className="mt-8 text-lg text-navy-600 max-w-2xl mx-auto leading-relaxed text-balance">
          An integrated medical system uniting modern immune science with traditional Chinese medicine —
          built around the individual, from first examination to lasting recovery.
        </p>

        <div className="mt-12 flex items-center justify-center gap-4">
          <a
            href="#examinations"
            className="inline-flex items-center rounded-full bg-navy-800 px-7 py-3 text-sm font-medium text-white hover:bg-navy-700 transition-colors"
          >
            Explore Diagnostics
          </a>
          <a
            href="#treatments"
            className="inline-flex items-center rounded-full border border-navy-200 px-7 py-3 text-sm font-medium text-navy-800 hover:bg-navy-50 transition-colors"
          >
            View Treatments
          </a>
        </div>
      </div>

      {/* trust strip */}
      <div className="mx-auto max-w-5xl px-6 mt-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-navy-100 rounded-2xl overflow-hidden border border-navy-100">
          {[
            { value: '30+', label: 'Years of specialty care' },
            { value: '6', label: 'Integrated treatment systems' },
            { value: '3', label: 'Diagnostic examination methods' },
            { value: '98%', label: 'Patient satisfaction' },
          ].map((s) => (
            <div key={s.label} className="bg-white px-6 py-8 text-center">
              <div className="font-serif text-3xl text-navy-900">{s.value}</div>
              <div className="mt-1 text-xs text-navy-500 tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
