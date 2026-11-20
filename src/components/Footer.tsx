import { Link } from 'react-router-dom';
import { usePlatform } from '../context/PlatformContext';

export function Footer() {
  const { solutions, categories, industries, settings, language, setLanguage } = usePlatform();

  return (
    <footer className="bg-white border-t border-slate-200 text-[#092D5E]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          {/* Company Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src="/assets/aistudio/20250124_103947_954e2a8a.jpg"
                alt="VALNUSA - Powered By Excellence"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#53677D] leading-relaxed max-w-sm">
              {settings.positioning}. Integrated Industrial Maintenance, Asset Reliability, Engineering Services, Industrial IoT, and Technical Equipment Supply across Indonesia.
            </p>
            <div className="space-y-1.5 text-xs text-[#53677D] pt-2">
              <p>
                <span className="font-semibold text-[#092D5E]">Address:</span> {settings.addressPlaceholder}
              </p>
              <p>
                <span className="font-semibold text-[#092D5E]">Email:</span> {settings.emailPlaceholder}
              </p>
              <p>
                <span className="font-semibold text-[#092D5E]">Phone:</span> {settings.phonePlaceholder}
              </p>
              <p>
                <span className="font-semibold text-[#092D5E]">WhatsApp Desk:</span> {settings.whatsappPlaceholder}
              </p>
            </div>
          </div>

          {/* Navigation & Solutions */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-[#092D5E]">Company</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#53677D]">
              <li><Link to="/" className="hover:text-[#20A9E8] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#20A9E8] transition-colors">About Us</Link></li>
              <li><Link to="/technologies" className="hover:text-[#20A9E8] transition-colors">Technologies</Link></li>
              <li><Link to="/projects" className="hover:text-[#20A9E8] transition-colors">Projects & Case Studies</Link></li>
              <li><Link to="/insights" className="hover:text-[#20A9E8] transition-colors">Technical Insights</Link></li>
              <li><Link to="/resources" className="hover:text-[#20A9E8] transition-colors">Resources & Downloads</Link></li>
              <li><Link to="/contact" className="hover:text-[#20A9E8] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-[#092D5E]">Solutions</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#53677D]">
              {solutions.map((s) => (
                <li key={s.id}>
                  <Link to={`/solutions/${s.slug}`} className="hover:text-[#20A9E8] transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-[#092D5E]">Products</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#53677D]">
              <li>
                <Link to="/products" className="font-medium text-[#092D5E] hover:text-[#20A9E8] transition-colors">
                  All Products
                </Link>
              </li>
              {categories.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link to={`/products/category/${c.slug}`} className="hover:text-[#20A9E8] transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries & Language */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-[#092D5E]">Industries</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#53677D]">
              {industries.map((ind) => (
                <li key={ind.id}>
                  <Link to={`/industries/${ind.slug}`} className="hover:text-[#20A9E8] transition-colors">
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <div className="text-xs font-semibold text-[#092D5E] mb-2">Language</div>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                    language === 'en' ? 'bg-[#092D5E] text-white' : 'text-[#53677D] hover:text-[#092D5E]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('id')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                    language === 'id' ? 'bg-[#092D5E] text-white' : 'text-[#53677D] hover:text-[#092D5E]'
                  }`}
                >
                  Indonesia
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#53677D]">
          <p>© {new Date().getFullYear()} VALNUSA. All rights reserved. Powered By Excellence.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={settings.linkedinUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#092D5E] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={settings.youtubeUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#092D5E] transition-colors"
            >
              YouTube
            </a>
            <span aria-hidden="true">·</span>
            <Link to="/privacy-policy" className="hover:text-[#092D5E] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#092D5E] transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
