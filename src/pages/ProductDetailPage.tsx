import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FileDown, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ResilientImage } from '../components/ResilientImage';
import { ProductCard } from '../components/ProductCard';
import { NotFoundPage } from './LegalPages';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products, categories, brands, industries, openRfqModal, settings, copy } = usePlatform();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [waNotice, setWaNotice] = useState(false);

  const product = products.find((p) => p.slug === slug);
  if (!product) {
    return <NotFoundPage />;
  }

  const category = categories.find((c) => c.slug === product.categorySlug);
  const subcategory = category?.subcategories.find((s) => s.slug === product.subcategorySlug);
  const brand = brands.find((b) => b.slug === product.brandSlug);
  const relatedProducts = products.filter(
    (p) => product.relatedProductIds.includes(p.id) && p.id !== product.id,
  );
  const matchedIndustries = industries.filter((ind) =>
    product.industrySlugs.includes(ind.slug),
  );

  const currentProduct = product;
  const currentImage = currentProduct.images[activeImageIdx] || currentProduct.images[0];

  function handleDownloadDatasheet() {
    const content = [
      'VALNUSA — TECHNICAL PRODUCT SPECIFICATION BRIEF',
      '=================================================',
      `Product Name: ${currentProduct.name}`,
      `SKU / Part Code: ${currentProduct.sku}`,
      `Model Number: ${currentProduct.modelNumber}`,
      `Brand / Manufacturer: ${brand?.name || currentProduct.brandSlug}`,
      `Category: ${category?.name || currentProduct.categorySlug}${subcategory ? ` / ${subcategory.name}` : ''}`,
      '',
      'SHORT DESCRIPTION',
      currentProduct.shortDescription,
      '',
      'TECHNICAL OVERVIEW',
      currentProduct.technicalDescription,
      '',
      'TECHNICAL SPECIFICATIONS',
      ...currentProduct.specifications.map(
        (s) => `- [${s.specGroup}] ${s.specName}: ${s.specValue}${s.unit ? ` ${s.unit}` : ''}`,
      ),
      '',
      'MAIN FEATURES',
      ...currentProduct.mainFeatures.map((f) => `- ${f}`),
      '',
      'INDUSTRIAL APPLICATIONS',
      ...currentProduct.industrialApplications.map((a) => `- ${a}`),
      '',
      'COMMERCIAL BASIS',
      'B2B Request for Quotation (RFQ). Contact VALNUSA Engineering Sales Desk.',
      `Contact Placeholder: ${settings.emailPlaceholder}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentProduct.sku}-datasheet-brief.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function handleWhatsAppInquiry() {
    const digits = settings.whatsappPlaceholder.replace(/[^0-9]/g, '');
    if (digits.length >= 9 && !settings.whatsappPlaceholder.includes('XXX')) {
      const msg = encodeURIComponent(
        `Hello VALNUSA, I would like to inquire about ${currentProduct.name} (SKU: ${currentProduct.sku}, Model: ${currentProduct.modelNumber}).`,
      );
      window.open(`https://wa.me/${digits}?text=${msg}`, '_blank', 'noopener,noreferrer');
    } else {
      setWaNotice(true);
    }
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    mpn: product.modelNumber,
    category: category?.name || product.productType,
    description: `${product.shortDescription} ${product.technicalDescription}`,
    image: currentImage?.url,
    brand: {
      '@type': 'Brand',
      name: brand?.name || product.brandSlug,
    },
    additionalProperty: product.specifications.map((s) => ({
      '@type': 'PropertyValue',
      name: s.specName,
      value: s.unit ? `${s.specValue} ${s.unit}` : s.specValue,
    })),
  };

  return (
    <>
      <SeoHead
        title={`${product.name} | Industrial Equipment & Technology | VALNUSA`}
        description={`${product.name} (${brand?.name || ''}, Model ${product.modelNumber}) — ${product.shortDescription}`}
        canonicalPath={`/products/${product.slug}`}
        ogType="product"
        ogImage={currentImage?.url}
        schemas={[productSchema]}
      />

      <section className="bg-white border-b border-slate-200 py-8 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Products', to: '/products' },
              ...(category
                ? [{ label: category.name, to: `/products/category/${category.slug}` }]
                : []),
              { label: product.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Image Gallery */}
            <div className="lg:col-span-5 space-y-3">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                <ResilientImage
                  src={currentImage?.url || ''}
                  alt={currentImage?.altText || product.name}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>

              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {product.images.map((img, idx) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-colors ${
                        activeImageIdx === idx
                          ? 'border-[#20A9E8]'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <ResilientImage
                        src={img.url}
                        alt={img.altText}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Summary & B2B Procurement Actions */}
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs text-[#53677D] flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#20A9E8]">{category?.name}</span>
                {subcategory && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span>{subcategory.name}</span>
                  </>
                )}
                {product.isSample && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Sample Catalog Entry</span>
                  </>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#092D5E] tracking-tight text-balance">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#53677D] pb-4 border-b border-slate-200">
                <div>
                  <span className="font-semibold text-[#092D5E]">SKU:</span>{' '}
                  <span className="font-mono">{product.sku}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#092D5E]">Model:</span>{' '}
                  <span className="font-mono">{product.modelNumber}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#092D5E]">Brand:</span>{' '}
                  <span>{brand?.name || product.brandSlug}</span>
                </div>
              </div>

              <p className="text-base text-[#53677D] leading-relaxed">
                {product.shortDescription}
              </p>

              <p className="text-sm text-[#53677D] leading-relaxed">
                {product.technicalDescription}
              </p>

              <div className="p-4 rounded-xl bg-[#EAF4FB]/60 border border-[#20A9E8]/25 text-xs text-[#092D5E]">
                {copy.productActions.rfqNotice}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openRfqModal({
                      productId: product.id,
                      productName: product.name,
                      productSku: product.sku,
                    })
                  }
                  className="px-6 py-3.5 text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors whitespace-nowrap"
                >
                  {copy.productActions.requestQuotation}
                </button>

                <Link
                  to={`/contact/technical-inquiry?product=${encodeURIComponent(product.name)}`}
                  className="px-5 py-3.5 text-sm font-semibold text-[#092D5E] bg-white border border-slate-300 hover:border-[#20A9E8] rounded-lg transition-colors whitespace-nowrap"
                >
                  {copy.productActions.technicalInquiry}
                </Link>

                <button
                  type="button"
                  onClick={handleDownloadDatasheet}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#092D5E] bg-[#EAF4FB] hover:bg-[#20A9E8]/20 rounded-lg transition-colors whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4 text-[#20A9E8]" aria-hidden="true" />
                  <span>{copy.productActions.downloadDatasheet}</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#092D5E] border border-slate-300 hover:border-[#20A9E8] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#20A9E8]" aria-hidden="true" />
                  <span>{copy.productActions.whatsappInquiry}</span>
                </button>
              </div>

              {waNotice && (
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-[#53677D]">
                  Official WhatsApp number placeholder ({settings.whatsappPlaceholder}) is not yet configured in Website Settings. Please submit a Technical Inquiry or Request for Quotation above.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Specifications, Features, Applications */}
      <section className="bg-[#EAF4FB]/30 py-12 lg:py-16 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Technical Specifications Table */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
              <h2 className="text-base font-bold text-[#092D5E]">Technical Specifications</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-white border-b border-slate-200 text-xs text-[#53677D]">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Group</th>
                    <th className="px-6 py-3 font-semibold">Parameter</th>
                    <th className="px-6 py-3 font-semibold">Specification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {product.specifications.map((spec) => (
                    <tr key={spec.id} className="hover:bg-[#EAF4FB]/30">
                      <td className="px-6 py-3 text-xs font-medium text-[#53677D]">
                        {spec.specGroup}
                      </td>
                      <td className="px-6 py-3 font-semibold text-[#092D5E]">{spec.specName}</td>
                      <td className="px-6 py-3 font-mono tabular-nums text-[#092D5E]">
                        {spec.specValue} {spec.unit || ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Features & Industrial Applications */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-white">
              <h2 className="text-base font-bold text-[#092D5E] mb-3">Main Features</h2>
              <ul className="space-y-2.5 text-sm text-[#53677D]">
                {product.mainFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#20A9E8] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-white">
              <h2 className="text-base font-bold text-[#092D5E] mb-3">Industrial Applications</h2>
              <ul className="space-y-2 text-sm text-[#53677D]">
                {product.industrialApplications.map((app) => (
                  <li key={app}>· {app}</li>
                ))}
              </ul>

              {matchedIndustries.length > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <div className="text-xs font-semibold text-[#092D5E] mb-2">Applicable Sectors</div>
                  <div className="flex flex-wrap gap-2">
                    {matchedIndustries.map((ind) => (
                      <Link
                        key={ind.id}
                        to={`/industries/${ind.slug}`}
                        className="text-xs font-semibold text-[#20A9E8] hover:text-[#092D5E] inline-flex items-center gap-1"
                      >
                        <span>{ind.name}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-white py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#092D5E] mb-6">Related Equipment & Sensors</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
