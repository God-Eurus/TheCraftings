import { ChevronRight } from 'lucide-react';

interface BreadcrumbsProps {
  parent?: string; // page between Home and this one
  current: string;
}

// First thing on every page but Home. Its top padding clears the fixed nav, and its left edge follows the logo
export default function Breadcrumbs({ parent, current }: BreadcrumbsProps) {
  const links = parent ? ['Home', parent] : ['Home'];

  return (
    <nav aria-label="Breadcrumb" className="max-w-[88rem] mx-auto px-6 md:px-12 lg:px-16 pt-20 md:pt-[88px] font-body text-sm">
      <ol className="flex items-center gap-2">
        {links.map((page) => (
          <li key={page} className="flex items-center gap-2">
            <a href={`#${page}`} className="py-2.5 text-[#CBD2A4]/70 hover:text-white transition-colors">{page}</a>
            <ChevronRight size={14} className="text-[#CBD2A4]/40" aria-hidden />
          </li>
        ))}
        <li aria-current="page" className="min-w-0 truncate text-white">{current}</li>
      </ol>
    </nav>
  );
}
