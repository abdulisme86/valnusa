import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumb({
  items,
  light = false,
}: {
  items: BreadcrumbItem[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          light ? 'text-slate-300' : 'text-[#53677D]'
        }`}
      >
        <li>
          <Link
            to="/"
            className={`transition-colors hover:underline ${
              light ? 'hover:text-white' : 'hover:text-[#092D5E]'
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" aria-hidden="true" />
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`transition-colors hover:underline ${
                    light ? 'hover:text-white' : 'hover:text-[#092D5E]'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={light ? 'text-white' : 'text-[#092D5E]'} aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
