import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const methods = [
  {
    id: 'observation',
    num: '01',
    cn: '望',
    title: 'Observation',
    subtitle: 'Assessing Visible Signs',
    body: "The practitioner observes the patient's complexion, skin condition, tongue, eyes, and overall appearance to identify visible patterns related to the body's internal balance.",
    keywords: ['Complexion', 'Skin', 'Tongue', 'Eyes', 'Physical Appearance'],
    hint: 'Eyes / facial observation → external manifestations',
    images: [
      { src: '/images/examinations/tcm-observation-vitiligo.png', alt: 'Clinical observation of pigment changes on the hands' },
      { src: '/images/examinations/tcm-observation-forearm.png', alt: 'Observation of depigmentation on the forearm' },
    ],
  },
  {
    id: 'listening',
    num: '02',
    cn: '闻',
    title: 'Listening & Smelling',
    subtitle: 'Assessing Sound and Odor',
    body: "The practitioner listens to the patient's voice, breathing, and other sounds while observing relevant odors to identify functional patterns.",
    keywords: ['Voice', 'Breathing', 'Cough', 'Odor', 'Sounds'],
    hint: 'Ears + odor → voice, breathing, and scent cues',
    images: [
      { src: '/images/examinations/tcm-inquiry-talk.png', alt: 'Clinician listening and communicating with a patient' },
    ],
  },
  {
    id: 'inquiry',
    num: '03',
    cn: '问',
    title: 'Inquiry',
    subtitle: 'Understanding Symptoms and History',
    body: "The practitioner asks about symptoms, disease history, treatment history, sleep, diet, stress, and other daily factors to understand the patient's overall condition.",
    keywords: ['Symptoms', 'Medical History', 'Treatment History', 'Sleep', 'Diet', 'Lifestyle'],
    hint: 'Dialogue / clinician questions → symptoms, history, habits',
    images: [
      { src: '/images/examinations/tcm-inquiry-desk.png', alt: 'Clinician discussing findings with a patient at the desk' },
    ],
  },
  {
    id: 'palpation',
    num: '04',
    cn: '切',
    title: 'Palpation',
    subtitle: 'Assessing Through Touch',
    body: 'The practitioner examines the pulse and relevant areas of the body through touch to assess functional patterns and internal balance.',
    keywords: ['Pulse', 'Tenderness', 'Temperature', 'Texture', 'Body Response'],
    hint: 'Fingertip palpation at the wrist → pulse and body response',
    images: [
      { src: '/images/examinations/tcm-palpation-exam.png', alt: 'Hands-on examination during clinical assessment' },
      { src: '/images/examinations/tcm-observation-hands.png', alt: 'Palpation and close inspection of the hands' },
    ],
  },
] as const;

const nodeLayout = [
  { id: 'observation', top: '4%', left: '50%', transform: 'translateX(-50%)' },
  { id: 'listening', top: '50%', left: '96%', transform: 'translate(-100%, -50%)' },
  { id: 'inquiry', top: '96%', left: '50%', transform: 'translate(-50%, -100%)' },
  { id: 'palpation', top: '50%', left: '4%', transform: 'translateY(-50%)' },
] as const;

