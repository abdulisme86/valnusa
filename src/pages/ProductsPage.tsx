import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';

export function ProductsPage({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, categories, brands, industries } = usePlatform();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(categorySlug || searchParams.get('cat') || '');
  const [selectedSubcategory, setSelectedSubcategory] = useState(searchParams.get('sub') || '');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || '');
  const [selectedIndustry, setSelectedIndustry] = useState(searchParams.get('ind') || '');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');
  const [sortBy, setSortBy] = useState<'featured' | 'name-asc' | 'brand-asc' | 'sku-asc'>('featured');
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    setSelectedCategory(categorySlug || searchParams.get('cat') || '');
    setSelectedSubcategory(searchParams.get('sub') || '');
    setSelectedBrand(searchParams.get('brand') || '');
    setQuery(searchParams.get('q') || '');
  }, [categorySlug, searchParams]);

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  const productTypes = useMemo(
    () => Array.from(new Set(products.map((p) => p.productType))),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (featuredOnly && !p.isFeatured) return false;
      if (selectedCategory && p.categorySlug !== selectedCategory) return false;
      if (selectedSubcategory && p.subcategorySlug !== selectedSubcategory) return false;
      if (selectedBrand && p.brandSlug !== selectedBrand) return false;
      if (selectedIndustry && !p.industrySlugs.includes(selectedIndustry)) return false;
      if (selectedType && p.productType !== selectedType) return false;

      if (q) {
        const hay = `${p.name} ${p.sku} ${p.modelNumber} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'brand-asc') return a.brandSlug.localeCompare(b.brandSlug);
      return a.sku.localeCompare(b.sku);
    });
  }, [
    featuredOnly,
    products,
    query,
    selectedBrand,
    selectedCategory,
    selectedIndustry,
    selectedSubcategory,
    selectedType,
    sortBy,
  ]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  function resetFilters() {
    setQuery('');
    if (!categorySlug) setSelectedCategory('');
    setSelectedSubcategory('');
    setSelectedBrand('');
    setSelectedIndustry('');
    setSelectedType('');
    setSearchParams({});
  }

  const pageTitle = activeCategoryObj
    ? `${activeCategoryObj.name} | Industrial Products Indonesia | VALNUSA`
    : featuredOnly
      ? 'Featured Industrial Products | VALNUSA Indonesia'
      : 'Industrial Equipment & Instrumentation Catalog | VALNUSA Indonesia';

  const pageDesc = activeCategoryObj
    ? activeCategoryObj.description
    : 'Search and filter VALNUSA industrial pumps, instrumentation, vibration sensors, automation drives, and Industrial IoT hardware for B2B RFQ procurement.';

  return (
    <>
      <SeoHead
        title={pageTitle}
        description={pageDesc}
        canonicalPath={categorySlug ? `/products/category/${categorySlug}` : featuredOnly ? '/products/featured' : '/products'}
      />

      <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Products', to: '/products' },
              ...(activeCategoryObj ? [{ label: activeCategoryObj.name }] : []),
              ...(featuredOnly ? [{ label: 'Featured Products' }] : []),
            ]}
          />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#20A9E8] mb-2">
                B2B Industrial Product Catalog · Request for Quotation (RFQ)
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#092D5E] tracking-tight text-balance">
                {activeCategoryObj
                  ? activeCategoryObj.name
                  : featuredOnly
                    ? 'Featured Industrial Products'
                    : 'Industrial Equipment & Technology Catalog'}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#53677D] leading-relaxed">
                {pageDesc}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <Link
                to="/products/categories"
                className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-[#092D5E] hover:border-[#20A9E8] whitespace-nowrap"
              >
                All Categories
              </Link>
              <Link
                to="/products/brands"
                className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-[#092D5E] hover:border-[#20A9E8] whitespace-nowrap"
              >
                Brands Directory
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-3 space-y-6">
              <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#092D5E]">
                    <SlidersHorizontal className="w-4 h-4 text-[#20A9E8]" aria-hidden="true" />
                    <span>Catalog Filters</span>
                  </div>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#53677D] hover:text-[#092D5E]"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Search by Name, Model, or SKU */}
                <div>
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">
                    Search Name / Model / SKU
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#53677D] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="e.g. CP-400, VNS-SN..."
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <div>
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setSelectedSubcategory('');
                    }}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#20A9E8]"
                  >
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subcategory Filter */}
                {activeCategoryObj && (
                  <div>
                    <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">
                      Subcategory
                    </label>
                    <select
                      value={selectedSubcategory}
                      onChange={(e) => setSelectedSubcategory(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#20A9E8]"
                    >
                      <option value="">All Subcategories</option>
                      {activeCategoryObj.subcategories.map((sub) => (
                        <option key={sub.slug} value={sub.slug}>
                          {sub.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Brand Filter */}
                <div>
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">
                    Brand / Manufacturer
                  </label>
                  <select
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#20A9E8]"
                  >
                    <option value="">All Brands</option>
                    {brands.map((b) => (
                      <option key={b.id} value={b.slug}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Industry Application Filter */}
                <div>
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">
                    Industry Application
                  </label>
                  <select
                    value={selectedIndustry}
                    onChange={(e) => setSelectedIndustry(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#20A9E8]"
                  >
                    <option value="">All Industries</option>
                    {industries.map((ind) => (
                      <option key={ind.id} value={ind.slug}>
                        {ind.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Product Type Filter */}
                <div>
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">
                    Product Type
                  </label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#20A9E8]"
                  >
                    <option value="">All Types</option>
                    {productTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </aside>

            {/* Product Results Grid */}
            <div className="lg:col-span-9 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <p className="text-sm text-[#53677D] tabular-nums">
                  Showing <span className="font-semibold text-[#092D5E]">{visibleProducts.length}</span> of{' '}
                  <span className="font-semibold text-[#092D5E]">{filteredProducts.length}</span> technical items (RFQ basis)
                </p>

                <div className="flex items-center gap-2">
                  <label htmlFor="sort-products" className="text-xs font-semibold text-[#53677D] whitespace-nowrap">
                    Sort by
                  </label>
                  <select
                    id="sort-products"
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value as 'featured' | 'name-asc' | 'brand-asc' | 'sku-asc')
                    }
                    className="px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg bg-white text-[#092D5E] focus:outline-none focus:border-[#20A9E8]"
                  >
                    <option value="featured">Featured First</option>
                    <option value="name-asc">Product Name (A–Z)</option>
                    <option value="brand-asc">Brand (A–Z)</option>
                    <option value="sku-asc">Part Number / SKU</option>
                  </select>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="p-12 rounded-xl border border-slate-200 text-center space-y-3">
                  <h2 className="text-lg font-bold text-[#092D5E]">No Matching Equipment Found</h2>
                  <p className="text-sm text-[#53677D] max-w-md mx-auto">
                    Adjust your catalog filters or submit a custom sourcing request to our engineering procurement desk.
                  </p>
                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="px-4 py-2 text-xs font-semibold border border-slate-300 rounded-lg text-[#092D5E] hover:border-[#20A9E8]"
                    >
                      Clear Filters
                    </button>
                    <Link
                      to="/contact/rfq"
                      className="px-4 py-2 text-xs font-semibold bg-[#092D5E] text-white rounded-lg hover:bg-[#20A9E8]"
                    >
                      Custom Equipment Inquiry
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {visibleProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {visibleCount < filteredProducts.length && (
                    <div className="pt-4 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => prev + 6)}
                        className="px-6 py-2.5 text-sm font-semibold text-[#092D5E] border border-slate-300 hover:border-[#20A9E8] rounded-lg transition-colors"
                      >
                        Load More Products
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
