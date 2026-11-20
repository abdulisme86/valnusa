import { Link } from 'react-router-dom';
import { ArrowRight, Wrench, Activity, Cpu, Compass, Package } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { HexagonPattern } from '../components/HexagonPattern';
import { ProductCard } from '../components/ProductCard';

const SOLUTION_ICONS = [Wrench, Activity, Cpu, Compass, Package];

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Understand',
    description:
      'Map operational context, process criticality, production constraints, and historical failure patterns across plant assets.',
  },
  {
    step: '02',
    title: 'Assess',
    description:
      'Conduct baseline vibration, thermal, lubrication, and mechanical inspections to quantify current asset condition.',
  },
  {
    step: '03',
    title: 'Engineer',
    description:
      'Design tailored maintenance intervals, reliability upgrades, instrumentation specifications, and IoT monitoring plans.',
  },
  {
    step: '04',
    title: 'Implement',
    description:
      'Execute mechanical overhauls, precision alignment, sensor installation, commissioning, and equipment supply.',
  },
  {
    step: '05',
    title: 'Optimize',
    description:
      'Continuously review diagnostic trends, refine spare parts readiness, and eliminate chronic bad-actor failure modes.',
  },
];

export function HomePage() {
  const { copy, solutions, industries, products, technologies, projects, articles } = usePlatform();

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
  const showcasedTechs = technologies.filter((t) =>
    ['industrial-iot', 'condition-monitoring', 'predictive-maintenance', 'vision-plus-field-kit'].includes(t.slug),
  );

  return (
    <>
      <SeoHead
        title="VALNUSA | Industrial Maintenance, Reliability & Engineering Solutions Indonesia"
        description="VALNUSA provides industrial maintenance, asset reliability, engineering services, industrial IoT, predictive maintenance, and industrial technology solutions in Indonesia."
        canonicalPath="/"
      />

      {/* Section 2: Hero */}
      <section className="relative bg-white overflow-hidden border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wide text-[#20A9E8] mb-3">
                {copy.hero.eyebrow}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#092D5E] leading-[1.08] tracking-tight text-balance">
                {copy.hero.headline}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#53677D] leading-relaxed max-w-xl">
                {copy.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{copy.hero.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#092D5E] bg-white border border-slate-300 hover:border-[#20A9E8] hover:text-[#20A9E8] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{copy.hero.ctaSecondary}</span>
                </Link>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-200 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <div className="text-xs font-semibold text-[#53677D]">Core Focus</div>
                  <div className="text-sm font-bold text-[#092D5E] mt-1">Asset Reliability</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#53677D]">Capabilities</div>
                  <div className="text-sm font-bold text-[#092D5E] mt-1">Maintenance & IoT</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#53677D]">Supply Model</div>
                  <div className="text-sm font-bold text-[#092D5E] mt-1">Engineered RFQ</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src="/src/assets/images/hero_industrial_plant_1795148479451.jpg"
                  alt="Modern industrial processing and power generation plant served by VALNUSA engineering solutions"
                  priority
                  className="w-full h-full object-cover"
                />
                {/* Subtle cyan geometric corner accent */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-[#20A9E8]/80 rounded-tr-2xl pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Company Introduction */}
      <section className="bg-[#EAF4FB]/45 border-b border-slate-100 py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#20A9E8] mb-2">About VALNUSA</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D5E] tracking-tight text-balance">
                {copy.sections.introHeadline}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-base text-[#53677D] leading-relaxed">
                VALNUSA partners with industrial operations across Indonesia to strengthen equipment uptime, stabilize maintenance execution, and modernize asset monitoring. Rather than operating as a standalone contractor or transactional parts trader, we unite mechanical maintenance, predictive reliability engineering, Industrial IoT telemetry, and application-engineered equipment supply into one coherent technical framework.
              </p>
              <p className="text-base text-[#53677D] leading-relaxed">
                Whether supporting oil and gas manifolds, mineral processing mills, power plant auxiliaries, cement kilns, or agroindustrial refineries, our focus remains consistent: measurable mechanical integrity and dependable industrial performance.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#092D5E] hover:text-[#20A9E8] transition-colors"
                >
                  <span>Explore Our Company Profile & Philosophy</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Core Solutions */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#20A9E8] mb-2">Integrated Capabilities</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D5E] tracking-tight text-balance">
              {copy.sections.solutionsTitle}
            </h2>
            <p className="mt-3 text-base text-[#53677D] leading-relaxed">
              {copy.sections.solutionsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {solutions.map((sol, idx) => {
              const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
              const colSpan = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              return (
                <Link
                  key={sol.id}
                  to={`/solutions/${sol.slug}`}
                  className={`${colSpan} group flex flex-col justify-between p-6 sm:p-7 rounded-xl border border-slate-200 bg-white hover:border-[#20A9E8] hover:shadow-md transition-all duration-200`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-lg bg-[#EAF4FB] flex items-center justify-center text-[#092D5E] group-hover:bg-[#092D5E] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-mono text-[#53677D] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#092D5E] group-hover:text-[#20A9E8] transition-colors">
                      {sol.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#53677D] leading-relaxed">
                      {sol.subtitle}
                    </p>
                    <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-[#53677D]">
                      {sol.serviceScope.slice(0, 3).map((item) => (
                        <li key={item.name} className="truncate">
                          · {item.name}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#092D5E] group-hover:text-[#20A9E8]">
                    <span>Explore Solution</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Industries We Serve */}
      <section className="bg-[#EAF4FB]/35 border-y border-slate-100 py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#20A9E8] mb-2">Sector Coverage</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D5E] tracking-tight text-balance">
                {copy.sections.industriesTitle}
              </h2>
              <p className="mt-3 text-base text-[#53677D] leading-relaxed">
                {copy.sections.industriesSubtitle}
              </p>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#092D5E] hover:text-[#20A9E8] whitespace-nowrap shrink-0"
            >
              <span>All Industries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                to={`/industries/${ind.slug}`}
                className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-slate-200 bg-[#092D5E]"
              >
                <ResilientImage
                  src={ind.heroImageUrl}
                  alt={`${ind.name} industrial operations`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092D5E]/95 via-[#092D5E]/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="text-base font-bold leading-snug">{ind.name}</h3>
                  <p className="mt-1.5 text-xs text-slate-200 line-clamp-2 leading-relaxed">
                    {ind.overview}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#20A9E8]">
                    <span>Sector Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Featured Products */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#20A9E8] mb-2">B2B Engineering Supply</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D5E] tracking-tight text-balance">
                {copy.sections.featuredProductsTitle}
              </h2>
              <p className="mt-3 text-base text-[#53677D] leading-relaxed">
                {copy.sections.featuredProductsSubtitle}
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#092D5E] border border-slate-300 hover:border-[#20A9E8] hover:text-[#20A9E8] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>{copy.sections.viewAllProducts}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Technology & Innovation (Selective Dark Indigo with Right Hexagonal Pattern) */}
      <section className="relative bg-[#151B4A] text-white overflow-hidden py-16 lg:py-24">
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 pointer-events-none opacity-80">
          <HexagonPattern className="w-full h-full object-cover" />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#20A9E8] tracking-wide mb-2">
              Technology & Innovation
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight text-balance">
              {copy.sections.techTitle}
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              {copy.sections.techSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {showcasedTechs.map((tech) => (
              <Link
                key={tech.id}
                to={`/technologies/${tech.slug}`}
                className="group p-6 sm:p-7 rounded-xl bg-white/[0.04] border border-white/15 hover:border-[#20A9E8] hover:bg-white/[0.07] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg font-bold text-white group-hover:text-[#20A9E8] transition-colors">
                      {tech.name}
                    </h3>
                    {tech.isFieldKit && (
                      <span className="text-[11px] font-mono text-[#20A9E8]">
                        Existing · Prototype · Planned
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {tech.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 inline-flex items-center gap-1.5 text-xs font-semibold text-[#20A9E8]">
                  <span>Inspect Technical Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Our Approach */}
      <section className="bg-white py-16 lg:py-24 border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#20A9E8] mb-2">Methodology</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D5E] tracking-tight text-balance">
              {copy.sections.approachTitle}
            </h2>
            <p className="mt-3 text-base text-[#53677D] leading-relaxed">
              {copy.sections.approachSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {APPROACH_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="text-2xl font-extrabold font-mono text-[#20A9E8] tabular-nums mb-3">
                    {item.step}
                  </div>
                  <h3 className="text-base font-bold text-[#092D5E]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#53677D] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Featured Projects (Sample References Clearly Labeled) */}
      <section className="bg-[#EAF4FB]/35 py-16 lg:py-24 border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#20A9E8] mb-2">Project Portfolio</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D5E] tracking-tight text-balance">
                {copy.sections.projectsTitle}
              </h2>
              <p className="mt-3 text-base text-[#53677D] leading-relaxed">
                {copy.sections.projectsSubtitle}
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#092D5E] hover:text-[#20A9E8] whitespace-nowrap shrink-0"
            >
              <span>View Project Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((proj) => (
              <article
                key={proj.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <Link to={`/projects/${proj.slug}`} className="aspect-[4/3] overflow-hidden block">
                  <ResilientImage
                    src={proj.imageUrl}
                    alt={proj.title}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-[#53677D] mb-2">
                      <span className="font-semibold text-[#20A9E8]">{proj.sector}</span>
                      {proj.isSample && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span>Sample Reference</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-[#092D5E] leading-snug">
                      <Link to={`/projects/${proj.slug}`} className="hover:text-[#20A9E8] transition-colors">
                        {proj.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm text-[#53677D] line-clamp-3 leading-relaxed">
                      {proj.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Link
                      to={`/projects/${proj.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#092D5E] hover:text-[#20A9E8]"
                    >
                      <span>Read Case Study Brief</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: Latest Insights */}
      <section className="bg-white py-16 lg:py-24 border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#20A9E8] mb-2">Technical Knowledge</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D5E] tracking-tight text-balance">
                {copy.sections.insightsTitle}
              </h2>
              <p className="mt-3 text-base text-[#53677D] leading-relaxed">
                {copy.sections.insightsSubtitle}
              </p>
            </div>
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#092D5E] hover:text-[#20A9E8] whitespace-nowrap shrink-0"
            >
              <span>All Articles & Resources</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.slice(0, 3).map((art) => (
              <article
                key={art.id}
                className="border border-slate-200 rounded-xl bg-white overflow-hidden flex flex-col"
              >
                <Link to={`/insights/${art.slug}`} className="aspect-[4/3] overflow-hidden block">
                  <ResilientImage
                    src={art.imageUrl}
                    alt={art.title}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-[#53677D] mb-2">
                      <span className="font-semibold text-[#20A9E8]">{art.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{art.publishedAt}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{art.readTimeMinutes} min read</span>
                    </div>
                    <h3 className="text-base font-bold text-[#092D5E] leading-snug">
                      <Link to={`/insights/${art.slug}`} className="hover:text-[#20A9E8] transition-colors">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm text-[#53677D] line-clamp-3 leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Link
                      to={`/insights/${art.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#092D5E] hover:text-[#20A9E8]"
                    >
                      <span>Read Technical Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Business Inquiry CTA */}
      <section className="bg-[#092D5E] text-white py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-balance">
              {copy.sections.ctaHeadline}
            </h2>
            <p className="mt-3 text-base text-slate-200 leading-relaxed">
              {copy.sections.ctaSubheadline}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/contact/consultation"
              className="px-6 py-3.5 text-sm font-semibold text-[#092D5E] bg-white hover:bg-[#EAF4FB] rounded-lg transition-colors whitespace-nowrap"
            >
              {copy.sections.requestConsultation}
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3.5 text-sm font-semibold text-white bg-[#20A9E8] hover:bg-[#20A9E8]/90 rounded-lg transition-colors whitespace-nowrap"
            >
              {copy.sections.contactTeam}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
