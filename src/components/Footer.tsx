import { type MouseEvent } from 'react';
import { navigate } from '../lib/navigate';

function goHome(e: MouseEvent) {
  e.preventDefault();
  navigate('/');
}

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy-900 text-navy-100">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* brand */}
          <div>
            <a href="/" onClick={goHome} className="mb-5 inline-block">
              <img
                src="/assets/images/微信图片_20260716135707_782_21.png"
                alt="Beijing Guodan Hospital — Tertiary Dermatology Hospital"
                className="h-10 w-auto object-contain brightness-0 invert"
                draggable={false}
              />
            </a>
            <p className="text-sm text-navy-300 leading-relaxed max-w-xs">
              Beijing Guodan Hospital — a tertiary dermatology hospital dedicated to the
              integrated diagnosis and treatment of vitiligo.
            </p>
          </div>

          {/* navigation */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase mb-5">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/#examinations"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/#examinations');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Examinations
                </a>
              </li>
              <li>
                <a
                  href="/#treatments"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/#treatments');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Treatments
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/#about');
                  }}
                  className="hover:text-white transition-colors"
                >
                  About the Institute
                </a>
              </li>
              <li>
                <a href="/" onClick={goHome} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
            </ul>
          </div>

          {/* contact */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-navy-300">
              <li>No. 17 Taipingqiao Road, Fengtai District, Beijing, China.</li>
              <li>resiliencenowhere@gmail.com</li>
              <li>+8613522199492</li>
            </ul>
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#contact');
              }}
              className="inline-flex mt-6 items-center rounded-full bg-white px-5 py-2 text-sm font-medium text-navy-900 hover:bg-navy-50 transition-colors"
            >
              Book a Consultation
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-navy-800 flex flex-col md:flex-row justify-between gap-4 text-xs text-navy-400">
          <p>© {new Date().getFullYear()} Vitiligo Institute. All rights reserved.</p>
          <p className="tracking-wide">Integrated diagnostics · Modern &amp; traditional medicine</p>
        </div>
      </div>
    </footer>
  );
}
