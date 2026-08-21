import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { scrollToHash } from '../lib/navigate';

const highlights = [
  { title: 'Immune Assessment', desc: 'Reflects immune function and status.' },
  { title: 'Cellular Composition', desc: 'Quantifies major lymphocyte subsets.' },
  { title: 'Functional Status', desc: 'Helps identify immune imbalance.' },
];

const subsets = [
  {
    tag: 'T',
    title: 'T Cells',
    subtitle: 'Cell-Mediated Immunity',
    body: "T cells play a central role in cell-mediated immunity. They help regulate immune responses and coordinate the body's defense against abnormal or infected cells.",
  },
  {
    tag: 'B',
    title: 'B Cells',
    subtitle: 'Humoral Immunity',
    body: 'B cells are responsible for antibody-mediated immunity. They produce antibodies and contribute to immune recognition and long-term immune responses.',
  },
  {
    tag: 'NK',
    title: 'NK Cells',
    subtitle: 'Innate Immune Defense',
    body: 'Natural killer (NK) cells are an important part of innate immunity. They recognize and eliminate certain abnormal or infected cells without prior sensitization.',
  },
  {
    tag: 'CD4+',
    title: 'CD4+ T Cells',
    subtitle: 'Immune Regulation',
    body: 'CD4+ T cells help coordinate immune responses by regulating the activity of other immune cells and supporting effective immune communication.',
  },
  {
    tag: 'CD8+',
    title: 'CD8+ T Cells',
    subtitle: 'Cytotoxic Immune Function',
    body: 'CD8+ T cells can directly target and eliminate infected or abnormal cells. They are an important component of cellular immune defense.',
  },
];

const keywords = ['Immune Composition', 'Immune Regulation', 'Immune Balance'];

const cytokineAssess = [
  {
    title: 'Immune Activation',
    body: 'Evaluates the activity of immune signaling and immune-cell responses.',
  },
  {
    title: 'Inflammatory Activity',
    body: 'Helps identify patterns associated with inflammatory responses.',
  },
  {
    title: 'Immune Regulation',
    body: 'Provides information about the balance between different immune signals.',
  },
  {
    title: 'Disease Activity',
    body: 'May provide supportive information for assessing disease status and treatment response.',
  },
];

const cytokineGroups = [
  {
    title: 'Interleukins (ILs)',
    body: 'Regulate immune-cell communication, activation, proliferation, and differentiation.',
    examples: 'IL-2, IL-4, IL-6, IL-10, IL-17',
  },
  {
    title: 'Interferons (IFNs)',
    body: 'Participate in antiviral defense and regulation of immune responses.',
    examples: 'IFN-α, IFN-β, IFN-γ',
  },
  {
    title: 'Tumor Necrosis Factors (TNFs)',
    body: 'Important mediators of inflammation and immune regulation.',
    examples: 'TNF-α, TNF-β',
  },
  {
    title: 'Chemokines',
    body: 'Guide the migration and recruitment of immune cells to specific tissues.',
    examples: 'CXCL8, CCL2, CXCL10',
  },
  {
    title: 'Growth Factors',
    body: 'Support cell growth, survival, tissue repair, and regeneration.',
    examples: 'TGF-β, GM-CSF, VEGF',
  },
];

const cytokineWhy = [
  { action: 'Assess', detail: 'Immune activity' },
  { action: 'Identify', detail: 'Inflammatory patterns' },
  { action: 'Monitor', detail: 'Treatment response' },
  { action: 'Support', detail: 'Personalized treatment planning' },
];

const testingSteps = [
  'Blood Sample',
  'Cytokine Detection',
  'Laboratory Analysis',
  'Result Interpretation',
  'Clinical Assessment',
];

const vitiligoFlow = ['Immune Signaling', 'Inflammatory Regulation', 'Melanocyte Environment'];

const immuneAssess = [
  {
    title: 'Immune Cells',
    body: 'Evaluates the status and distribution of immune cells.',
  },
  {
    title: 'Immune Factors',
    body: 'Assesses key factors involved in immune responses.',
  },
  {
    title: 'Immune Balance',
    body: 'Helps identify potential immune imbalance.',
  },
  {
    title: 'Overall Immunity',
    body: 'Provides a comprehensive reference for immune function.',
  },
];

