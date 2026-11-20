import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

type MegaMenuKey = 'about' | 'solutions' | 'products' | 'industries' | 'technologies' | 'insights' | null;

export function Header() {
  const { copy, solutions, categories, industries, technologies, language, setLanguage } = usePlatform();
  const location = useLocation();
  const [activeMega, setActiveMega] = useState<MegaMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MegaMenuKey>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMega(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1 py-2 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
      active
        ? 'text-[#092D5E] border-[#20A9E8]'
        : 'text-[#53677D] border-transparent hover:text-[#092D5E] hover:border-[#20A9E8]/50'
    }`;

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMega(null)}
      className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-6">
        {/* Left: VALNUSA Official Brand Logo */}
        <Link
          to="/"
          aria-label="VALNUSA Home"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20A9E8] rounded"
        >
          <img
            src="/assets/aistudio/20250124_103947_954e2a8a.jpg"
            alt="VALNUSA - Powered By Excellence"
            className="h-9 sm:h-11 w-auto object-contain"
          />
        </Link>

        {/* Center/Right: Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          <Link to="/" className={navLinkClass(location.pathname === '/')}>
            {copy.nav.home}
          </Link>

          <button
            type="button"
            onMouseEnter={() => setActiveMega('about')}
            onClick={() => setActiveMega(activeMega === 'about' ? null : 'about')}
            aria-expanded={activeMega === 'about'}
            className={navLinkClass(location.pathname.startsWith('/about'))}
          >
            <span>{copy.nav.about}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveMega('solutions')}
            onClick={() => setActiveMega(activeMega === 'solutions' ? null : 'solutions')}
            aria-expanded={activeMega === 'solutions'}
            className={navLinkClass(location.pathname.startsWith('/solutions'))}
          >
            <span>{copy.nav.solutions}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveMega('products')}
            onClick={() => setActiveMega(activeMega === 'products' ? null : 'products')}
            aria-expanded={activeMega === 'products'}
            className={navLinkClass(location.pathname.startsWith('/products'))}
          >
            <span>{copy.nav.products}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveMega('industries')}
            onClick={() => setActiveMega(activeMega === 'industries' ? null : 'industries')}
            aria-expanded={activeMega === 'industries'}
            className={navLinkClass(location.pathname.startsWith('/industries'))}
          >
            <span>{copy.nav.industries}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveMega('technologies')}
            onClick={() => setActiveMega(activeMega === 'technologies' ? null : 'technologies')}
            aria-expanded={activeMega === 'technologies'}
            className={navLinkClass(location.pathname.startsWith('/technologies'))}
          >
            <span>{copy.nav.technologies}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveMega('insights')}
            onClick={() => setActiveMega(activeMega === 'insights' ? null : 'insights')}
            aria-expanded={activeMega === 'insights'}
            className={navLinkClass(
              location.pathname.startsWith('/projects') ||
                location.pathname.startsWith('/case-studies') ||
                location.pathname.startsWith('/insights') ||
                location.pathname.startsWith('/news') ||
                location.pathname.startsWith('/resources'),
            )}
          >
            <span>{copy.nav.projectsInsights}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </button>
        </nav>

        {/* Right: Primary Contact CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs xl:text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.contact}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#092D5E] hover:bg-[#EAF4FB] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panels */}
      {activeMega && (
        <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-lg">
          <div className="max-w-[1280px] mx-auto px-8 py-8">
            {activeMega === 'about' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-4 border-r border-slate-100 pr-6">
                  <h3 className="text-sm font-bold text-[#092D5E] mb-2">About VALNUSA</h3>
                  <p className="text-sm text-[#53677D] leading-relaxed mb-4">
                    Industrial Maintenance, Asset Reliability, Engineering Services, and Industrial Technology Solutions partner serving Indonesia.
                  </p>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#20A9E8] hover:text-[#092D5E]"
                  >
                    <span>Explore About Us</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="col-span-8 grid grid-cols-3 gap-4">
                  {[
                    { label: 'Company Overview', to: '/about/overview', desc: 'Corporate profile & industrial positioning.' },
                    { label: 'Vision & Mission', to: '/about/vision-mission', desc: 'Long-term reliability & technology commitment.' },
                    { label: 'Our Values', to: '/about/values', desc: 'Engineering integrity, safety, and discipline.' },
                    { label: 'Why VALNUSA', to: '/about/why-valnusa', desc: 'Integrated maintenance, engineering & IoT capability.' },
                    { label: 'Our Approach', to: '/about/approach', desc: 'Five-stage Understand-to-Optimize methodology.' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="p-3 rounded-lg hover:bg-[#EAF4FB]/70 transition-colors"
                    >
                      <div className="text-sm font-semibold text-[#092D5E]">{item.label}</div>
                      <div className="text-xs text-[#53677D] mt-1">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {activeMega === 'solutions' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 border-r border-slate-100 pr-6">
                  <h3 className="text-sm font-bold text-[#092D5E] mb-2">Integrated Solutions</h3>
                  <p className="text-sm text-[#53677D] leading-relaxed mb-4">
                    End-to-end engineering, condition monitoring, maintenance execution, and equipment supply.
                  </p>
                  <Link
                    to="/solutions"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#20A9E8] hover:text-[#092D5E]"
                  >
                    <span>All Solutions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="col-span-9 grid grid-cols-3 gap-4">
                  {solutions.map((sol) => (
                    <Link
                      key={sol.id}
                      to={`/solutions/${sol.slug}`}
                      className="p-3.5 rounded-lg border border-transparent hover:border-slate-200 hover:bg-[#EAF4FB]/50 transition-colors"
                    >
                      <div className="text-sm font-semibold text-[#092D5E]">{sol.title}</div>
                      <p className="text-xs text-[#53677D] mt-1 line-clamp-2">{sol.subtitle}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {activeMega === 'products' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 border-r border-slate-100 pr-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#092D5E] mb-2">Industrial Product Catalog</h3>
                    <p className="text-xs text-[#53677D] leading-relaxed mb-4">
                      B2B mechanical equipment, instrumentation, sensors, automation, and Industrial IoT hardware supplied on a quotation (RFQ) basis.
                    </p>
                  </div>
                  <div className="space-y-2 border-t border-slate-100 pt-3">
                    <Link to="/products" className="block text-xs font-semibold text-[#20A9E8] hover:text-[#092D5E]">
                      All Products Directory →
                    </Link>
                    <Link to="/products/categories" className="block text-xs font-medium text-[#092D5E] hover:text-[#20A9E8]">
                      Product Categories
                    </Link>
                    <Link to="/products/brands" className="block text-xs font-medium text-[#092D5E] hover:text-[#20A9E8]">
                      Brand / Manufacturer Directory
                    </Link>
                    <Link to="/products/featured" className="block text-xs font-medium text-[#092D5E] hover:text-[#20A9E8]">
                      Featured Products
                    </Link>
                  </div>
                </div>
                <div className="col-span-9 grid grid-cols-4 gap-4">
                  {categories.map((cat) => (
                    <div key={cat.id} className="space-y-1.5">
                      <Link
                        to={`/products/category/${cat.slug}`}
                        className="block text-xs font-bold text-[#092D5E] hover:text-[#20A9E8] transition-colors"
                      >
                        {cat.name}
                      </Link>
                      <ul className="space-y-1">
                        {cat.subcategories.slice(0, 4).map((sub) => (
                          <li key={sub.slug}>
                            <Link
                              to={`/products/category/${cat.slug}?sub=${sub.slug}`}
                              className="text-xs text-[#53677D] hover:text-[#092D5E] transition-colors block truncate"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeMega === 'industries' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 border-r border-slate-100 pr-6">
                  <h3 className="text-sm font-bold text-[#092D5E] mb-2">Industries Served</h3>
                  <p className="text-xs text-[#53677D] leading-relaxed mb-4">
                    Tailored reliability programs and equipment engineering across Indonesia’s core industrial sectors.
                  </p>
                  <Link
                    to="/industries"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#20A9E8] hover:text-[#092D5E]"
                  >
                    <span>View All Industries</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="col-span-9 grid grid-cols-3 gap-4">
                  {industries.map((ind) => (
                    <Link
                      key={ind.id}
                      to={`/industries/${ind.slug}`}
                      className="p-3.5 rounded-lg hover:bg-[#EAF4FB]/60 transition-colors"
                    >
                      <div className="text-sm font-semibold text-[#092D5E]">{ind.name}</div>
                      <p className="text-xs text-[#53677D] mt-1 line-clamp-2">{ind.overview}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {activeMega === 'technologies' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 border-r border-slate-100 pr-6">
                  <h3 className="text-sm font-bold text-[#092D5E] mb-2">Technologies & Innovation</h3>
                  <p className="text-xs text-[#53677D] leading-relaxed mb-4">
                    Field diagnostic toolkits, predictive monitoring architectures, and Industrial IoT telemetry.
                  </p>
                  <Link
                    to="/technologies"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#20A9E8] hover:text-[#092D5E]"
                  >
                    <span>Explore Technologies</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="col-span-9 grid grid-cols-3 gap-4">
                  {technologies.map((tech) => (
                    <Link
                      key={tech.id}
                      to={`/technologies/${tech.slug}`}
                      className="p-3.5 rounded-lg hover:bg-[#EAF4FB]/60 transition-colors"
                    >
                      <div className="text-sm font-semibold text-[#092D5E]">{tech.name}</div>
                      <p className="text-xs text-[#53677D] mt-1 line-clamp-2">{tech.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {activeMega === 'insights' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-4 border-r border-slate-100 pr-6">
                  <h3 className="text-sm font-bold text-[#092D5E] mb-2">Projects, Insights & Resources</h3>
                  <p className="text-xs text-[#53677D] leading-relaxed">
                    Explore sample engineering references, technical articles, industry insights, and downloadable technical resources.
                  </p>
                </div>
                <div className="col-span-8 grid grid-cols-3 gap-4">
                  {[
                    { label: 'Project Portfolio', to: '/projects', desc: 'Sample industrial project summaries.' },
                    { label: 'Case Studies', to: '/case-studies', desc: 'Challenge, engineering & outcome briefs.' },
                    { label: 'Technical Articles', to: '/insights', desc: 'Reliability & maintenance engineering guides.' },
                    { label: 'Industry Insights', to: '/insights?category=Industry+Insight', desc: 'Industrial digitalization perspectives.' },
                    { label: 'News & Updates', to: '/news', desc: 'Technology roadmap and company updates.' },
                    { label: 'Resources & Downloads', to: '/resources', desc: 'Datasheets, whitepapers, and checklists.' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="p-3 rounded-lg hover:bg-[#EAF4FB]/60 transition-colors"
                    >
                      <div className="text-sm font-semibold text-[#092D5E]">{item.label}</div>
                      <div className="text-xs text-[#53677D] mt-1">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 max-h-[calc(100vh-4rem)] overflow-y-auto px-4 py-5 space-y-2">
          <Link
            to="/"
            className="block px-3 py-3 text-base font-semibold text-[#092D5E] rounded-lg hover:bg-[#EAF4FB]"
          >
            {copy.nav.home}
          </Link>

          {/* About Accordion */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setMobileExpanded(mobileExpanded === 'about' ? null : 'about')}
              className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-[#092D5E]"
            >
              <span>{copy.nav.about}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === 'about' ? 'rotate-180' : ''}`} />
            </button>
            {mobileExpanded === 'about' && (
              <div className="pl-4 pb-2 space-y-1">
                <Link to="/about/overview" className="block py-2 text-sm text-[#53677D]">Company Overview</Link>
                <Link to="/about/vision-mission" className="block py-2 text-sm text-[#53677D]">Vision & Mission</Link>
                <Link to="/about/values" className="block py-2 text-sm text-[#53677D]">Our Values</Link>
                <Link to="/about/why-valnusa" className="block py-2 text-sm text-[#53677D]">Why VALNUSA</Link>
                <Link to="/about/approach" className="block py-2 text-sm text-[#53677D]">Our Approach</Link>
              </div>
            )}
          </div>

          {/* Solutions Accordion */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setMobileExpanded(mobileExpanded === 'solutions' ? null : 'solutions')}
              className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-[#092D5E]"
            >
              <span>{copy.nav.solutions}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === 'solutions' ? 'rotate-180' : ''}`} />
            </button>
            {mobileExpanded === 'solutions' && (
              <div className="pl-4 pb-2 space-y-1">
                <Link to="/solutions" className="block py-2 text-sm font-medium text-[#20A9E8]">All Solutions</Link>
                {solutions.map((s) => (
                  <Link key={s.id} to={`/solutions/${s.slug}`} className="block py-2 text-sm text-[#53677D]">
                    {s.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Products Accordion */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setMobileExpanded(mobileExpanded === 'products' ? null : 'products')}
              className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-[#092D5E]"
            >
              <span>{copy.nav.products}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === 'products' ? 'rotate-180' : ''}`} />
            </button>
            {mobileExpanded === 'products' && (
              <div className="pl-4 pb-2 space-y-1">
                <Link to="/products" className="block py-2 text-sm font-medium text-[#20A9E8]">All Products</Link>
                <Link to="/products/categories" className="block py-2 text-sm text-[#53677D]">Product Categories</Link>
                <Link to="/products/brands" className="block py-2 text-sm text-[#53677D]">Brands Directory</Link>
                {categories.map((c) => (
                  <Link key={c.id} to={`/products/category/${c.slug}`} className="block py-2 text-sm text-[#53677D]">
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Industries Accordion */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setMobileExpanded(mobileExpanded === 'industries' ? null : 'industries')}
              className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-[#092D5E]"
            >
              <span>{copy.nav.industries}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === 'industries' ? 'rotate-180' : ''}`} />
            </button>
            {mobileExpanded === 'industries' && (
              <div className="pl-4 pb-2 space-y-1">
                {industries.map((i) => (
                  <Link key={i.id} to={`/industries/${i.slug}`} className="block py-2 text-sm text-[#53677D]">
                    {i.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Technologies Accordion */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setMobileExpanded(mobileExpanded === 'technologies' ? null : 'technologies')}
              className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-[#092D5E]"
            >
              <span>{copy.nav.technologies}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === 'technologies' ? 'rotate-180' : ''}`} />
            </button>
            {mobileExpanded === 'technologies' && (
              <div className="pl-4 pb-2 space-y-1">
                {technologies.map((t) => (
                  <Link key={t.id} to={`/technologies/${t.slug}`} className="block py-2 text-sm text-[#53677D]">
                    {t.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Projects & Insights Accordion */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setMobileExpanded(mobileExpanded === 'insights' ? null : 'insights')}
              className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-[#092D5E]"
            >
              <span>{copy.nav.projectsInsights}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === 'insights' ? 'rotate-180' : ''}`} />
            </button>
            {mobileExpanded === 'insights' && (
              <div className="pl-4 pb-2 space-y-1">
                <Link to="/projects" className="block py-2 text-sm text-[#53677D]">Project Portfolio</Link>
                <Link to="/case-studies" className="block py-2 text-sm text-[#53677D]">Case Studies</Link>
                <Link to="/insights" className="block py-2 text-sm text-[#53677D]">Technical Articles & Insights</Link>
                <Link to="/news" className="block py-2 text-sm text-[#53677D]">News & Updates</Link>
                <Link to="/resources" className="block py-2 text-sm text-[#53677D]">Resources & Downloads</Link>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
            <div className="flex items-center justify-between px-3">
              <span className="text-xs font-semibold text-[#53677D]">Language</span>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    language === 'en' ? 'bg-[#092D5E] text-white' : 'text-[#53677D]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('id')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    language === 'id' ? 'bg-[#092D5E] text-white' : 'text-[#53677D]'
                  }`}
                >
                  ID
                </button>
              </div>
            </div>

            <Link
              to="/contact"
              className="w-full py-3.5 text-center text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors"
            >
              {copy.nav.contact}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
