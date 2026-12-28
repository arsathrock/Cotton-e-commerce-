import {useState} from 'react';
import {Menu, ShoppingCart, X} from 'lucide-react';
import {buildWhatsAppUrl, COMPANY_INFO} from '../data/catalog';
import {WhatsAppIcon} from './WhatsAppIcon';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  quoteCount: number;
  onOpenQuoteDrawer: () => void;
  isGalleryOpen?: boolean;
}

const NAV_ITEMS = [
  {id: 'home', label: 'Home'},
  {id: 'products', label: 'Products'},
  {id: 'about', label: 'About'},
  {id: 'gallery', label: 'Gallery'},
  {id: 'contact', label: 'Contact'},
];

export function Navbar({
  onNavigateSection,
  quoteCount,
  onOpenQuoteDrawer,
  isGalleryOpen = false,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const generalQuoteUrl = buildWhatsAppUrl(
    `Hello ${COMPANY_INFO.name}, I would like to request a quote for bulk cotton waste and yarn waste.`
  );

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#e5e5e5] ag-slide-down">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-base sm:text-lg font-semibold tracking-tight text-[#111111] whitespace-nowrap shrink-0 cursor-pointer ag-press hover:opacity-75"
        >
          {COMPANY_INFO.name}
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525252]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isGalleryOpen && item.id === 'gallery';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#111111] after:transition-all after:duration-150 ${
                  isActive
                    ? 'text-[#111111] after:w-full'
                    : 'hover:text-[#111111] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Quote Cart + WhatsApp */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenQuoteDrawer}
            aria-label={`Open quote list (${quoteCount} items)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-[12px] border border-[#e5e5e5] text-[#111111] hover:bg-[#f5f5f7] ag-press cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            {quoteCount > 0 && (
              <span
                key={quoteCount}
                className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#15803d] text-white text-[10px] font-semibold leading-none inline-flex items-center justify-center tabular-nums ag-badge-pop"
              >
                {quoteCount}
              </span>
            )}
          </button>

          <a
            href={generalQuoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#15803d] hover:bg-[#166534] rounded-[12px] ag-press whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[12px] border border-[#e5e5e5] text-[#111111] hover:bg-[#f5f5f7] ag-press cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#e5e5e5] bg-white px-5 py-4 ag-slide-down">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="w-full text-left py-2.5 px-3 text-sm font-medium text-[#111111] hover:bg-[#f5f5f7] rounded-[12px] ag-press ag-fade-up cursor-pointer"
                style={{animationDelay: `${idx * 40}ms`}}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-4 pt-3 border-t border-[#e5e5e5] text-xs text-[#525252] space-y-1">
            <p className="font-medium text-[#111111]">Royapuram, Chennai - 600013</p>
            <p>{COMPANY_INFO.email}</p>
          </div>
        </div>
      )}
    </header>
  );
}
