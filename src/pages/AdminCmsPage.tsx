import React, { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Award,
  Wrench,
  Factory,
  Cpu,
  Briefcase,
  FileText,
  Download,
  Mail,
  ClipboardList,
  Settings,
  Globe,
  LogOut,
  Plus,
  Trash2,
  Save,
  Lock,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { CmsDatabase, Product, SeoMetadataEntry } from '../types/cms';

type AdminModule =
  | 'overview'
  | 'products'
  | 'categories'
  | 'brands'
  | 'solutions'
  | 'industries'
  | 'technologies'
  | 'projects'
  | 'articles'
  | 'resources'
  | 'inquiries'
  | 'rfqs'
  | 'settings'
  | 'seo';

const MODULES: { id: AdminModule; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: '1. Dashboard Overview', icon: LayoutDashboard },
  { id: 'products', label: '2. Product Management', icon: Package },
  { id: 'categories', label: '3. Product Categories', icon: FolderTree },
  { id: 'brands', label: '4. Brand Management', icon: Award },
  { id: 'solutions', label: '5. Solution Management', icon: Wrench },
  { id: 'industries', label: '6. Industry Management', icon: Factory },
  { id: 'technologies', label: '7. Technology Management', icon: Cpu },
  { id: 'projects', label: '8. Project Management', icon: Briefcase },
  { id: 'articles', label: '9. Article Management', icon: FileText },
  { id: 'resources', label: '10. Resources & Downloads', icon: Download },
  { id: 'inquiries', label: '11. Customer Inquiries', icon: Mail },
  { id: 'rfqs', label: '12. RFQ Management', icon: ClipboardList },
  { id: 'settings', label: '13. Website Settings', icon: Settings },
  { id: 'seo', label: '14. SEO Management', icon: Globe },
];