const immuneIndicators = [
  {
    num: '01',
    title: 'Immunoglobulin A (IgA)',
    subtitle: 'Mucosal Immunity',
    body: 'Evaluates IgA levels, an important component of mucosal immune defense.',
  },
  {
    num: '02',
    title: 'Immunoglobulin G (IgG)',
    subtitle: 'Systemic Immunity',
    body: "Reflects systemic immune status and the body's immune response.",
  },
  {
    num: '03',
    title: 'Immunoglobulin M (IgM)',
    subtitle: 'Early Immune Response',
    body: "Provides information about the body's initial immune response.",
  },
  {
    num: '04',
    title: 'Complement C3 (C3)',
    subtitle: 'Complement System',
    body: 'Assesses an important component of the complement system involved in immune defense and inflammation.',
  },
  {
    num: '05',
    title: 'Complement C4 (C4)',
    subtitle: 'Complement Regulation',
    body: 'Works with C3 in immune regulation and inflammatory responses.',
  },
];

const traceAssess = [
  {
    title: 'Essential Nutrients',
    body: 'Evaluates key trace elements required for normal physiological function.',
  },
  {
    title: 'Metabolic Function',
    body: 'Provides information related to enzyme activity and metabolic processes.',
  },
  {
    title: 'Immune Support',
    body: 'Assesses elements involved in maintaining normal immune function.',
  },
  {
    title: 'Nutritional Balance',
    body: 'Helps identify potential deficiencies or excessive levels.',
  },
];

const traceElements = [
  {
    num: '01',
    title: 'Zinc (Zn)',
    subtitle: 'Immune & Cellular Function',
    body: 'Supports immune function, wound healing, and protein synthesis.',
  },
  {
    num: '02',
    title: 'Iron (Fe)',
    subtitle: 'Oxygen & Energy Metabolism',
    body: 'Essential for oxygen transport, energy metabolism, and cellular function.',
  },
  {
    num: '03',
    title: 'Selenium (Se)',
    subtitle: 'Antioxidant Protection',
    body: 'Contributes to antioxidant defense and helps protect cells from oxidative stress.',
  },
  {
    num: '04',
    title: 'Copper (Cu)',
    subtitle: 'Enzyme & Metabolic Function',
    body: 'Involved in enzyme activity, energy metabolism, connective tissue formation, and immune function.',
  },
  {
    num: '05',
    title: 'Calcium (Ca)',
    subtitle: 'Bone & Muscle Function',
    body: 'Essential for bone health, muscle contraction, and nerve function.',
  },
  {
    num: '06',
    title: 'Magnesium (Mg)',
    subtitle: 'Energy & Neuromuscular Function',
    body: 'Supports energy metabolism, muscle and nerve function, and electrolyte balance.',
  },
];

const ceruloplasminAssess = [
  {
    title: 'Copper Transport',
    body: "Evaluates the body's ability to transport copper through the bloodstream.",
  },
  {
    title: 'Copper Metabolism',
    body: 'Provides information about copper utilization and metabolic balance.',
  },
  {
    title: 'Iron Metabolism',
    body: 'Ceruloplasmin is involved in iron mobilization and contributes to normal iron metabolism.',
  },
  {
    title: 'Antioxidant Defense',
    body: "As a copper-containing protein, ceruloplasmin also contributes to the body's antioxidant defense system.",
  },
];

const ceruloplasminWhy = [
  {
    title: 'Copper Balance',
    body: 'Helps identify potential abnormalities in copper metabolism.',
  },
  {
    title: 'Nutritional Assessment',
    body: 'Can provide additional information when evaluating micronutrient status.',
  },
  {
    title: 'Metabolic Evaluation',
    body: 'Used together with other laboratory indicators to provide a more comprehensive assessment.',
  },
];

const ceruloplasminFlow = [
  'Ceruloplasmin',
  'Copper Transport',
  'Metabolic Balance',
  'Physiological Function',
];

const multiGeneValues = [
  {
    title: 'Comprehensive Gene Analysis',
    body: 'Analyze multiple gene variations related to vitiligo.',
  },
  {
    title: 'Identify Genetic Risk Factors',
    body: 'Explore genetic characteristics associated with immune regulation and disease susceptibility.',
  },
  {
    title: 'Support Personalized Treatment',
    body: 'Provide genetic insights to support individualized treatment planning.',
  },
  {
    title: 'Improve Treatment Outcomes',
    body: 'Help clinicians develop more targeted treatment strategies.',
  },
];

