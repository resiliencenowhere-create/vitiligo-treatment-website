import { useEffect, useState, type MouseEvent } from 'react';
import { navigate } from '../lib/navigate';

const links = [
  { label: 'Examinations', href: '/#examinations' },
  { label: 'Treatments', href: '/#treatments' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

function goHome(e: MouseEvent) {
  e.preventDefault();
  navigate('/');
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-navy-100' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 h-20 flex items-center justify-between">
        <a href="/" onClick={goHome} className="flex items-center py-2">
          <img
            src="/assets/images/微信图片_20260716135707_782_21.png"
            alt="Beijing Guodan Hospital — Tertiary Dermatology Hospital"
            className="h-11 w-auto object-contain"
            draggable={false}
          />
        </a>

        <ul className="hidden md:flex items-center gap-9 text-sm text-navy-700">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(l.href);
                }}
                className="hover:text-navy-900 transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/#contact"
          onClick={(e) => {
            e.preventDefault();
            navigate('/#contact');
          }}
          className="hidden md:inline-flex items-center rounded-full bg-navy-800 px-5 py-2 text-sm font-medium text-white hover:bg-navy-700 transition-colors"
        >
          Book a Consultation
        </a>
      </nav>
    </header>
  );
}
