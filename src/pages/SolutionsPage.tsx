import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ResilientImage } from '../components/ResilientImage';
import { ProductCard } from '../components/ProductCard';
import { NotFoundPage } from './LegalPages';

export function SolutionsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { solutions, industries, products, projects } = usePlatform();

  if (!slug) {
    return (
      <>
        <SeoHead
          title="Industrial Maintenance, Asset Reliability & IoT Solutions | VALNUSA"
          description="Explore VALNUSA core industrial solutions: Industrial Maintenance, Asset Reliability, Industrial IoT & Digitalization, Engineering Services, and Equipment Supply."
          canonicalPath="/solutions"
        />

        <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb items={[{ label: 'Solutions' }]} />
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#20A9E8] mb-2">Core Capabilities</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#092D5E] tracking-tight text-balance">
                Integrated Industrial Solutions
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#53677D] leading-relaxed">
                Five specialized engineering and reliability practices designed to protect plant uptime, optimize maintenance budgets, and digitize critical equipment health.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {solutions.map((sol, idx) => (
              <article
                key={sol.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white hover:border-[#20A9E8]/70 transition-colors"
              >
                <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-slate-100">
                  <ResilientImage
                    src={sol.heroImageUrl}
                    alt={sol.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <div className="text-xs font-mono text-[#20A9E8] tabular-nums">
                    Solution 0{idx + 1}
                  </div>
                  <h2 className="text-2xl font-bold text-[#092D5E]">{sol.title}</h2>
                  <p className="text-sm sm:text-base text-[#53677D] leading-relaxed">
                    {sol.overview}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {sol.serviceScope.map((scope) => (
                      <div key={scope.name} className="text-xs font-medium text-[#092D5E] flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#20A9E8] shrink-0" />
                        <span>{scope.name}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-3">
                    <Link
                      to={`/solutions/${sol.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors"
                    >
                      <span>View Solution Architecture</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </>
    );
  }

  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) {
    return <NotFoundPage />;
  }

  const relatedIndustries = industries.filter((i) =>
    solution.relatedIndustrySlugs.includes(i.slug),
  );
  const relatedProducts = products.filter((p) =>
    solution.relatedProductIds.includes(p.id),
  );
  const relatedProjects = projects.filter(
    (proj) => proj.solutionSlug === solution.slug,
  );

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: solution.title,
    serviceType: solution.title,
    description: solution.overview,
    provider: {
      '@type': 'Organization',
      name: 'VALNUSA',
    },
    areaServed: 'Indonesia',
  };

  return (
    <>
      <SeoHead
        title={`${solution.title} | Industrial Maintenance & Reliability | VALNUSA`}
        description={solution.subtitle}
        canonicalPath={`/solutions/${solution.slug}`}
        ogImage={solution.heroImageUrl}
        schemas={[serviceSchema]}
      />

      {/* Hero Banner */}
      <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Solutions', to: '/solutions' },
              { label: solution.title },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#20A9E8]">VALNUSA Core Solution</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#092D5E] tracking-tight text-balance">
                {solution.title}
              </h1>
              <p className="text-base sm:text-lg text-[#53677D] leading-relaxed">
                {solution.subtitle}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact/consultation"
                  className="px-5 py-3 text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors"
                >
                  Request Technical Consultation
                </Link>
                <Link
                  to="/contact/technical-inquiry"
                  className="px-5 py-3 text-sm font-semibold text-[#092D5E] bg-white border border-slate-300 hover:border-[#20A9E8] rounded-lg transition-colors"
                >
                  Submit Technical Scope
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage
                  src={solution.heroImageUrl}
                  alt={solution.title}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Challenges */}
      <section className="bg-white py-14 lg:py-20 border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-bold text-[#092D5E]">Solution Overview</h2>
            <p className="text-base text-[#53677D] leading-relaxed">{solution.overview}</p>
            <h3 className="text-lg font-bold text-[#092D5E] pt-4">Our Capabilities</h3>
            <ul className="space-y-2.5">
              {solution.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-sm text-[#53677D]">
                  <CheckCircle2 className="w-4 h-4 text-[#20A9E8] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-[#EAF4FB]/40">
              <h3 className="text-lg font-bold text-[#092D5E] mb-3">Industrial Challenges Addressed</h3>
              <ul className="space-y-2.5 text-sm text-[#53677D]">
                {solution.industrialChallenges.map((ch) => (
                  <li key={ch}>· {ch}</li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-white">
              <h3 className="text-lg font-bold text-[#092D5E] mb-3">Technologies & Applications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-xs font-semibold text-[#20A9E8] mb-2">Technologies Involved</div>
                  <ul className="space-y-1 text-[#53677D]">
                    {solution.technologiesInvolved.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#20A9E8] mb-2">Industrial Applications</div>
                  <ul className="space-y-1 text-[#53677D]">
                    {solution.applications.map((a) => (
                      <li key={a}>· {a}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Technical Scope */}
      <section className="bg-[#EAF4FB]/35 py-14 lg:py-20 border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#092D5E] mb-8">Services & Technical Scope</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {solution.serviceScope.map((item, idx) => (
              <div key={item.name} className="p-6 rounded-xl border border-slate-200 bg-white">
                <div className="text-xs font-mono text-[#20A9E8] mb-2">0{idx + 1}</div>
                <h3 className="text-base font-bold text-[#092D5E]">{item.name}</h3>
                <p className="mt-2 text-sm text-[#53677D] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products, Industries, and Case Studies */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-[#092D5E] mb-6">Related Equipment & Hardware</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-slate-200">
            <div>
              <h3 className="text-xl font-bold text-[#092D5E] mb-4">Related Industries</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedIndustries.map((ind) => (
                  <Link
                    key={ind.id}
                    to={`/industries/${ind.slug}`}
                    className="p-4 rounded-xl border border-slate-200 hover:border-[#20A9E8] transition-colors flex items-center justify-between"
                  >
                    <span className="text-sm font-semibold text-[#092D5E]">{ind.name}</span>
                    <ArrowRight className="w-4 h-4 text-[#20A9E8]" />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#092D5E] mb-4">Related Case Studies (Sample)</h3>
              {relatedProjects.length > 0 ? (
                <div className="space-y-3">
                  {relatedProjects.map((proj) => (
                    <Link
                      key={proj.id}
                      to={`/projects/${proj.slug}`}
                      className="block p-4 rounded-xl border border-slate-200 hover:border-[#20A9E8] transition-colors"
                    >
                      <div className="text-xs text-[#20A9E8] font-semibold">{proj.sector} · Sample Reference</div>
                      <div className="text-sm font-bold text-[#092D5E] mt-1">{proj.title}</div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#53677D]">
                  Explore sample project briefs in our{' '}
                  <Link to="/projects" className="text-[#20A9E8] font-semibold hover:underline">
                    Project Portfolio
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