const multiGeneSteps = [
  {
    title: 'Sample Collection',
    body: 'Blood sample collection for DNA extraction.',
  },
  {
    title: 'DNA Sequencing',
    body: 'Analyze multiple genes simultaneously using high-throughput sequencing technology.',
  },
  {
    title: 'Data Analysis',
    body: 'Identify relevant genetic variations through bioinformatic analysis.',
  },
  {
    title: 'Clinical Interpretation',
    body: 'Interpret genetic findings to support personalized clinical assessment.',
  },
];

export default function BloodImmuneAssessmentPage() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const run = () => scrollToHash(hash);
    const t1 = window.setTimeout(run, 80);
    const t2 = window.setTimeout(run, 450);

    const section = document.querySelector(hash);
    const img = section?.querySelector<HTMLImageElement>('[data-section-hero] img');
    const onImg = () => run();
    if (img && !img.complete) {
      img.addEventListener('load', onImg, { once: true });
    }

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      img?.removeEventListener('load', onImg);
    };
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
              Blood &amp; Immune Assessment
            </h1>
            <p className="mt-5 text-navy-600 leading-relaxed">
              Laboratory evaluation of immune composition, inflammatory markers, and related
              indicators to support individualized clinical assessment.
            </p>
          </div>

          {/* Lymphocyte Subsets */}
          <section id="lymphocyte-subsets" className="mt-16">
            <div data-section-hero>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-softblue-600 uppercase">
                01 Blood &amp; Immune Assessment
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl text-navy-900 tracking-tight">
                Lymphocyte Subsets
              </h2>
              <p className="mt-3 text-base font-medium text-softblue-700">
                Evaluate the Composition and Functional Status of Immune Cells
              </p>
              <p className="mt-5 text-navy-600 leading-relaxed">
                Lymphocyte subset analysis provides detailed information on the proportions of
                major lymphocyte populations, reflecting the balance and functional state of the
                immune system.
              </p>

              <ul className="mt-8 space-y-4">
                {highlights.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-softblue-400 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-navy-900">{item.title}</p>
                      <p className="text-sm text-navy-600">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-navy-100 bg-softblue-50/30">
              <img
                src="/images/examinations/lymphocyte-subsets.png"
                alt="Lymphocyte subsets assessment visual with blood sample and immune cell overview"
                className="w-full h-auto object-contain"
                loading="eager"
              />
            </div>
            </div>

            <div className="mt-16">
              <h3 className="text-center font-serif text-2xl text-navy-900 tracking-tight">
                Major Lymphocyte Subsets
              </h3>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {subsets.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-navy-100 bg-white px-4 py-5"
                  >
                    <span className="inline-flex items-center justify-center min-w-10 h-8 px-2 rounded-full bg-softblue-50 text-xs font-semibold tracking-wide text-softblue-700">
                      {item.tag}
                    </span>
                    <h4 className="mt-4 text-base font-medium text-navy-900">{item.title}</h4>
                    <p className="mt-1 text-xs font-medium tracking-wide text-softblue-700 uppercase">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-14 rounded-2xl border border-navy-100 bg-softblue-50/50 px-6 py-8 lg:px-10 lg:py-10">
              <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                Why Analyze Lymphocyte Subsets?
              </h3>
              <p className="mt-4 max-w-3xl text-navy-600 leading-relaxed">
                Lymphocyte subset analysis provides a detailed view of immune-cell composition and
                distribution. By evaluating major lymphocyte populations, clinicians can better
                understand immune status and identify potential immune imbalances.
              </p>
              <p className="mt-5 text-sm font-medium text-navy-700">
                {keywords.join(' · ')}
              </p>
              <p className="mt-6 max-w-3xl text-navy-600 leading-relaxed">
                In vitiligo assessment, lymphocyte subset analysis may provide additional
                information about the patient&apos;s immune status and support a more individualized
                clinical evaluation.
              </p>
            </div>
          </section>

          {/* Cytokines */}
          <section id="cytokines" className="mt-24 border-t border-navy-100 pt-20">
            {/* 01 Title */}
            <div data-section-hero>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-softblue-600 uppercase">
                02 Blood &amp; Immune Assessment
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl text-navy-900 tracking-tight">
                Cytokines
              </h2>
              <p className="mt-3 text-base font-medium tracking-wide text-softblue-700 uppercase">
                Detecting Immune Signaling Molecules
              </p>
              <p className="mt-5 text-navy-600 leading-relaxed">
                Evaluating Cytokine Levels to Assess Immune Activity, Inflammation, and Immune
                Balance
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-navy-100 bg-softblue-50/30">
              <img
                src="/images/examinations/cytokines.png"
                alt="Cytokine signaling overview between immune cells"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
            </div>

            {/* 02 What Are Cytokines */}
            <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div>
                <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                  What Are Cytokines?
                </h3>
                <p className="mt-4 text-navy-600 leading-relaxed">
                  Cytokines are small signaling proteins produced by immune and other cells. They act
                  as messengers between cells, helping regulate immune activation, inflammation, cell
                  communication, and tissue responses.
                </p>
              </div>
              <div className="rounded-2xl border border-navy-100 bg-softblue-50/40 px-6 py-7">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-center">
                  {['Immune Cells', 'Release Cytokines', 'Target Immune Cells'].map((label, i) => (
                    <div key={label} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-3 flex-1">
                      <div className="w-full rounded-xl bg-white border border-navy-100 px-3 py-4">
                        <p className="text-sm font-medium text-navy-800">{label}</p>
                      </div>
                      {i < 2 && (
                        <span className="text-softblue-500 text-lg sm:rotate-0 rotate-90" aria-hidden>
                          →
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-center text-xs tracking-[0.18em] text-navy-400 uppercase">
                  Signal Transmission
                </p>
              </div>
            </div>

            {/* 03 What Does Cytokine Testing Assess */}
            <div className="mt-16">
              <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                What Does Cytokine Testing Assess?
              </h3>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {cytokineAssess.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-navy-100 bg-white px-5 py-6"
                  >
                    <h4 className="text-base font-medium text-navy-900">{item.title}</h4>
                    <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* 04 Common Cytokine Groups */}
            <div className="mt-16">
              <h3 className="text-center font-serif text-2xl text-navy-900 tracking-tight">
                Common Cytokine Groups
              </h3>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {cytokineGroups.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-navy-100 bg-white px-4 py-5"
                  >
                    <h4 className="text-base font-medium text-navy-900 leading-snug">{item.title}</h4>
                    <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.body}</p>
                    <p className="mt-4 text-xs font-medium text-softblue-700 leading-relaxed">
                      Examples: {item.examples}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* 05 Why Test */}
            <div className="mt-16 rounded-2xl border border-navy-100 bg-softblue-50/50 px-6 py-8 lg:px-10 lg:py-10">
              <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                Why Test Cytokine Levels?
              </h3>
              <p className="mt-4 max-w-3xl text-navy-600 leading-relaxed">
                Cytokine testing provides a snapshot of immune signaling activity and inflammatory
                status. It may help clinicians better understand immune imbalance and provide
                additional information for treatment planning and monitoring.
              </p>
              <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
                {cytokineWhy.map((item) => (
                  <div key={item.action} className="rounded-xl bg-white border border-navy-100 px-4 py-5">
                    <p className="text-xs font-semibold tracking-[0.18em] text-softblue-600 uppercase">
                      {item.action}
                    </p>
                    <p className="mt-2 text-sm font-medium text-navy-800">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 06 Testing Process */}
            <div className="mt-16">
              <h3 className="font-serif text-2xl text-navy-900 tracking-tight">Testing Process</h3>
              <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-2">
                {testingSteps.map((step, i) => (
                  <div key={step} className="flex flex-col md:flex-row items-center gap-3 md:gap-2 flex-1">
                    <div className="w-full rounded-xl border border-navy-100 bg-white px-4 py-4 text-center">
                      <p className="text-xs text-softblue-600 font-semibold tracking-wide">
                        {String(i + 1).padStart(2, '0')}
                      </p>
                      <p className="mt-1 text-sm font-medium text-navy-800">{step}</p>
                    </div>
                    {i < testingSteps.length - 1 && (
                      <span className="text-softblue-400 md:rotate-0 rotate-90" aria-hidden>
                        ↓
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <p className="mt-5 text-center text-sm text-navy-500">
                Blood Tube → Analyzer → Data Chart → Doctor
              </p>
            </div>

            {/* 07 Relevance to Vitiligo */}
            <div className="mt-16 rounded-2xl border border-navy-100 bg-white px-6 py-8 lg:px-10 lg:py-10">
              <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                Cytokines &amp; Vitiligo
              </h3>
              <p className="mt-4 max-w-3xl text-navy-600 leading-relaxed">
                Vitiligo involves complex interactions between melanocytes and the immune system.
                Cytokines participate in immune-cell communication and inflammatory signaling, and
                changes in cytokine profiles may provide supportive information about immune activity
                associated with the disease.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-center gap-3 sm:gap-4">
                {vitiligoFlow.map((label, i) => (
                  <div key={label} className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                    <span className="rounded-full border border-softblue-200 bg-softblue-50 px-5 py-2.5 text-sm font-medium text-navy-800">
                      {label}
                    </span>
                    {i < vitiligoFlow.length - 1 && (
                      <span className="text-softblue-400 sm:rotate-0 rotate-90" aria-hidden>
                        ↓
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 08 Disclaimer */}
            <div className="mt-12 border-t border-navy-100 pt-8">
              <h3 className="text-sm font-semibold tracking-[0.18em] text-navy-400 uppercase">
                Clinical Interpretation
              </h3>
              <p className="mt-3 max-w-3xl text-sm text-navy-500 leading-relaxed">
                Cytokine levels may vary with individual condition, disease activity, medications,
                and other factors. Results should be interpreted by qualified clinicians together
                with other clinical findings and laboratory assessments.
              </p>
            </div>
          </section>

          {/* Immune Panel */}
          <section id="immune-panel" className="mt-24 border-t border-navy-100 pt-20">
            <div data-section-hero>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-softblue-600 uppercase">
                03 Blood &amp; Immune Assessment
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl text-navy-900 tracking-tight">
                Immune Panel
              </h2>
              <p className="mt-3 text-base font-medium text-softblue-700">
                Comprehensive Evaluation of Immune Function
              </p>
              <p className="mt-5 text-navy-600 leading-relaxed">
                A five-item assessment of key immune indicators to evaluate immune status, immune
                balance, and potential abnormalities.
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-navy-100 bg-softblue-50/30">
              <img
                src="/images/examinations/immune-panel.png"
                alt="Immune panel comprehensive evaluation of immune function"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                What Does It Assess?
              </h3>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {immuneAssess.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-navy-100 bg-white px-5 py-6"
                  >
                    <h4 className="text-base font-medium text-navy-900">{item.title}</h4>
                    <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-16">
              <h3 className="text-center font-serif text-2xl text-navy-900 tracking-tight">
                The 5 Key Immune Indicators
              </h3>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {immuneIndicators.map((item) => (
                  <article
                    key={item.num}
                    className="rounded-2xl border border-navy-100 bg-white px-4 py-5"
                  >
                    <p className="text-xs font-semibold tracking-[0.16em] text-softblue-600 uppercase">
                      {item.num} — {item.title}
                    </p>
                    <h4 className="mt-3 text-base font-medium text-navy-900">{item.subtitle}</h4>
                    <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Trace Elements */}
          <section id="trace-elements" className="mt-24 border-t border-navy-100 pt-20">
            <div data-section-hero>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-softblue-600 uppercase">
                04 Blood &amp; Immune Assessment
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl text-navy-900 tracking-tight">
                Trace Elements
              </h2>
              <p className="mt-3 text-base font-medium text-softblue-700">
                Detecting Essential Trace Element Levels
              </p>
              <p className="mt-5 text-navy-600 leading-relaxed">
                Essential trace elements are micronutrients required in small amounts for normal
                physiological functions. Testing helps evaluate trace element status and identify
                potential deficiencies or imbalances that may affect metabolism, immunity, and overall
                health.
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-navy-100 bg-softblue-50/30">
              <img
                src="/images/examinations/trace-elements.png"
                alt="Trace elements assessment of essential micronutrient levels"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                What Does It Assess?
              </h3>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {traceAssess.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-navy-100 bg-white px-5 py-6"
                  >
                    <h4 className="text-base font-medium text-navy-900">{item.title}</h4>
                    <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-16">
              <h3 className="text-center font-serif text-2xl text-navy-900 tracking-tight">
                Key Trace Elements
              </h3>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {traceElements.map((item) => (
                  <article
                    key={item.num}
                    className="rounded-2xl border border-navy-100 bg-white px-5 py-6"
                  >
                    <p className="text-xs font-semibold tracking-[0.16em] text-softblue-600 uppercase">
                      {item.num} {item.title}
                    </p>
                    <h4 className="mt-3 text-base font-medium text-navy-900">{item.subtitle}</h4>
                    <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Ceruloplasmin */}
          <section id="ceruloplasmin" className="mt-24 border-t border-navy-100 pt-20">
            <div data-section-hero>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-softblue-600 uppercase">
                05 Blood &amp; Immune Assessment
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl text-navy-900 tracking-tight">
                Ceruloplasmin
              </h2>
              <p className="mt-3 text-base font-medium text-softblue-700">
                Assessing Copper Metabolism
              </p>
              <p className="mt-5 text-navy-600 leading-relaxed">
                Ceruloplasmin is the major copper-carrying protein in the blood. Its level provides
                important information about copper transport and metabolism and may support the
                assessment of nutritional and metabolic status.
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-navy-100 bg-softblue-50/30">
              <img
                src="/images/examinations/ceruloplasmin.png"
                alt="Ceruloplasmin assessment of copper metabolism function"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                What Does It Assess?
              </h3>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {ceruloplasminAssess.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-navy-100 bg-white px-5 py-6"
                  >
                    <h4 className="text-base font-medium text-navy-900">{item.title}</h4>
                    <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                Why Is It Important?
              </h3>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                {ceruloplasminWhy.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-navy-100 bg-white px-5 py-6"
                  >
                    <h4 className="text-base font-medium text-navy-900">{item.title}</h4>
                    <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-14 rounded-2xl border border-navy-100 bg-softblue-50/50 px-6 py-8 lg:px-10">
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-center gap-3 sm:gap-2">
                {ceruloplasminFlow.map((label, i) => (
                  <div key={label} className="flex flex-col sm:flex-row items-center gap-3 sm:gap-2">
                    <span className="rounded-full border border-softblue-200 bg-white px-4 py-2 text-sm font-medium text-navy-800 text-center">
                      {label}
                    </span>
                    {i < ceruloplasminFlow.length - 1 && (
                      <span className="text-softblue-400 sm:rotate-0 rotate-90" aria-hidden>
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Multi-Gene Sequencing */}
          <section id="multi-gene-sequencing" className="mt-24 border-t border-navy-100 pt-20">
            <div data-section-hero>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-softblue-600 uppercase">
                06 Blood &amp; Immune Assessment
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl text-navy-900 tracking-tight">
                Multi-Gene Sequencing
              </h2>
              <p className="mt-3 text-base font-medium text-softblue-700">
                Analyzing Genetic Factors, Guiding Precision Treatment
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-navy-100 bg-softblue-50/30">
              <img
                src="/images/examinations/multi-gene-sequencing.png"
                alt="Multi-gene sequencing for genetic factor analysis and precision treatment"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
            </div>

            <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
              <div>
                <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                  Core Value
                </h3>
                <div className="mt-6 space-y-4">
                  {multiGeneValues.map((item) => (
                    <article
                      key={item.title}
                      className="rounded-2xl border border-navy-100 bg-white px-5 py-5"
                    >
                      <h4 className="text-base font-medium text-navy-900">{item.title}</h4>
                      <p className="mt-2 text-sm text-navy-600 leading-relaxed">{item.body}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                  How It Works
                </h3>
                <div className="mt-6 space-y-4">
                  {multiGeneSteps.map((item, i) => (
                    <article
                      key={item.title}
                      className="rounded-2xl border border-navy-100 bg-white px-5 py-5"
                    >
                      <p className="text-xs font-semibold tracking-[0.16em] text-softblue-600 uppercase">
                        Step {String(i + 1).padStart(2, '0')}
                      </p>
                      <h4 className="mt-2 text-base font-medium text-navy-900">{item.title}</h4>
                      <p className="mt-2 text-sm text-navy-600 leading-relaxed">{item.body}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-14 rounded-2xl border border-navy-100 bg-softblue-50/50 px-6 py-8 lg:px-10 lg:py-10">
              <h3 className="font-serif text-2xl text-navy-900 tracking-tight">
                Why It Matters
              </h3>
              <p className="mt-4 max-w-3xl text-navy-600 leading-relaxed">
                Genetic factors may influence immune function, inflammation, pigment cell
                stability, and treatment response.
              </p>
              <p className="mt-4 max-w-3xl text-navy-600 leading-relaxed">
                Multi-gene sequencing provides a broader view of individual genetic
                characteristics, helping clinicians better understand potential genetic factors and
                support more personalized treatment planning.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
