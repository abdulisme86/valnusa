import { useState } from 'react';
import { FileDown } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ResourceDocument } from '../types/cms';

export function ResourcesPage() {
  const { resources, settings } = usePlatform();
  const [selectedType, setSelectedType] = useState<string>('All');

  const types = [
    'All',
    'Company Profile PDF',
    'Product Datasheet',
    'Technical Guide',
    'Whitepaper',
    'Technical Presentation',
    'Industrial Maintenance Guide',
  ];

  const visible = selectedType === 'All'
    ? resources
    : resources.filter((r) => r.resourceType === selectedType);

  function handleDownload(resDoc: ResourceDocument) {
    const content = [
      'VALNUSA — TECHNICAL RESOURCE BRIEF',
      '===================================',
      `Title: ${resDoc.title}`,
      `Document Type: ${resDoc.resourceType}`,
      `Updated: ${resDoc.updatedAt}`,
      '',
      'DESCRIPTION',
      resDoc.description,
      '',
      'NOTE',
      resDoc.isSample
        ? 'This is a structured sample reference document. Upload official PDF datasheets and corporate decks via the Admin CMS.'
        : 'Official VALNUSA Technical Document.',
      '',
      `Contact: ${settings.emailPlaceholder}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resDoc.id}-valnusa-resource.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <SeoHead
        title="Technical Resources, Datasheets & Whitepapers | VALNUSA"
        description="Download VALNUSA corporate profiles, product datasheets, industrial maintenance guides, technical presentations, and whitepapers."
        canonicalPath="/resources"
      />

      <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Resources & Downloads' }]} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#092D5E] tracking-tight">
            Technical Resources & Downloads
          </h1>
          <p className="mt-3 text-base text-[#53677D] max-w-2xl">
            Company profiles, product datasheets, maintenance checklists, whitepapers, and engineering presentations.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedType(t)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                  selectedType === t
                    ? 'bg-[#092D5E] text-white border-[#092D5E]'
                    : 'bg-white text-[#53677D] border-slate-200 hover:border-[#20A9E8]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((res) => (
            <div
              key={res.id}
              className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between"
            >
              <div>
                <div className="text-xs text-[#53677D] mb-2">
                  <span className="font-semibold text-[#20A9E8]">{res.resourceType}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums">{res.updatedAt}</span>
                </div>
                <h2 className="text-base font-bold text-[#092D5E]">{res.title}</h2>
                <p className="mt-2 text-sm text-[#53677D] leading-relaxed">{res.description}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-mono text-[#53677D]">{res.fileSizeLabel}</span>
                <button
                  type="button"
                  onClick={() => handleDownload(res)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
