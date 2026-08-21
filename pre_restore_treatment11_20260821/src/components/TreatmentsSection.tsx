import { useEffect, useRef, useState } from 'react';
import { treatmentCategories } from './treatmentsData';
import { TreatmentIllustrationImage } from './illustrations';
import { navigate } from '../lib/navigate';

function TreatmentBlock({
  index,
  name,
  image,
  href,
}: {
  index: number;
  name: string;
  image?: string;
  href?: string;
}) {
  const illustration = image ? (
    <TreatmentIllustrationImage src={image} alt={name} />
  ) : (
    <div className="relative aspect-[16/7] w-full rounded-2xl border border-navy-100 bg-gradient-to-br from-softblue-50 to-white overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-navy-300">
          <div className="w-10 h-10 rounded-full border border-navy-200 flex items-center justify-center">
            <span className="block w-4 h-4 border border-navy-200" />
          </div>
          <span className="text-xs tracking-widest uppercase">Medical illustration</span>
        </div>
      </div>
    </div>
  );

  return (
    <article className="group">
      <div className="flex items-baseline gap-4">
        <span className="font-serif text-sm text-softblue-400 tabular-nums">
          {String(index).padStart(2, '0')}
        </span>
        <h4 className="text-lg font-medium text-navy-800 tracking-tight">{name}</h4>
      </div>

      <div className="mt-5 ml-9">
        {href ? (
          <a
            href={href}
            onClick={(e) => {
              e.preventDefault();
              navigate(href);
            }}
            className="block cursor-pointer transition-opacity hover:opacity-90"
            aria-label={`Open details for ${name}`}
          >
            {illustration}
          </a>
        ) : (
          illustration
        )}
      </div>
    </article>
  );
}

function CategorySection({
  category,
}: {
  category: (typeof treatmentCategories)[number];
}) {
  return (
    <section
      id={`treatment-${category.id}`}
      data-category={category.id}
      className="scroll-mt-24"
    >
      {/* category header */}
      <header className="mb-12">
        <div className="flex items-baseline gap-4">
          <span className="font-serif text-sm text-gold-500 tracking-widest">{category.index}</span>
          <h3 className="font-serif text-2xl md:text-3xl text-navy-900 tracking-tight">
            {category.title}
          </h3>
        </div>
        <p className="mt-4 text-navy-600 leading-relaxed max-w-2xl">{category.description}</p>
        <div className="mt-6 h-px w-full bg-navy-100" />
      </header>

      {/* treatment blocks */}
      <div className="space-y-12">
        {category.blocks.map((block, i) => (
          <TreatmentBlock
            key={block.name}
            index={i + 1}
            name={block.name}
            image={block.image}
            href={block.href}
          />
        ))}
      </div>
    </section>
  );
}

export default function TreatmentsSection() {
  const [activeId, setActiveId] = useState(treatmentCategories[0].id);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const sections = treatmentCategories
      .map((c) => document.getElementById(`treatment-${c.id}`))
      .filter((el): el is HTMLElement => el !== null);

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-category');
          if (id) setActiveId(id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((s) => observerRef.current?.observe(s));
    return () => observerRef.current?.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(`treatment-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="treatments" className="py-28 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        {/* section header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
            02 — Treatments
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
            Six treatment systems, one care pathway.
          </h2>
          <p className="mt-5 text-navy-600 leading-relaxed">
            Each category is a complete discipline. Together they form an integrated pathway —
            selected and sequenced for the individual patient.
          </p>
        </div>

        {/* two-column layout */}
        <div className="flex gap-12">
          {/* LEFT — sticky sidebar */}
          <aside className="hidden lg:block w-48 flex-shrink-0">
            <div className="sticky top-24">
              <p className="text-xs font-semibold tracking-[0.2em] text-navy-400 uppercase mb-6">
                Treatments
              </p>
              <nav className="space-y-1">
                {treatmentCategories.map((c) => {
                  const active = activeId === c.id;
                  return (
                    <a
                      key={c.id}
                      href={`#treatment-${c.id}`}
                      onClick={(e) => handleNavClick(e, c.id)}
                      className="relative flex items-center gap-3 py-2.5 pl-4 pr-2 group"
                    >
                      {/* active accent line */}
                      <span
                        className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-px transition-all duration-300 ${
                          active ? 'bg-softblue-500' : 'bg-transparent'
                        }`}
                      />
                      <span
                        className={`font-serif text-xs tabular-nums transition-colors ${
                          active ? 'text-softblue-500' : 'text-navy-300'
                        }`}
                      >
                        {c.index}
                      </span>
                      <span
                        className={`text-sm leading-tight transition-colors ${
                          active
                            ? 'text-navy-900 font-medium'
                            : 'text-navy-500 group-hover:text-navy-700'
                        }`}
                      >
                        {c.title}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* RIGHT — long scrolling content */}
          <div className="flex-1 min-w-0 space-y-24">
            {treatmentCategories.map((category) => (
              <CategorySection key={category.id} category={category} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
