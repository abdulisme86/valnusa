import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ResilientImage } from '../components/ResilientImage';

export function ProductCategoriesPage() {
  const { categories, products } = usePlatform();

  return (
    <>
      <SeoHead
        title="Product Categories | Industrial Equipment & Instrumentation | VALNUSA"
        description="Browse all 7 industrial product categories and subcategories: Mechanical Equipment, Instrumentation, Sensors, Electrical & Automation, Industrial IoT, Process Filtration, and Spare Parts."
        canonicalPath="/products/categories"
      />

      <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Products', to: '/products' },
              { label: 'Product Categories' },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#092D5E] tracking-tight">
            Industrial Product Categories
          </h1>
          <p className="mt-3 text-base text-[#53677D] max-w-2xl">
            Organized across seven core industrial engineering disciplines to streamline technical specification and RFQ procurement.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {categories.map((cat) => {
            const count = products.filter((p) => p.categorySlug === cat.slug).length;
            return (
              <div
                key={cat.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 rounded-2xl border border-slate-200 bg-white items-start"
              >
                <div className="lg:col-span-4 aspect-[4/3] rounded-xl overflow-hidden border border-slate-100">
                  <ResilientImage
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-2xl font-bold text-[#092D5E]">{cat.name}</h2>
                    <span className="text-xs font-mono text-[#53677D] tabular-nums">
                      {count} Catalog Item{count === 1 ? '' : 's'}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[#53677D] leading-relaxed">
                    {cat.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2">
                    {cat.subcategories.map((sub) => (
                      <Link
                        key={sub.slug}
                        to={`/products/category/${cat.slug}?sub=${sub.slug}`}
                        className="p-3 rounded-lg border border-slate-200 hover:border-[#20A9E8] hover:bg-[#EAF4FB]/40 transition-colors"
                      >
                        <div className="text-xs font-bold text-[#092D5E]">{sub.name}</div>
                        <div className="text-[11px] text-[#53677D] mt-0.5 line-clamp-1">
                          {sub.description}
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="pt-2">
                    <Link
                      to={`/products/category/${cat.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#20A9E8] hover:text-[#092D5E]"
                    >
                      <span>Explore {cat.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export function ProductBrandsPage() {
  const { brands, products } = usePlatform();

  return (
    <>
      <SeoHead
        title="Brand & Manufacturer Directory | VALNUSA Industrial Catalog"
        description="Explore industrial equipment and instrumentation brand entries available through VALNUSA technical procurement."
        canonicalPath="/products/brands"
      />

      <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Products', to: '/products' },
              { label: 'Brands Directory' },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#092D5E] tracking-tight">
            Brand & Manufacturer Directory
          </h1>
          <p className="mt-3 text-base text-[#53677D] max-w-2xl">
            Illustrative manufacturer entries configurable in the Admin CMS to reflect authorized OEM partnerships.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {brands.map((brand) => {
            const count = products.filter((p) => p.brandSlug === brand.slug).length;
            return (
              <div
                key={brand.id}
                className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-[#53677D] mb-2">
                    <span className="font-semibold text-[#20A9E8]">{brand.country}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="tabular-nums">{count} Catalog Item{count === 1 ? '' : 's'}</span>
                  </div>
                  <h2 className="text-xl font-bold text-[#092D5E]">{brand.name}</h2>
                  <p className="mt-2 text-sm text-[#53677D] leading-relaxed">{brand.description}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    to={`/products?brand=${brand.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#092D5E] hover:text-[#20A9E8]"
                  >
                    <span>Filter Catalog by {brand.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
