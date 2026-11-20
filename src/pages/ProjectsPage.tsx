import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ResilientImage } from '../components/ResilientImage';
import { NotFoundPage } from './LegalPages';

export function ProjectsPage({ caseStudiesOnly = false }: { caseStudiesOnly?: boolean }) {
  const { slug } = useParams<{ slug?: string }>();
  const { projects, solutions, industries } = usePlatform();

  if (!slug) {
    const items = caseStudiesOnly ? projects.filter((p) => p.isCaseStudy) : projects;
    return (
      <>
        <SeoHead
          title={
            caseStudiesOnly
              ? 'Industrial Case Studies (Sample References) | VALNUSA'
              : 'Project Portfolio (Sample References) | VALNUSA'
          }
          description="Illustrative sample project briefs and case study templates demonstrating VALNUSA maintenance, reliability, and Industrial IoT engineering workflows."
          canonicalPath={caseStudiesOnly ? '/case-studies' : '/projects'}
        />

        <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb
              items={[{ label: caseStudiesOnly ? 'Case Studies' : 'Project Portfolio' }]}
            />
            <p className="text-xs font-semibold text-[#20A9E8] mb-2">
              Illustrative Sample References · Editable in Admin CMS
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#092D5E] tracking-tight">
              {caseStudiesOnly ? 'Technical Case Studies' : 'Project Portfolio'}
            </h1>
            <p className="mt-3 text-base text-[#53677D] max-w-3xl leading-relaxed">
              The briefs below are clearly labeled sample case references demonstrating how VALNUSA documents industrial challenges, engineering scope, and outcomes until verified client project records are published.
            </p>
          </div>
        </section>

        <section className="bg-white py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((proj) => (
              <article
                key={proj.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col"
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
                      <span aria-hidden="true"> · </span>
                      <span>{proj.isSample ? 'Sample Reference' : 'Verified Project'}</span>
                    </div>
                    <h2 className="text-lg font-bold text-[#092D5E] leading-snug">
                      <Link to={`/projects/${proj.slug}`} className="hover:text-[#20A9E8]">
                        {proj.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-sm text-[#53677D] leading-relaxed">{proj.summary}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Link
                      to={`/projects/${proj.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#092D5E] hover:text-[#20A9E8]"
                    >
                      <span>View Project Brief</span>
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

  const project = projects.find((p) => p.slug === slug);
  if (!project) return <NotFoundPage />;

  const relatedSolution = solutions.find((s) => s.slug === project.solutionSlug);
  const relatedIndustry = industries.find((i) => i.slug === project.industrySlug);

  return (
    <>
      <SeoHead
        title={`${project.title} | VALNUSA`}
        description={project.summary}
        canonicalPath={`/projects/${project.slug}`}
        ogImage={project.imageUrl}
      />

      <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Projects', to: '/projects' },
              { label: project.title },
            ]}
          />
          <div className="text-xs text-[#53677D] mb-2">
            <span className="font-semibold text-[#20A9E8]">{project.sector}</span>
            <span aria-hidden="true"> · </span>
            <span>{project.isSample ? 'Sample Reference Content' : 'Project Reference'}</span>
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">{project.publishedAt}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#092D5E] tracking-tight max-w-4xl text-balance">
            {project.title}
          </h1>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
              <ResilientImage
                src={project.imageUrl}
                alt={project.title}
                priority
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#092D5E] mb-2">Overview</h2>
                <p className="text-base text-[#53677D] leading-relaxed">{project.summary}</p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#092D5E] mb-2">Operational Challenge</h2>
                <p className="text-base text-[#53677D] leading-relaxed">{project.challenge}</p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#092D5E] mb-2">Engineering Approach</h2>
                <p className="text-base text-[#53677D] leading-relaxed">
                  {project.engineeringApproach}
                </p>
              </div>
              <div className="p-6 rounded-xl border border-slate-200 bg-[#EAF4FB]/40">
                <h2 className="text-lg font-bold text-[#092D5E] mb-2">Expected / Illustrative Outcome</h2>
                <p className="text-sm sm:text-base text-[#53677D] leading-relaxed">{project.outcome}</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="p-6 rounded-xl border border-slate-200 bg-white space-y-4">
              <h3 className="text-base font-bold text-[#092D5E]">Reference Metadata</h3>
              <div className="text-sm space-y-2 text-[#53677D]">
                <div>
                  <span className="font-semibold text-[#092D5E]">Sector:</span> {project.sector}
                </div>
                {relatedIndustry && (
                  <div>
                    <span className="font-semibold text-[#092D5E]">Industry:</span>{' '}
                    <Link to={`/industries/${relatedIndustry.slug}`} className="text-[#20A9E8] hover:underline">
                      {relatedIndustry.name}
                    </Link>
                  </div>
                )}
                {relatedSolution && (
                  <div>
                    <span className="font-semibold text-[#092D5E]">Solution:</span>{' '}
                    <Link to={`/solutions/${relatedSolution.slug}`} className="text-[#20A9E8] hover:underline">
                      {relatedSolution.title}
                    </Link>
                  </div>
                )}
              </div>
              <div className="pt-3 border-t border-slate-100">
                <Link
                  to="/contact/consultation"
                  className="block w-full text-center py-2.5 text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors"
                >
                  Discuss Similar Scope
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
