import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ResilientImage } from '../components/ResilientImage';

const SUBPAGES = [
  { id: 'overview', path: '/about/overview', label: 'Company Overview' },
  { id: 'vision-mission', path: '/about/vision-mission', label: 'Vision & Mission' },
  { id: 'values', path: '/about/values', label: 'Our Values' },
  { id: 'why-valnusa', path: '/about/why-valnusa', label: 'Why VALNUSA' },
  { id: 'approach', path: '/about/approach', label: 'Our Approach' },
];

export function AboutPage() {
  const { pathname } = useLocation();
  const activeSub =
    SUBPAGES.find((s) => s.path === pathname)?.id || 'overview';

  return (
    <>
      <SeoHead
        title="About VALNUSA | Industrial Maintenance & Reliability Solutions Indonesia"
        description="Learn about VALNUSA — an integrated industrial maintenance, asset reliability, engineering services, and Industrial IoT solutions partner in Indonesia."
        canonicalPath={pathname}
        schemas={[
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'About VALNUSA',
            description:
              'Corporate overview, vision and mission, corporate values, and five-step engineering approach of VALNUSA.',
          },
        ]}
      />

      <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'About Us', to: '/about' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#20A9E8] mb-2">VALNUSA · Powered By Excellence</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#092D5E] tracking-tight text-balance">
              Industrial Technology & Engineering Solutions Partner
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#53677D] leading-relaxed">
              Bridging mechanical maintenance discipline, predictive asset reliability, Industrial IoT telemetry, and technical equipment supply for Indonesian industry.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {SUBPAGES.map((tab) => (
              <Link
                key={tab.id}
                to={tab.path}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                  activeSub === tab.id
                    ? 'bg-[#092D5E] text-white border-[#092D5E]'
                    : 'bg-white text-[#53677D] border-slate-200 hover:border-[#20A9E8] hover:text-[#092D5E]'
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* 1. Company Overview */}
          <div id="overview" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold text-[#20A9E8]">01. Company Overview</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#092D5E] tracking-tight">
                Engineered for Uptime Across Critical Industrial Operations
              </h2>
              <p className="text-base text-[#53677D] leading-relaxed">
                VALNUSA focuses on Industrial Maintenance, Asset Reliability, Engineering Services, Industrial Technology, Digitalization, and Industrial Equipment & Products. We serve plant managers, maintenance managers, reliability engineers, procurement teams, and EPC stakeholders across Indonesia.
              </p>
              <p className="text-base text-[#53677D] leading-relaxed">
                Our architecture connects physical plant engineering with modern monitoring technology—preparing industrial enterprises not only for immediate mechanical availability, but also for scalable Industrial IoT monitoring and digital maintenance management.
              </p>
              <p className="text-xs text-[#53677D] border-t border-slate-200 pt-3">
                Note: Corporate profile details, registration numbers, and official facility addresses can be updated by authorized administrators in Website Settings.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage
                  src="/src/assets/images/tech_condition_monitoring_1795148479201.jpg"
                  alt="Industrial reliability engineer performing rotating machinery condition inspection"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 2. Vision & Mission */}
          <div id="vision-mission" className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-slate-200">
            <div className="p-8 rounded-xl border border-slate-200 bg-[#EAF4FB]/40">
              <p className="text-xs font-semibold text-[#20A9E8] mb-2">02. Our Vision</p>
              <h3 className="text-xl font-bold text-[#092D5E] mb-3">
                Trusted Industrial Reliability & Technology Partner
              </h3>
              <p className="text-sm sm:text-base text-[#53677D] leading-relaxed">
                To become a benchmark Industrial Technology & Engineering Solutions Partner in Indonesia, enabling modern plants to operate safely, predictably, and efficiently through integrated reliability engineering and digital condition visibility.
              </p>
            </div>
            <div className="p-8 rounded-xl border border-slate-200 bg-white">
              <p className="text-xs font-semibold text-[#20A9E8] mb-2">Our Mission</p>
              <h3 className="text-xl font-bold text-[#092D5E] mb-3">
                Practical Engineering Backed by Diagnostics
              </h3>
              <ul className="space-y-2.5 text-sm text-[#53677D]">
                <li>· Deliver disciplined preventive, corrective, and overhaul maintenance services aligned with OEM tolerances.</li>
                <li>· Deploy condition monitoring and predictive diagnostics to catch incipient faults before costly failures.</li>
                <li>· Supply properly sized mechanical equipment, instrumentation, sensors, and spare parts via technical B2B RFQ workflows.</li>
                <li>· Build modular Industrial IoT and field diagnostic capabilities prepared for long-term plant digitalization.</li>
              </ul>
            </div>
          </div>

          {/* 3. Our Values */}
          <div id="values" className="pt-10 border-t border-slate-200">
            <p className="text-xs font-semibold text-[#20A9E8] mb-2">03. Corporate Values</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092D5E] mb-8">
              Principles Guiding Every Field Intervention
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Engineering Integrity',
                  text: 'Honest technical reporting, clear separation between proven capabilities and roadmap prototypes, and zero fabricated claims.',
                },
                {
                  title: 'Operational Safety',
                  text: 'Respect for plant LOTO procedures, hazardous-area instrumentation rules, and safe field execution standards.',
                },
                {
                  title: 'Reliability Mindset',
                  text: 'Addressing root causes of vibration, alignment, lubrication, and process instability rather than repeated part swaps.',
                },
                {
                  title: 'Client Accountability',
                  text: 'Transparent technical scope, responsive engineering support, and practical documentation for plant teams.',
                },
              ].map((val) => (
                <div key={val.title} className="p-6 rounded-xl border border-slate-200 bg-white">
                  <h3 className="text-base font-bold text-[#092D5E] mb-2">{val.title}</h3>
                  <p className="text-sm text-[#53677D] leading-relaxed">{val.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Why VALNUSA & 5. Our Approach */}
          <div id="why-valnusa" className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 border-t border-slate-200">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#20A9E8]">04. Why VALNUSA</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#092D5E]">
                Beyond Conventional Maintenance Contracting
              </h2>
              <p className="text-sm sm:text-base text-[#53677D] leading-relaxed">
                Equipment failures rarely have a single isolated cause. A leaking mechanical seal may stem from suction strainer fouling, shaft misalignment, or process cavitation. Because VALNUSA combines field maintenance, diagnostic testing, instrumentation, and equipment supply, our engineers diagnose and resolve the complete mechanical-process chain.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact/consultation"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors"
                >
                  <span>Schedule a Technical Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div id="approach" className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#20A9E8]">05. Our Five-Step Approach</p>
              <div className="space-y-3">
                {[
                  { n: '01', t: 'Understand', d: 'Audit asset criticality, operating duty cycles, and operational bottlenecks.' },
                  { n: '02', t: 'Assess', d: 'Capture vibration, thermal, lubrication, and dimensional baseline measurements.' },
                  { n: '03', t: 'Engineer', d: 'Specify corrective scopes, parts, instrumentation, and monitoring thresholds.' },
                  { n: '04', t: 'Implement', d: 'Execute mechanical repairs, equipment installation, sensor wiring, and commissioning.' },
                  { n: '05', t: 'Optimize', d: 'Verify post-work performance and continuously refine reliability intervals.' },
                ].map((step) => (
                  <div
                    key={step.n}
                    className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-white"
                  >
                    <span className="text-base font-extrabold font-mono text-[#20A9E8] tabular-nums">
                      {step.n}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#092D5E]">{step.t}</h3>
                      <p className="text-sm text-[#53677D] mt-0.5">{step.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
