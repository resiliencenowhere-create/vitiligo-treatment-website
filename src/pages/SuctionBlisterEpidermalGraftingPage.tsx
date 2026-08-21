import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    title: 'Autologous',
    description: "Uses the patient's own epidermal tissue.",
  },
  {
    title: 'Minimally Invasive',
    description: 'Suction is used to create an epidermal blister at the donor site.',
  },
  {
    title: 'Repigmentation',
    description: 'Melanocyte-containing epidermal grafts are transferred to depigmented areas.',
  },
];

const processSteps = [
  {
    title: 'Donor Site',
    description: 'Healthy skin is selected as the donor area.',
  },
  {
    title: 'Blister Formation',
    description: 'Controlled suction separates the epidermis from deeper skin layers.',
  },
  {
    title: 'Epidermal Harvest',
    description: 'The epidermal graft is carefully collected.',
  },
  {
    title: 'Graft Placement',
    description: 'The prepared graft is transferred to the vitiligo lesion.',
  },
  {
    title: 'Healing & Repigmentation',
    description: 'The graft is secured while repigmentation develops gradually.',
  },
];

function SkinConceptIllustration() {
  return (
    <svg viewBox="0 0 320 240" className="w-full h-auto" role="img" aria-label="Autologous epidermal grafting concept">
      <defs>
        <linearGradient id="skinTone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3d7c4" />
          <stop offset="55%" stopColor="#e8b89a" />
          <stop offset="100%" stopColor="#d9a07f" />
        </linearGradient>
      </defs>

      {/* skin block */}
      <rect x="28" y="40" width="180" height="150" rx="14" fill="url(#skinTone)" stroke="#c08f7a" strokeWidth="1.2" />
      <path d="M28 90 H208" stroke="#d7b29b" strokeWidth="1" />
      <path d="M28 130 H208" stroke="#d7b29b" strokeWidth="1" />
      <text x="36" y="68" className="fill-navy-600" style={{ fontSize: '10px' }}>
        Epidermis
      </text>
      <text x="36" y="116" className="fill-navy-600" style={{ fontSize: '10px' }}>
        Dermis
      </text>

      {/* vitiligo patch */}
      <ellipse cx="150" cy="70" rx="28" ry="16" fill="#f8f5f1" stroke="#c9dff2" strokeWidth="1.2" />
      <text x="130" y="56" className="fill-softblue-600" style={{ fontSize: '9px', fontWeight: 600 }}>
        Vitiligo
      </text>

      {/* graft transfer */}
      <ellipse cx="250" cy="70" rx="26" ry="14" fill="#f5ecd2" stroke="#c08f2e" strokeWidth="1.3" />
      <text x="232" y="52" className="fill-gold-700" style={{ fontSize: '9px', fontWeight: 600 }}>
        Graft
      </text>
      <path d="M224 70 H186" stroke="#74a8d8" strokeWidth="1.6" markerEnd="url(#arrow)" />
      <polygon points="186,66 176,70 186,74" fill="#74a8d8" />

      {/* melanocyte dots on graft */}
      <circle cx="242" cy="68" r="2.2" fill="#8b5a2b" />
      <circle cx="252" cy="72" r="2" fill="#8b5a2b" />
      <circle cx="258" cy="66" r="1.8" fill="#8b5a2b" />

      <text x="28" y="220" className="fill-navy-500" style={{ fontSize: '11px' }}>
        Autologous epidermis → depigmented area
      </text>
    </svg>
  );
}

export default function SuctionBlisterEpidermalGraftingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              01 — Surgical Treatment
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Suction Blister Epidermal Transplantation
            </h1>
          </div>

          {/* Core concept */}
          <section className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center rounded-2xl border border-navy-100 bg-softblue-50/30 p-6 md:p-10">
            <div className="rounded-xl bg-white border border-navy-100 p-4">
              <SkinConceptIllustration />
            </div>
            <div>
              <h2 className="font-serif text-2xl text-navy-900 tracking-tight">
                Autologous Epidermal Transplantation
              </h2>
              <p className="mt-4 text-navy-600 leading-relaxed">
                Suction blister epidermal grafting is a minimally invasive surgical approach that uses
                the patient&apos;s own epidermal tissue to restore pigmentation in stable vitiligo
                lesions.
              </p>
            </div>
          </section>

          {/* Features */}
          <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-navy-100 bg-white px-5 py-6"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-softblue-600 uppercase">
                  {item.title}
                </p>
                <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.description}</p>
              </article>
            ))}
          </section>

          {/* Process image + steps */}
          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Treatment Process</h2>

            <div className="mt-8 rounded-2xl border border-navy-100 bg-white overflow-hidden">
              <img
                src="/images/treatments/suction-blister-epidermal-grafting.png"
                alt="Suction blister epidermal grafting treatment process"
                className="w-full h-auto object-contain"
                loading="eager"
              />
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {processSteps.map((step, i) => (
                <div key={step.title} className="relative px-1 py-2">
                  <span className="font-serif text-sm text-softblue-400 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 text-base font-medium text-navy-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-navy-600 leading-relaxed">{step.description}</p>
                  {i < processSteps.length - 1 && (
                    <span className="hidden lg:block absolute -right-2 top-8 text-navy-300 text-sm">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16 rounded-2xl border border-softblue-200 bg-softblue-50/70 px-6 py-8 md:px-8">
            <h2 className="text-base font-semibold text-navy-900">Clinical Consideration</h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed max-w-3xl">
              Suction blister epidermal grafting is generally considered for selected patients with
              stable, localized vitiligo. Patient selection and surgical planning should be determined
              by a qualified physician.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