export function AdminCmsPage() {
  const { refreshPublicData } = usePlatform();
  const [token, setToken] = useState<string>(() => sessionStorage.getItem('valnusa_cms_token') || '');
  const [statusInfo, setStatusInfo] = useState<{
    persistenceMode: string;
    supabaseConfigured: boolean;
    adminAuthConfigured: boolean;
    message: string;
  } | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeModule, setActiveModule] = useState<AdminModule>('overview');
  const [db, setDb] = useState<CmsDatabase | null>(null);
  const [loadingDb, setLoadingDb] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState('');

  // Inline creation states
  const [newProdName, setNewProdName] = useState('');
  const [newProdSku, setNewProdSku] = useState('');
  const [newProdModel, setNewProdModel] = useState('');
  const [newProdCat, setNewProdCat] = useState('mechanical-equipment');
  const [newProdBrand, setNewProdBrand] = useState('valnusa-engineered-systems');
  const [newProdDesc, setNewProdDesc] = useState('');

  const [newBrandName, setNewBrandName] = useState('');
  const [newBrandCountry, setNewBrandCountry] = useState('');

  const [newSeoRoute, setNewSeoRoute] = useState('');
  const [newSeoTitle, setNewSeoTitle] = useState('');
  const [newSeoDesc, setNewSeoDesc] = useState('');
  const [newSeoKeyword, setNewSeoKeyword] = useState('');

  useEffect(() => {
    fetch('/api/cms/status')
      .then((r) => r.json())
      .then((d) => setStatusInfo(d))
      .catch(() => {});
  }, []);

  const fetchDatabase = useCallback(async (authToken: string) => {
    setLoadingDb(true);
    try {
      const res = await fetch('/api/cms/database', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        sessionStorage.removeItem('valnusa_cms_token');
        setToken('');
        return;
      }
      const data = await res.json();
      setDb(data.database);
      if (data.persistence) setStatusInfo(data.persistence);
    } finally {
      setLoadingDb(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      fetchDatabase(token);
    }
  }, [token, fetchDatabase]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/cms/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || 'Authentication failed.');
      return;
    }
    sessionStorage.setItem('valnusa_cms_token', data.token);
    setToken(data.token);
  }

  async function handlePrototypeLogin() {
    setAuthError('');
    const res = await fetch('/api/cms/prototype-login', { method: 'POST' });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || 'Prototype session initialization is disabled.');
      return;
    }
    sessionStorage.setItem('valnusa_cms_token', data.token);
    setToken(data.token);
  }

  async function handleLogout() {
    await fetch('/api/cms/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    sessionStorage.removeItem('valnusa_cms_token');
    setToken('');
    setDb(null);
  }

  async function saveCollection<K extends keyof CmsDatabase>(collection: K, data: CmsDatabase[K]) {
    setSaveFeedback('');
    const res = await fetch(`/api/cms/collection/${collection}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ data }),
    });
    if (res.ok && db) {
      setDb({ ...db, [collection]: data });
      setSaveFeedback(`Saved ${collection} changes.`);
      await refreshPublicData();
      setTimeout(() => setSaveFeedback(''), 3000);
    }
  }

  if (!token) {
    return (
      <>
        <SeoHead title="VALNUSA CMS Portal" description="Protected Administration Console" noIndex />
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#EAF4FB] flex items-center justify-center text-[#092D5E]">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#092D5E]">VALNUSA Admin CMS</h1>
                <p className="text-xs text-[#53677D]">Role-Based Content & Catalog Console</p>
              </div>
            </div>

            {statusInfo && (
              <div className="p-3.5 rounded-lg border border-slate-200 bg-[#EAF4FB]/50 text-xs text-[#092D5E] space-y-1">
                <div className="font-semibold">
                  Persistence Mode:{' '}
                  <span className="font-mono">
                    {statusInfo.supabaseConfigured ? 'Supabase PostgreSQL' : 'In-Memory Prototype'}
                  </span>
                </div>
                <p className="text-[#53677D]">{statusInfo.message}</p>
              </div>
            )}

            {authError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {authError}
              </div>
            )}

            {statusInfo?.adminAuthConfigured ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1">
                    Administrator Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1">
                    Access Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors"
                >
                  Sign In to CMS
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-[#53677D] leading-relaxed">
                  Server environment variable <code className="font-mono">ADMIN_PASSWORD</code> is not set. In development prototype mode, you can initialize a temporary local admin session to evaluate all 14 CMS modules.
                </p>
                <button
                  type="button"
                  onClick={handlePrototypeLogin}
                  className="w-full py-3 text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors"
                >
                  Initialize Prototype Admin Session
                </button>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SeoHead title="VALNUSA Admin CMS" description="Content Management System" noIndex />
      <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row text-[#092D5E]">
        {/* Sidebar */}
        <aside className="w-full lg:w-[260px] bg-white border-b lg:border-b-0 lg:border-r border-slate-200 shrink-0 flex flex-col">
          <div className="p-5 border-b border-slate-200 flex items-center justify-between">
            <div>
              <div className="text-sm font-extrabold text-[#092D5E]">VALNUSA CMS</div>
              <div className="text-[11px] text-[#53677D] font-mono">
                {statusInfo?.supabaseConfigured ? 'PostgreSQL Connected' : 'Prototype Store'}
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign Out"
              className="p-2 text-[#53677D] hover:text-red-600 rounded-lg border border-slate-200"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          <nav className="p-3 space-y-1 overflow-x-auto lg:overflow-y-auto flex lg:block gap-1">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModule(mod.id)}
                  className={`flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 lg:w-full text-left ${
                    activeModule === mod.id
                      ? 'bg-[#092D5E] text-white'
                      : 'text-[#53677D] hover:bg-[#EAF4FB] hover:text-[#092D5E]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 flex flex-col min-w-0">
          <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm font-semibold text-[#092D5E]">
              CMS / {MODULES.find((m) => m.id === activeModule)?.label}
            </div>
            <div className="flex items-center gap-3">
              {saveFeedback && (
                <span className="text-xs font-semibold text-[#20A9E8]">{saveFeedback}</span>
              )}
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg hover:border-[#20A9E8]"
              >
                View Public Site
              </a>
            </div>
          </header>

          <div className="p-6 space-y-6">
            {loadingDb || !db ? (
              <div className="p-8 bg-white border border-slate-200 rounded-xl text-sm text-[#53677D]">
                Loading CMS database records...
              </div>
            ) : (
              <>
                {/* 1. Dashboard Overview */}
                {activeModule === 'overview' && (
                  <div className="space-y-6">
                    <div className="p-4 rounded-xl border border-slate-200 bg-white text-xs text-[#53677D]">
                      <span className="font-bold text-[#092D5E]">Storage Status: </span>
                      {statusInfo?.message}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {[
                        { label: 'Products', value: db.products.length },
                        { label: 'Categories', value: db.categories.length },
                        { label: 'Solutions', value: db.solutions.length },
                        { label: 'Industries', value: db.industries.length },
                        { label: 'Projects', value: db.projects.length },
                        { label: 'Articles', value: db.articles.length },
                        { label: 'Customer Inquiries', value: db.inquiries.length },
                        { label: 'RFQ Requests', value: db.rfqs.length },
                      ].map((stat) => (
                        <div key={stat.label} className="p-5 bg-white border border-slate-200 rounded-xl">
                          <div className="text-xs font-semibold text-[#53677D]">{stat.label}</div>
                          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#092D5E] mt-1">
                            {stat.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Product Management */}
                {activeModule === 'products' && (
                  <div className="space-y-6">
                    <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-4">
                      <h2 className="text-sm font-bold text-[#092D5E]">Add New Catalog Product</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          placeholder="Product Name *"
                          value={newProdName}
                          onChange={(e) => setNewProdName(e.target.value)}
                          className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="SKU (e.g. VNS-ME-500) *"
                          value={newProdSku}
                          onChange={(e) => setNewProdSku(e.target.value)}
                          className="px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="Model Number *"
                          value={newProdModel}
                          onChange={(e) => setNewProdModel(e.target.value)}
                          className="px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                        />
                        <select
                          value={newProdCat}
                          onChange={(e) => setNewProdCat(e.target.value)}
                          className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                        >
                          {db.categories.map((c) => (
                            <option key={c.id} value={c.slug}>{c.name}</option>
                          ))}
                        </select>
                        <select
                          value={newProdBrand}
                          onChange={(e) => setNewProdBrand(e.target.value)}
                          className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                        >
                          {db.brands.map((b) => (
                            <option key={b.id} value={b.slug}>{b.name}</option>
                          ))}
                        </select>
                        <input
                          type="text"
                          placeholder="Short technical description *"
                          value={newProdDesc}
                          onChange={(e) => setNewProdDesc(e.target.value)}
                          className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (!newProdName || !newProdSku || !newProdModel || !newProdDesc) return;
                          const slug = newProdName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                          const created: Product = {
                            id: `prod-${Date.now()}`,
                            slug,
                            name: newProdName,
                            sku: newProdSku,
                            modelNumber: newProdModel,
                            productType: 'Equipment',
                            categorySlug: newProdCat,
                            subcategorySlug: db.categories.find((c) => c.slug === newProdCat)?.subcategories[0]?.slug || '',
                            brandSlug: newProdBrand,
                            shortDescription: newProdDesc,
                            technicalDescription: newProdDesc,
                            mainFeatures: ['Configurable specification entry'],
                            industrialApplications: ['Industrial plant operations'],
                            industrySlugs: ['oil-and-gas'],
                            images: [
                              {
                                id: `img-${Date.now()}`,
                                url: '/src/assets/images/product_industrial_pump_1795148479680.jpg',
                                altText: newProdName,
                                isPrimary: true,
                              },
                            ],
                            specifications: [
                              { id: `sp-${Date.now()}`, specGroup: 'General', specName: 'Model Code', specValue: newProdModel },
                            ],
                            datasheetTitle: `${newProdSku} Technical Brief`,
                            relatedProductIds: [],
                            isFeatured: false,
                            isPublished: true,
                            isSample: false,
                          };
                          saveCollection('products', [created, ...db.products]);
                          setNewProdName('');
                          setNewProdSku('');
                          setNewProdModel('');
                          setNewProdDesc('');
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Product</span>
                      </button>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 border-b border-slate-200 text-[#53677D]">
                          <tr>
                            <th className="px-4 py-3 font-semibold">SKU</th>
                            <th className="px-4 py-3 font-semibold">Product Name</th>
                            <th className="px-4 py-3 font-semibold">Category</th>
                            <th className="px-4 py-3 font-semibold">Featured</th>
                            <th className="px-4 py-3 font-semibold">Published</th>
                            <th className="px-4 py-3 font-semibold text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {db.products.map((prod) => (
                            <tr key={prod.id} className="hover:bg-slate-50">
                              <td className="px-4 py-3 font-mono">{prod.sku}</td>
                              <td className="px-4 py-3 font-semibold text-[#092D5E]">{prod.name}</td>
                              <td className="px-4 py-3 text-[#53677D]">{prod.categorySlug}</td>
                              <td className="px-4 py-3">
                                <button
                                  type="button"
                                  onClick={() =>
                                    saveCollection(
                                      'products',
                                      db.products.map((p) =>
                                        p.id === prod.id ? { ...p, isFeatured: !p.isFeatured } : p,
                                      ),
                                    )
                                  }
                                  className={`px-2.5 py-1 rounded text-[11px] font-semibold ${
                                    prod.isFeatured ? 'bg-[#EAF4FB] text-[#092D5E]' : 'bg-slate-100 text-[#53677D]'
                                  }`}
                                >
                                  {prod.isFeatured ? 'Featured' : 'Standard'}
                                </button>
                              </td>
                              <td className="px-4 py-3">
                                <button
                                  type="button"
                                  onClick={() =>
                                    saveCollection(
                                      'products',
                                      db.products.map((p) =>
                                        p.id === prod.id ? { ...p, isPublished: !p.isPublished } : p,
                                      ),
                                    )
                                  }
                                  className={`px-2.5 py-1 rounded text-[11px] font-semibold ${
                                    prod.isPublished ? 'bg-[#092D5E] text-white' : 'bg-slate-200 text-[#53677D]'
                                  }`}
                                >
                                  {prod.isPublished ? 'Published' : 'Draft'}
                                </button>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <button
                                  type="button"
                                  onClick={() =>
                                    saveCollection(
                                      'products',
                                      db.products.filter((p) => p.id !== prod.id),
                                    )
                                  }
                                  className="text-red-600 hover:text-red-800 p-1"
                                  aria-label={`Delete ${prod.name}`}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 3. Categories */}
                {activeModule === 'categories' && (
                  <div className="space-y-4">
                    {db.categories.map((cat) => (
                      <div key={cat.id} className="p-5 bg-white border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="text-sm font-bold text-[#092D5E]">{cat.name}</div>
                          <div className="text-xs text-[#53677D] mt-1">
                            Subcategories: {cat.subcategories.map((s) => s.name).join(' · ')}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            saveCollection(
                              'categories',
                              db.categories.map((c) =>
                                c.id === cat.id ? { ...c, isPublished: !c.isPublished } : c,
                              ),
                            )
                          }
                          className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${
                            cat.isPublished ? 'bg-[#092D5E] text-white' : 'bg-slate-200 text-[#53677D]'
                          }`}
                        >
                          {cat.isPublished ? 'Published' : 'Unpublished'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* 4. Brands */}
                {activeModule === 'brands' && (
                  <div className="space-y-6">
                    <div className="p-5 bg-white border border-slate-200 rounded-xl flex flex-wrap gap-3 items-center">
                      <input
                        type="text"
                        placeholder="Brand Name"
                        value={newBrandName}
                        onChange={(e) => setNewBrandName(e.target.value)}
                        className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                      <input
                        type="text"
                        placeholder="Country / Origin"
                        value={newBrandCountry}
                        onChange={(e) => setNewBrandCountry(e.target.value)}
                        className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newBrandName) return;
                          const slug = newBrandName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                          saveCollection('brands', [
                            ...db.brands,
                            {
                              id: `brand-${Date.now()}`,
                              slug,
                              name: newBrandName,
                              country: newBrandCountry || 'Indonesia',
                              description: 'Added via VALNUSA Admin CMS.',
                              isPublished: true,
                            },
                          ]);
                          setNewBrandName('');
                          setNewBrandCountry('');
                        }}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#092D5E] rounded-lg"
                      >
                        Add Brand
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {db.brands.map((b) => (
                        <div key={b.id} className="p-5 bg-white border border-slate-200 rounded-xl flex items-start justify-between gap-3">
                          <div>
                            <div className="text-sm font-bold text-[#092D5E]">{b.name}</div>
                            <div className="text-xs text-[#20A9E8] mt-0.5">{b.country}</div>
                            <p className="text-xs text-[#53677D] mt-2">{b.description}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              saveCollection(
                                'brands',
                                db.brands.map((item) =>
                                  item.id === b.id ? { ...item, isPublished: !item.isPublished } : item,
                                ),
                              )
                            }
                            className="px-2.5 py-1 text-xs font-semibold border border-slate-200 rounded"
                          >
                            {b.isPublished ? 'Active' : 'Hidden'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5, 6, 7, 8, 9, 10 Generic Toggle & Quick Edit Panels */}
                {(activeModule === 'solutions' ||
                  activeModule === 'industries' ||
                  activeModule === 'technologies' ||
                  activeModule === 'projects' ||
                  activeModule === 'articles' ||
                  activeModule === 'resources') && (
                  <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
                    {(db[activeModule] as Array<{ id: string; title?: string; name?: string; isPublished: boolean }>).map(
                      (item) => (
                        <div key={item.id} className="p-4 flex items-center justify-between gap-4">
                          <div>
                            <div className="text-sm font-bold text-[#092D5E]">
                              {item.title || item.name}
                            </div>
                            <div className="text-xs font-mono text-[#53677D]">{item.id}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                const updated = (db[activeModule] as any[]).map((x) =>
                                  x.id === item.id ? { ...x, isPublished: !x.isPublished } : x,
                                );
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                saveCollection(activeModule, updated as any);
                              }}
                              className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${
                                item.isPublished
                                  ? 'bg-[#092D5E] text-white'
                                  : 'bg-slate-200 text-[#53677D]'
                              }`}
                            >
                              {item.isPublished ? 'Published' : 'Unpublished'}
                            </button>
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                )}

                {/* 11. Customer Inquiries */}
                {activeModule === 'inquiries' && (
                  <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                    {db.inquiries.length === 0 ? (
                      <div className="p-8 text-center text-sm text-[#53677D]">
                        No customer inquiries submitted in this session yet. Test submitting one via the Contact Us page.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {db.inquiries.map((inq) => (
                          <div key={inq.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                              <div className="text-xs text-[#20A9E8] font-semibold">
                                {inq.inquiryType.toUpperCase()} · {inq.companyName} · {inq.email}
                              </div>
                              <div className="text-sm font-bold text-[#092D5E] mt-1">{inq.subject}</div>
                              <p className="text-xs text-[#53677D] mt-1">{inq.message}</p>
                            </div>
                            <select
                              value={inq.status}
                              onChange={(e) =>
                                saveCollection(
                                  'inquiries',
                                  db.inquiries.map((item) =>
                                    item.id === inq.id
                                      ? { ...item, status: e.target.value as typeof inq.status }
                                      : item,
                                  ),
                                )
                              }
                              className="px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg bg-white"
                            >
                              <option value="new">New</option>
                              <option value="in_review">In Review</option>
                              <option value="responded">Responded</option>
                              <option value="closed">Closed</option>
                            </select>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 12. RFQ Management */}
                {activeModule === 'rfqs' && (
                  <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                    {db.rfqs.length === 0 ? (
                      <div className="p-8 text-center text-sm text-[#53677D]">
                        No quotation requests submitted in this session yet. Click "Request Quotation" on any product to test.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {db.rfqs.map((rfq) => (
                          <div key={rfq.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                              <div className="text-xs font-mono text-[#20A9E8]">
                                {rfq.productSku} · Qty: {rfq.quantity} · {rfq.companyName}
                              </div>
                              <div className="text-sm font-bold text-[#092D5E] mt-1">{rfq.productName}</div>
                              <div className="text-xs text-[#53677D] mt-1">
                                Requested by {rfq.fullName} ({rfq.email}) · {rfq.technicalNotes || 'No technical notes'}
                              </div>
                            </div>
                            <select
                              value={rfq.status}
                              onChange={(e) =>
                                saveCollection(
                                  'rfqs',
                                  db.rfqs.map((item) =>
                                    item.id === rfq.id
                                      ? { ...item, status: e.target.value as typeof rfq.status }
                                      : item,
                                  ),
                                )
                              }
                              className="px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg bg-white"
                            >
                              <option value="pending">Pending</option>
                              <option value="quoted">Quoted</option>
                              <option value="archived">Archived</option>
                            </select>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 13. Website Settings */}
                {activeModule === 'settings' && (
                  <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4 max-w-2xl">
                    <h2 className="text-base font-bold text-[#092D5E]">Corporate Identity & Contact Placeholders</h2>
                    <div className="space-y-3">
                      {[
                        { key: 'addressPlaceholder', label: 'Official Address' },
                        { key: 'phonePlaceholder', label: 'Office Telephone' },
                        { key: 'emailPlaceholder', label: 'Official Corporate Email' },
                        { key: 'whatsappPlaceholder', label: 'WhatsApp Technical Desk' },
                        { key: 'businessHoursPlaceholder', label: 'Operating Hours' },
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-xs font-semibold text-[#092D5E] mb-1">
                            {field.label}
                          </label>
                          <input
                            type="text"
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            value={(db.settings as any)[field.key]}
                            onChange={(e) =>
                              setDb({
                                ...db,
                                settings: { ...db.settings, [field.key]: e.target.value },
                              })
                            }
                            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => saveCollection('settings', db.settings)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Website Settings</span>
                    </button>
                  </div>
                )}

                {/* 14. SEO Management */}
                {activeModule === 'seo' && (
                  <div className="space-y-6">
                    <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3">
                      <h2 className="text-sm font-bold text-[#092D5E]">Add / Override Page SEO Metadata</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Route Path (e.g. /solutions/asset-reliability)"
                          value={newSeoRoute}
                          onChange={(e) => setNewSeoRoute(e.target.value)}
                          className="px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="Focus Keyword"
                          value={newSeoKeyword}
                          onChange={(e) => setNewSeoKeyword(e.target.value)}
                          className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="SEO Title (30-60 chars)"
                          value={newSeoTitle}
                          onChange={(e) => setNewSeoTitle(e.target.value)}
                          className="px-3 py-2 text-sm border border-slate-300 rounded-lg sm:col-span-2"
                        />
                        <textarea
                          rows={2}
                          placeholder="Meta Description (120-160 chars)"
                          value={newSeoDesc}
                          onChange={(e) => setNewSeoDesc(e.target.value)}
                          className="px-3 py-2 text-sm border border-slate-300 rounded-lg sm:col-span-2"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (!newSeoRoute || !newSeoTitle || !newSeoDesc) return;
                          const entry: SeoMetadataEntry = {
                            routePath: newSeoRoute.startsWith('/') ? newSeoRoute : `/${newSeoRoute}`,
                            seoTitle: newSeoTitle,
                            metaDescription: newSeoDesc,
                            focusKeyword: newSeoKeyword,
                            secondaryKeywords: [],
                            canonicalUrl: newSeoRoute,
                            ogTitle: newSeoTitle,
                            ogDescription: newSeoDesc,
                            ogImage: '/src/assets/images/hero_industrial_plant_1795148479451.jpg',
                            imageAltText: 'VALNUSA industrial operations',
                            robotsIndex: true,
                          };
                          const updated = [
                            entry,
                            ...db.seoEntries.filter((e) => e.routePath !== entry.routePath),
                          ];
                          saveCollection('seoEntries', updated);
                          setNewSeoRoute('');
                          setNewSeoTitle('');
                          setNewSeoDesc('');
                          setNewSeoKeyword('');
                        }}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#092D5E] rounded-lg"
                      >
                        Save SEO Rule
                      </button>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
                      {db.seoEntries.map((seo) => (
                        <div key={seo.routePath} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <div className="text-xs font-mono text-[#20A9E8]">{seo.routePath}</div>
                            <div className="text-sm font-bold text-[#092D5E] mt-0.5">{seo.seoTitle}</div>
                            <div className="text-xs text-[#53677D] mt-0.5">{seo.metaDescription}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              saveCollection(
                                'seoEntries',
                                db.seoEntries.map((item) =>
                                  item.routePath === seo.routePath
                                    ? { ...item, robotsIndex: !item.robotsIndex }
                                    : item,
                                ),
                              )
                            }
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg shrink-0 ${
                              seo.robotsIndex ? 'bg-[#092D5E] text-white' : 'bg-slate-200 text-[#53677D]'
                            }`}
                          >
                            {seo.robotsIndex ? 'Index' : 'Noindex'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
