import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PhotonicDrugDeliveryPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.25em] text-gold-600 uppercase mb-4">
              Traditional Chinese Medicine
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
              Photonic Drug Delivery
            </h1>
          </div>

          <section className="mt-10 max-w-3xl">
            <h2 className="font-serif text-2xl text-navy-900 tracking-tight">Core Concept</h2>
            <p className="mt-4 text-navy-600 leading-relaxed text-lg">
              Photonic Drug Delivery integrates photonic energy, guided drug delivery, and traditional
              meridian-based therapy to support the targeted application of herbal preparations and
              promote skin pigment recovery.
            </p>
          </section>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-white overflow-hidden p-6 md:p-10">
            <img
              src="/images/treatments/photonic-drug-delivery-device.png"
              alt="Photonic drug delivery treatment system"
              className="w-full h-auto object-contain mx-auto max-h-[420px]"
              loading="eager"
            />
          </div>

          <section className="mt-20">
            <h2 className="font-serif text-3xl text-navy-900 tracking-tight">Mechanism of Action</h2>

            <div className="mt-12 space-y-16">
              <div>
                <h3 className="text-xl font-medium text-navy-900">
                  Meridian-Based Targeted Delivery
                </h3>
                <div className="mt-4 max-w-3xl space-y-4 text-navy-600 leading-relaxed">
                  <p>
                    Photonic energy and guided drug-delivery technology are applied to the{' '}
                    <strong className="font-semibold text-navy-900">Shenque (CV8)</strong> and{' '}
                    <strong className="font-semibold text-navy-900">Neiguan (PC6)</strong> acupoints,
                    which are traditionally associated with the body&apos;s{' '}
                    <strong className="font-semibold text-navy-900">meridian system</strong> and
                    internal organs.
                  </p>
                  <p>
                    Within the framework of Traditional Chinese Medicine, these acupoints are used as
                    important pathways for regulating the circulation of Qi and supporting{' '}
                    <strong className="font-semibold text-navy-900">targeted delivery</strong> of
                    therapeutic substances throughout the body.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-2xl border border-navy-100 overflow-hidden bg-white">
                    <img
                      src="/images/treatments/photonic-drug-delivery-clinical-1.png"
                      alt="Photonic drug delivery clinical application"
                      className="w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="rounded-2xl border border-navy-100 overflow-hidden bg-white">
                    <img
                      src="/images/treatments/photonic-drug-delivery-clinical-2.png"
                      alt="Photonic energy applied at Shenque acupoint"
                      className="w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-medium text-navy-900">
                  Supporting Pigment Cell Function
                </h3>
                <p className="mt-4 max-w-3xl text-navy-600 leading-relaxed">
                  Photonic energy is used to support{' '}
                  <strong className="font-semibold text-navy-900">microcirculation</strong> and the
                  delivery of nutrients required for melanocyte function. This approach is designed
                  to create a favorable environment for{' '}
                  <strong className="font-semibold text-navy-900">melanocyte activity</strong>,
                  proliferation, and{' '}
                  <strong className="font-semibold text-navy-900">melanin synthesis</strong>,
                  supporting{' '}
                  <strong className="font-semibold text-navy-900">pigment recovery</strong> in
                  affected areas.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-medium text-navy-900">Supporting Tyrosinase Activity</h3>
                <p className="mt-4 max-w-3xl text-navy-600 leading-relaxed">
                  The treatment is also designed to support the activity of tyrosinase, an important
                  enzyme involved in melanin synthesis. By supporting the{' '}
                  <strong className="font-semibold text-navy-900">melanogenesis</strong> process and{' '}
                  <strong className="font-semibold text-navy-900">tyrosinase activity</strong>,
                  photonic therapy may contribute to a more favorable environment for{' '}
                  <strong className="font-semibold text-navy-900">sustained pigment production</strong>
                  .
                </p>
              </div>

              <div>
                <h3 className="text-xl font-medium text-navy-900">
                  Meridian Regulation &amp; Immune Support
                </h3>
                <p className="mt-4 max-w-3xl text-navy-600 leading-relaxed">
                  Photonic energy combined with guided drug delivery is used within an integrated
                  treatment approach to support{' '}
                  <strong className="font-semibold text-navy-900">meridian circulation</strong>,{' '}
                  <strong className="font-semibold text-navy-900">blood circulation</strong>, and{' '}
                  <strong className="font-semibold text-navy-900">microcirculation</strong>. Within
                  the TCM framework, this approach also aims to support the regulation of internal
                  organ function and{' '}
                  <strong className="font-semibold text-navy-900">immune balance</strong>, creating
                  conditions favorable for{' '}
                  <strong className="font-semibold text-navy-900">pigment restoration</strong> and
                  long-term skin stability.
                </p>
              </div>
            </div>
          </section>

          <div className="mt-20 rounded-2xl border border-navy-100 bg-white overflow-hidden">
            <img
              src="/images/treatments/photonic-drug-delivery.png"
              alt="Photonic drug delivery with herbal preparations process"
              className="w-full h-auto object-contain"
              loading="lazy"
            />
          </div>

          <p className="mt-16 max-w-3xl text-navy-600 leading-relaxed border-l-2 border-gold-300 pl-5">
            Photonic drug delivery is used as part of an integrated treatment protocol and may be
            combined with other therapeutic approaches according to the patient&apos;s individual
            condition.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