export default function TcmSyndromeDifferentiationPage() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  const activeMethod = methods.find((m) => m.id === active) ?? null;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          {/* Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              Examinations
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Traditional Chinese Medicine — Four Diagnostic Methods
            </h1>
            <p className="mt-5 text-lg text-navy-600 leading-relaxed">
              Observation · Listening &amp; Smelling · Inquiry · Palpation
            </p>
          </div>

          {/* Interactive hub */}
          <section className="mt-14 rounded-3xl border border-gold-100 bg-gradient-to-b from-gold-50/50 to-white px-6 py-10 lg:px-14 lg:py-16">
            {/* Mobile: compact center + 2×2 entries */}
            <div className="md:hidden">
              <div className="mx-auto mb-8 flex h-40 w-40 flex-col items-center justify-center rounded-full border border-gold-200 bg-white text-center px-4">
                <svg viewBox="0 0 120 140" className="w-14 h-16 text-gold-700" aria-hidden>
                  <ellipse cx="60" cy="28" rx="16" ry="18" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M36 58 C36 46 48 40 60 40 C72 40 84 46 84 58 L84 108 C84 118 74 124 60 124 C46 124 36 118 36 108 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path d="M36 70 L22 88" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M84 70 L98 88" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-gold-700 uppercase">
                  Four Diagnostics
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {methods.map((method) => (
                  <a
                    key={method.id}
                    href={`#${method.id}`}
                    className="rounded-2xl border border-gold-200 bg-white px-3 py-4 text-center"
                  >
                    <p className="text-[10px] tracking-[0.18em] text-gold-600 uppercase">
                      {method.num} · {method.cn}
                    </p>
                    <p className="mt-1 text-sm font-medium text-navy-900 leading-tight">{method.title}</p>
                  </a>
                ))}
              </div>
            </div>

            {/* Desktop: figure + four surrounding entries */}
            <div className="relative mx-auto hidden max-w-xl aspect-square md:block">
              <div className="absolute inset-[18%] rounded-full border border-gold-200/80" />
              <div className="absolute inset-[18%] rounded-full border border-dashed border-gold-300/70 animate-dash-flow" />

              <div className="absolute inset-[28%] rounded-full bg-white border border-gold-200 shadow-[0_0_0_8px_rgba(221,189,110,0.08)] flex flex-col items-center justify-center text-center px-4">
                <svg viewBox="0 0 120 140" className="w-20 h-24 text-gold-700" aria-hidden>
                  <ellipse cx="60" cy="28" rx="16" ry="18" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M36 58 C36 46 48 40 60 40 C72 40 84 46 84 58 L84 108 C84 118 74 124 60 124 C46 124 36 118 36 108 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path d="M36 70 L22 88" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M84 70 L98 88" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                  Four Diagnostics
                </p>
                {activeMethod ? (
                  <p className="mt-2 text-sm text-navy-600 leading-snug max-w-[14rem]">
                    {activeMethod.hint}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-navy-500">Hover a method to preview</p>
                )}
              </div>

              {nodeLayout.map((node) => {
                const method = methods.find((m) => m.id === node.id)!;
                const isActive = active === method.id;
                return (
                  <a
                    key={method.id}
                    href={`#${method.id}`}
                    onMouseEnter={() => setActive(method.id)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(method.id)}
                    onBlur={() => setActive(null)}
                    className={`absolute z-10 w-[7.5rem] rounded-2xl border px-3 py-3 text-center transition-all duration-300 ${
                      isActive
                        ? 'border-gold-500 bg-white shadow-md scale-105'
                        : 'border-gold-200 bg-white/90 hover:border-gold-400'
                    }`}
                    style={{ top: node.top, left: node.left, transform: node.transform }}
                  >
                    <p className="text-[10px] tracking-[0.18em] text-gold-600 uppercase">
                      {method.num} · {method.cn}
                    </p>
                    <p className="mt-1 text-sm font-medium text-navy-900 leading-tight">{method.title}</p>
                  </a>
                );
              })}
            </div>
          </section>

          {/* Four modules */}
          <div className="mt-20 space-y-16">
            {methods.map((method) => (
              <article
                key={method.id}
                id={method.id}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-start"
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.22em] text-gold-600 uppercase">
                    {method.num} · {method.cn}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-navy-900 tracking-tight">
                    {method.title}
                  </h2>
                  <p className="mt-2 text-base font-medium text-navy-700">{method.subtitle}</p>
                  <p className="mt-4 text-navy-600 leading-relaxed max-w-2xl">{method.body}</p>
                  <p className="mt-5 text-sm text-navy-500">
                    {method.keywords.join(' · ')}
                  </p>
                </div>

                <div
                  className={`grid gap-3 ${
                    method.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1 max-w-xs'
                  }`}
                >
                  {method.images.map((img) => (
                    <div
                      key={img.src}
                      className="overflow-hidden rounded-xl border border-navy-100 bg-softblue-50/30"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-36 object-cover object-center"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Summary */}
          <section className="mt-24 rounded-3xl border border-navy-100 bg-softblue-50/40 px-8 py-12 lg:px-14 text-center">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">
              A Comprehensive Diagnostic Approach
            </h2>
            <p className="mt-4 text-base font-medium text-navy-700">
              Observation + Listening &amp; Smelling + Inquiry + Palpation
            </p>
            <p className="mt-5 mx-auto max-w-2xl text-navy-600 leading-relaxed">
              By combining these four approaches, practitioners develop a more comprehensive
              understanding of the patient&apos;s overall condition and individual characteristics.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
