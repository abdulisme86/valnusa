import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Product } from '../types/cms';
import { usePlatform } from '../context/PlatformContext';
import { ResilientImage } from './ResilientImage';

export function ProductCard({ product }: { product: Product }) {
  const { categories, brands, openRfqModal, copy } = usePlatform();

  const category = categories.find((c) => c.slug === product.categorySlug);
  const brand = brands.find((b) => b.slug === product.brandSlug);
  const primaryImage = product.images.find((i) => i.isPrimary) || product.images[0];

  return (
    <article className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 hover:border-[#20A9E8]/70 hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="relative aspect-[4/3] bg-slate-50 overflow-hidden border-b border-slate-100 block"
      >
        <ResilientImage
          src={primaryImage?.url || ''}
          alt={primaryImage?.altText || product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex-1 p-5 flex flex-col justify-between gap-4">
        <div>
          {/* Unboxed clean metadata line (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#53677D] mb-2">
            <span className="font-medium text-[#20A9E8]">{category?.name || product.productType}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{product.sku}</span>
          </div>

          <h3 className="text-base font-bold text-[#092D5E] leading-snug group-hover:text-[#20A9E8] transition-colors">
            <Link to={`/products/${product.slug}`}>{product.name}</Link>
          </h3>

          <p className="text-xs font-medium text-[#53677D] mt-1">
            {brand?.name || product.brandSlug}
          </p>

          <p className="text-sm text-[#53677D] mt-2.5 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#092D5E] hover:text-[#20A9E8] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{copy.productActions.viewDetails}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() =>
              openRfqModal({
                productId: product.id,
                productName: product.name,
                productSku: product.sku,
              })
            }
            className="px-3.5 py-2 text-xs font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {copy.productActions.requestQuotation}
          </button>
        </div>
      </div>
    </article>
  );
}
