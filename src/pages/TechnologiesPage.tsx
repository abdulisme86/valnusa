import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Wrench, FlaskConical, CalendarClock } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { HexagonPattern } from '../components/HexagonPattern';
import { ResilientImage } from '../components/ResilientImage';
import { NotFoundPage } from './LegalPages';

export function TechnologiesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { technologies } = usePlatform();

  if (!slug) {
    return (
      <>
        <SeoHead
          title="Industrial IoT, Condition Monitoring & VISION+ Field Kit | VALNUSA"
          description="Explore VALNUSA industrial technologies: Industrial IoT, Condition Monitoring, Predictive Maintenance, Remote Monitoring, Sensors & DAQ, and VISION+ Field Kit."
          canonicalPath="/technologies"
        />

        <section className="relative bg-[#151B4A] text-white py-14 lg:py-20 overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 pointer-events-none opacity-80">
            <HexagonPattern className="w-full h-full object-cover" />
          </div>
          <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb light items={[{ label: 'Technologies' }]} />
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#20A9E8] mb-2">Engineering Technology Stack</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-balance">
                Smarter Monitoring. Better Decisions.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                Industrial sensing, field diagnostic kits, and scalable IoT architectures prepared for modern digital maintenance operations.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech) => (
              <Link
                key={tech.id}
                to={`/technologies/${tech.slug}`}
                className="group rounded-xl border border-slate-200 overflow-hidden bg-white hover:border-[#20A9E8] hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-slate-100">
                  <ResilientImage
                    src={tech.heroImageUrl}
                    alt={tech.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#20A9E8] mb-1">
                      {tech.isFieldKit ? 'Field Diagnostic Toolkit · Phased Roadmap' : 'Industrial Technology'}
                    </div>
                    <h2 className="text-lg font-bold text-[#092D5E] group-hover:text-[#20A9E8] transition-colors">
                      {tech.name}
                    </h2>
                    <p className="mt-2 text-sm text-[#53677D] leading-relaxed">{tech.summary}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-semibold text-[#092D5E] group-hover:text-[#20A9E8]">
                    <span>View Technical Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </>
    );
  }

  const tech = technologies.find((t) => t.slug === slug);
  if (!tech) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SeoHead
        title={`${tech.name} | Industrial Reliability Technology | VALNUSA`}
        description={tech.summary}
        canonicalPath={`/technologies/${tech.slug}`}
        ogImage={tech.heroImageUrl}
      />

      <section className="relative bg-[#151B4A] text-white py-12 lg:py-16 overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 pointer-events-none opacity-80">
          <HexagonPattern className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            light
            items={[
              { label: 'Technologies', to: '/technologies' },
              { label: tech.name },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#20A9E8]">
                {tech.isFieldKit
                  ? 'Industrial Field Diagnostic & Monitoring Toolkit'
                  : 'VALNUSA Technology Practice'}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-balance">
                {tech.name}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{tech.summary}</p>
              <div className="pt-2">
                <Link
                  to="/contact/technical-inquiry"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#092D5E] bg-white hover:bg-[#EAF4FB] rounded-lg transition-colors"
                >
                  <span>Request Technical Briefing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/15">
                <ResilientImage
                  src={tech.heroImageUrl}
                  alt={tech.name}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl font-bold text-[#092D5E]">System Architecture & Functionality</h2>
            <p className="text-base text-[#53677D] leading-relaxed">
              {tech.architectureOverview}
            </p>
          </div>

          {/* Dedicated VISION+ Field Kit 3-Stage Maturity Breakdown */}
          {tech.isFieldKit && (
            <div className="space-y-6 pt-4 border-t border-slate-200">
              <div>
                <p className="text-xs font-semibold text-[#20A9E8] mb-1">Capability Maturity Transparency</p>
                <h2 className="text-2xl font-bold text-[#092D5E]">
                  VISION+ Field Kit: Existing, Prototype & Planned Capabilities
                </h2>
                <p className="text-sm text-[#53677D] mt-2 max-w-3xl">
                  To maintain engineering transparency for plant stakeholders, capabilities of the VISION+ Field Kit are explicitly categorized by operational readiness.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Existing Features */}
                <div className="p-6 rounded-xl border border-slate-200 bg-[#EAF4FB]/40">
                  <div className="flex items-center gap-2 text-[#092D5E] font-bold text-base mb-4">
                    <Wrench className="w-5 h-5 text-[#20A9E8]" aria-hidden="true" />
                    <span>Existing Capabilities</span>
                  </div>
                  <p className="text-xs font-semibold text-[#20A9E8] mb-3">
                    Deployable Today for Field Inspections
                  </p>
                  <ul className="space-y-3 text-sm text-[#53677D]">
                    {(tech.existingFeatures || []).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#20A9E8] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prototype Features */}
                <div className="p-6 rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-center gap-2 text-[#092D5E] font-bold text-base mb-4">
                    <FlaskConical className="w-5 h-5 text-[#20A9E8]" aria-hidden="true" />
                    <span>Prototype Capabilities</span>
                  </div>
                  <p className="text-xs font-semibold text-[#53677D] mb-3">
                    Active Engineering Validation & Pilot Testing
                  </p>
                  <ul className="space-y-3 text-sm text-[#53677D]">
                    {(tech.prototypeFeatures || []).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#20A9E8] font-bold">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Planned Features */}
                <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/70">
                  <div className="flex items-center gap-2 text-[#092D5E] font-bold text-base mb-4">
                    <CalendarClock className="w-5 h-5 text-[#53677D]" aria-hidden="true" />
                    <span>Planned Capabilities</span>
                  </div>
                  <p className="text-xs font-semibold text-[#53677D] mb-3">
                    Future Platform & Portal Integration Roadmap
                  </p>
                  <ul className="space-y-3 text-sm text-[#53677D]">
                    {(tech.plannedFeatures || []).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#53677D] font-bold">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
            <div className="p-6 rounded-xl border border-slate-200">
              <h3 className="text-base font-bold text-[#092D5E] mb-3">Core Functionalities</h3>
              <ul className="space-y-2 text-sm text-[#53677D]">
                {tech.functionalities.map((f) => (
                  <li key={f}>· {f}</li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-xl border border-slate-200">
              <h3 className="text-base font-bold text-[#092D5E] mb-3">Industrial Applications</h3>
              <ul className="space-y-2 text-sm text-[#53677D]">
                {tech.industrialApplications.map((a) => (
                  <li key={a}>· {a}</li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-xl border border-slate-200">
              <h3 className="text-base font-bold text-[#092D5E] mb-3">Operational Benefits</h3>
              <ul className="space-y-2 text-sm text-[#53677D]">
                {tech.operationalBenefits.map((b) => (
                  <li key={b}>· {b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
