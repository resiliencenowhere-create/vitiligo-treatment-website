import { navigate } from '../lib/navigate';
import BloodAssessmentIllustration from './illustrations/BloodAssessmentIllustration';
import TcmIllustration from './illustrations/TcmIllustration';
import OpticalIllustration from './illustrations/OpticalIllustration';

const bloodItems = [
  'Lymphocyte Subsets',
  'Cytokines',
  'Immune Panel',
  'Trace Elements',
  'Ceruloplasmin',
  'Multi-gene Sequencing',
];

const tcmMethods = [
  { cn: '望', label: 'Observation' },
  { cn: '闻', label: 'Listening' },
  { cn: '问', label: 'Inquiry' },
  { cn: '切', label: 'Pulse Diagnosis' },
];

export default function ExaminationsSection() {
  return (
    <section id="examinations" className="py-28 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        {/* section header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
            01 — Examinations
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
            One complete diagnostic system.
          </h2>
          <p className="mt-5 text-navy-600 leading-relaxed">
            Three examination methods work as a connected whole — from blood and immune analysis,
            through traditional Chinese medicine differentiation, to optical skin imaging.
          </p>
        </div>

        {/* main composition */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-px bg-navy-100 rounded-3xl overflow-hidden border border-navy-100">
          {/* LEFT — Blood & Immune Assessment (hexagon) */}
          <div className="bg-white p-10 lg:p-14 flex flex-col">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-semibold tracking-widest text-softblue-600 uppercase">
                Blood & Immune
              </span>
              <span className="h-px flex-1 bg-navy-100" />
            </div>
            <h3 className="font-serif text-2xl text-navy-900 mb-4">Blood & Immune Assessment</h3>

            <div className="flex-1 flex items-center justify-center min-h-0">
              <BloodAssessmentIllustration
                className="w-full"
                onNodeClick={(id) => {
                  if (
                    id === 'lymphocyte-subsets' ||
                    id === 'cytokines' ||
                    id === 'immune-panel' ||
                    id === 'trace-elements' ||
                    id === 'ceruloplasmin' ||
                    id === 'multi-gene-sequencing'
                  ) {
                    navigate(`/examinations/blood-immune-assessment#${id}`);
                    return;
                  }
                  navigate('/examinations/blood-immune-assessment');
                }}
              />
            </div>

            <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3">
              {bloodItems.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-navy-700">
                  <span className="w-1.5 h-1.5 rotate-45 bg-softblue-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT — TCM Syndrome Differentiation (circle) */}
          <div className="bg-gradient-to-b from-gold-50/40 to-white p-10 lg:p-14 flex flex-col">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                Traditional Medicine
              </span>
              <span className="h-px flex-1 bg-gold-100" />
            </div>
            <h3 className="font-serif text-2xl text-navy-900 mb-4">TCM Syndrome Differentiation</h3>

            <div className="flex-1 flex items-center justify-center min-h-0">
              <TcmIllustration
                className="w-full"
                onNodeClick={(id) => {
                  navigate(`/examinations/tcm-syndrome-differentiation#${id}`);
                }}
              />
            </div>

            <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3">
              {tcmMethods.map((m) => (
                <li key={m.label} className="flex items-center gap-2.5 text-sm text-navy-700">
                  <span className="font-serif text-gold-600 text-base leading-none">{m.cn}</span>
                  {m.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* connecting bridge */}
        <div className="flex justify-center py-6">
          <div className="w-px h-10 bg-navy-200" />
        </div>

        {/* BOTTOM — Optical Examination (horizontal) */}
        <div className="bg-softblue-50/50 rounded-3xl border border-navy-100 p-10 lg:p-14">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs font-semibold tracking-widest text-softblue-600 uppercase">
              Optical Examination
            </span>
            <span className="h-px flex-1 bg-navy-100" />
          </div>
          <h3 className="font-serif text-2xl text-navy-900 mb-8">Optical Examination</h3>

          <div className="relative w-full">
            <OpticalIllustration className="w-full" />
            <a
              href="/examinations/optical-examination#woods-lamp"
              onClick={(e) => {
                e.preventDefault();
                navigate('/examinations/optical-examination#woods-lamp');
              }}
              className="absolute inset-y-0 left-0 w-1/2 cursor-pointer"
              aria-label="Open Wood's Lamp section"
            />
            <a
              href="/examinations/optical-examination#dermoscopy"
              onClick={(e) => {
                e.preventDefault();
                navigate('/examinations/optical-examination#dermoscopy');
              }}
              className="absolute inset-y-0 right-0 w-1/2 cursor-pointer"
              aria-label="Open Dermoscopy section"
            />
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-10 text-sm text-navy-600">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-softblue-300" />
              Wood&apos;s Lamp — UV pigment mapping
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-gold-200" />
              Dermoscopy — surface micro-structure
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
