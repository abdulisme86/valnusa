import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ResilientImage } from '../components/ResilientImage';
import { ProductCard } from '../components/ProductCard';
import { NotFoundPage } from './LegalPages';

export function InsightsPage({ defaultCategory }: { defaultCategory?: string }) {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const { articles, solutions, products } = usePlatform();

  const initialCat = defaultCategory || searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState(initialCat);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  if (!slug) {
    return (
      <>
        <SeoHead
          title="Technical Articles, Industry Insights & News | VALNUSA"
          description="Practical industrial reliability guides, condition monitoring articles, Industrial IoT insights, and VALNUSA technical updates."
          canonicalPath={defaultCategory === 'News & Updates' ? '/news' : '/insights'}
        />

        <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb
              items={[{ label: defaultCategory === 'News & Updates' ? 'News & Updates' : 'Insights & Articles' }]}
            />
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#092D5E] tracking-tight">
              Technical Knowledge & Industry Insights
            </h1>
            <p className="mt-3 text-base text-[#53677D] max-w-2xl">
              Structured engineering guides, reliability best practices, and Industrial IoT architecture notes.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {['All', 'Technical Article', 'Industry Insight', 'News & Updates'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#092D5E] text-white border-[#092D5E]'
                      : 'bg-white text-[#53677D] border-slate-200 hover:border-[#20A9E8]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((art) => (
              <article
                key={art.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col"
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
                    <h2 className="text-lg font-bold text-[#092D5E] leading-snug">
                      <Link to={`/insights/${art.slug}`} className="hover:text-[#20A9E8]">
                        {art.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-sm text-[#53677D] leading-relaxed">{art.excerpt}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Link
                      to={`/insights/${art.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#092D5E] hover:text-[#20A9E8]"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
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

  const article = articles.find((a) => a.slug === slug);
  if (!article) return <NotFoundPage />;

  const relatedSolutions = solutions.filter((s) =>
    article.relatedSolutionSlugs.includes(s.slug),
  );
  const relatedProducts = products.filter((p) =>
    article.relatedProductIds.includes(p.id),
  );

  const techArticleSchema = {
    '@context': 'https://schema.org',
    '@type': article.category === 'Technical Article' ? 'TechArticle' : 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.imageUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: article.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'VALNUSA',
    },
  };

  return (
    <>
      <SeoHead
        title={`${article.title} | VALNUSA Technical Insights`}
        description={article.excerpt}
        canonicalPath={`/insights/${article.slug}`}
        ogType="article"
        ogImage={article.imageUrl}
        schemas={[techArticleSchema]}
      />

      <article className="bg-white">
        <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-10 lg:py-14">
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb
              items={[
                { label: 'Insights & Articles', to: '/insights' },
                { label: article.title },
              ]}
            />
            <div className="text-xs text-[#53677D] mb-3 flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#20A9E8]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>Published <time dateTime={article.publishedAt} className="tabular-nums">{article.publishedAt}</time></span>
              <span aria-hidden="true">·</span>
              <span>Updated <time dateTime={article.updatedAt} className="tabular-nums">{article.updatedAt}</time></span>
              <span aria-hidden="true">·</span>
              <span>{article.readTimeMinutes} min read</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#092D5E] tracking-tight text-balance">
              {article.title}
            </h1>
            <p className="mt-4 text-sm text-[#53677D]">
              By <span className="font-semibold text-[#092D5E]">{article.authorName}</span> — {article.authorRole}
            </p>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
              <ResilientImage
                src={article.imageUrl}
                alt={article.title}
                priority
                className="w-full h-full object-cover"
              />
            </div>

            {/* Introduction */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#092D5E]">Introduction</h2>
              <p className="text-base text-[#53677D] leading-relaxed">{article.introduction}</p>
            </div>

            {/* Main Sections with H2 & H3 Hierarchy */}
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="text-2xl font-bold text-[#092D5E]">{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base text-[#53677D] leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.subsections?.map((sub) => (
                  <div key={sub.heading} className="pt-2 space-y-2">
                    <h3 className="text-lg font-bold text-[#092D5E]">{sub.heading}</h3>
                    <p className="text-base text-[#53677D] leading-relaxed">{sub.content}</p>
                  </div>
                ))}
              </section>
            ))}

            {/* Practical Engineering Takeaways */}
            <section className="p-6 rounded-xl border border-slate-200 bg-[#EAF4FB]/40 space-y-3">
              <h2 className="text-lg font-bold text-[#092D5E]">Practical Technical Takeaways</h2>
              <ul className="space-y-2 text-sm sm:text-base text-[#53677D]">
                {article.practicalTakeaways.map((tip) => (
                  <li key={tip}>· {tip}</li>
                ))}
              </ul>
            </section>

            {/* References */}
            {article.references.length > 0 && (
              <section className="pt-6 border-t border-slate-200 space-y-2">
                <h2 className="text-base font-bold text-[#092D5E]">Technical References</h2>
                <ul className="space-y-1 text-xs sm:text-sm text-[#53677D]">
                  {article.references.map((ref) => (
                    <li key={ref}>· {ref}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Internal Linking to Related Solutions & Products */}
            {(relatedSolutions.length > 0 || relatedProducts.length > 0) && (
              <section className="pt-8 border-t border-slate-200 space-y-8">
                {relatedSolutions.length > 0 && (
                  <div>
                    <h2 className="text-xl font-bold text-[#092D5E] mb-4">Related VALNUSA Solutions</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedSolutions.map((sol) => (
                        <Link
                          key={sol.id}
                          to={`/solutions/${sol.slug}`}
                          className="p-4 rounded-xl border border-slate-200 hover:border-[#20A9E8] transition-colors flex items-center justify-between"
                        >
                          <span className="text-sm font-bold text-[#092D5E]">{sol.title}</span>
                          <ArrowRight className="w-4 h-4 text-[#20A9E8]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {relatedProducts.length > 0 && (
                  <div>
                    <h2 className="text-xl font-bold text-[#092D5E] mb-4">Related Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {relatedProducts.map((p) => (
                        <ProductCard key={p.id} product={p} />
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}
          </div>
        </section>
      </article>
    </>
  );
}
