import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ResilientImage } from '../components/ResilientImage';
import { ProductCard } from '../components/ProductCard';
import { NotFoundPage } from './LegalPages';

export function IndustriesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { industries, solutions, products, projects } = usePlatform();

  if (!slug) {
    return (
      <>
        <SeoHead
          title="Industries Served | Oil & Gas, Power, Mining, Cement & Agroindustry | VALNUSA"
          description="VALNUSA serves Oil & Gas, Power & Energy, Mining & Mineral Processing, Cement & Manufacturing, and Agroindustry & Process plants in Indonesia."
          canonicalPath="/industries"
        />

        <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb items={[{ label: 'Industries' }]} />
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#20A9E8] mb-2">Industrial Sector Expertise</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#092D5E] tracking-tight text-balance">
                Industries We Serve
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#53677D] leading-relaxed">
                Domain-grounded maintenance engineering, condition monitoring, and technical equipment supply tailored to Indonesia’s core industrial sectors.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                to={`/industries/${ind.slug}`}
                className="group rounded-xl border border-slate-200 overflow-hidden bg-white hover:border-[#20A9E8] hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={ind.heroImageUrl}
                    alt={ind.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-[#092D5E] group-hover:text-[#20A9E8] transition-colors">
                      {ind.name}
                    </h2>
                    <p className="mt-2 text-sm text-[#53677D] leading-relaxed">{ind.overview}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-semibold text-[#092D5E] group-hover:text-[#20A9E8]">
                    <span>Explore Sector Reliability Profile</span>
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

  const industry = industries.find((i) => i.slug === slug);
  if (!industry) {
    return <NotFoundPage />;
  }

  const applicableSolutions = solutions.filter((s) =>
    industry.applicableSolutionSlugs.includes(s.slug),
  );
  const relevantProducts = products.filter((p) =>
    industry.relevantProductIds.includes(p.id),
  );
  const relatedProjects = projects.filter((pr) => pr.industrySlug === industry.slug);

  return (
    <>
      <SeoHead
        title={`${industry.name} Maintenance & Reliability Solutions | VALNUSA Indonesia`}
        description={industry.overview}
        canonicalPath={`/industries/${industry.slug}`}
        ogImage={industry.heroImageUrl}
      />

      <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Industries', to: '/industries' },
              { label: industry.name },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#20A9E8]">Industry Sector Profile</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#092D5E] tracking-tight text-balance">
                {industry.name}
              </h1>
              <p className="text-base sm:text-lg text-[#53677D] leading-relaxed">
                {industry.overview}
              </p>
              <div className="pt-2">
                <Link
                  to="/contact/consultation"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors"
                >
                  <span>Discuss {industry.name} Requirements</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage
                  src={industry.heroImageUrl}
                  alt={industry.name}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-white">
              <h2 className="text-lg font-bold text-[#092D5E] mb-3">Operational Challenges</h2>
              <ul className="space-y-2 text-sm text-[#53677D]">
                {industry.operationalChallenges.map((c) => (
                  <li key={c}>· {c}</li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-xl border border-slate-200 bg-white">
              <h2 className="text-lg font-bold text-[#092D5E] mb-3">Critical Equipment</h2>
              <ul className="space-y-2 text-sm text-[#53677D]">
                {industry.criticalEquipment.map((eq) => (
                  <li key={eq}>· {eq}</li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-xl border border-slate-200 bg-[#EAF4FB]/35">
              <h2 className="text-lg font-bold text-[#092D5E] mb-3">Maintenance Challenges</h2>
              <ul className="space-y-2 text-sm text-[#53677D]">
                {industry.maintenanceChallenges.map((mc) => (
                  <li key={mc}>· {mc}</li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-xl border border-slate-200 bg-[#EAF4FB]/35">
              <h2 className="text-lg font-bold text-[#092D5E] mb-3">Reliability Requirements</h2>
              <ul className="space-y-2 text-sm text-[#53677D]">
                {industry.reliabilityRequirements.map((rr) => (
                  <li key={rr}>· {rr}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Applicable Solutions */}
          <div>
            <h2 className="text-2xl font-bold text-[#092D5E] mb-6">Applicable VALNUSA Solutions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {applicableSolutions.map((sol) => (
                <Link
                  key={sol.id}
                  to={`/solutions/${sol.slug}`}
                  className="p-6 rounded-xl border border-slate-200 hover:border-[#20A9E8] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-base font-bold text-[#092D5E]">{sol.title}</h3>
                    <p className="mt-2 text-sm text-[#53677D]">{sol.subtitle}</p>
                  </div>
                  <span className="mt-4 text-xs font-semibold text-[#20A9E8] inline-flex items-center gap-1">
                    Explore Solution <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Relevant Products */}
          {relevantProducts.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-[#092D5E] mb-6">Relevant Equipment & Technology</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relevantProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div className="pt-8 border-t border-slate-200">
              <h2 className="text-2xl font-bold text-[#092D5E] mb-6">Related Sample References</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    to={`/projects/${proj.slug}`}
                    className="p-6 rounded-xl border border-slate-200 hover:border-[#20A9E8] transition-colors"
                  >
                    <div className="text-xs text-[#20A9E8] font-semibold">
                      {proj.sector} · Sample Reference
                    </div>
                    <h3 className="text-base font-bold text-[#092D5E] mt-1">{proj.title}</h3>
                    <p className="text-sm text-[#53677D] mt-2">{proj.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
