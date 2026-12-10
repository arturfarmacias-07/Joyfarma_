import { useState } from 'react';
import { MapPin, Menu, Phone, X } from 'lucide-react';
import { getPhoneCallHref } from '../config/contact';
import { NAV_ITEMS, PageTab } from '../types/navigation';

interface HeaderProps {
  activeTab: PageTab;
  onNavigate: (tab: PageTab) => void;
}

export function JoyfarmaCrossIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.5 4.5H14.5V9.5H19.5V14.5H14.5V19.5H9.5V14.5H4.5V9.5H9.5V4.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Header({
  activeTab,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: PageTab) => {
    onNavigate(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-[70px] flex items-center justify-between gap-3">
        {/* Left: Brand Mark */}
        <button
          type="button"
          onClick={() => handleNavClick('inicio')}
          className="flex items-center gap-2.5 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] rounded-lg shrink-0"
          aria-label="JOYFARMA - Ir para Início"
        >
          <span className="w-9 h-9 rounded-lg bg-[#15803D] text-white flex items-center justify-center shrink-0 shadow-xs">
            <JoyfarmaCrossIcon className="w-5 h-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-[16px] sm:text-[18px] font-extrabold tracking-tight text-[#0F3557] leading-none whitespace-nowrap">
              JOYFARMA
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 leading-none mt-1 whitespace-nowrap">
              <MapPin className="w-3 h-3 text-[#15803D] shrink-0" aria-hidden="true" />
              <span>Luanda, Angola</span>
            </span>
          </span>
        </button>

        {/* Center: Primary Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[14px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                  isActive
                    ? 'font-semibold text-[#15803D]'
                    : 'font-medium text-[#0F172A] hover:text-[#15803D]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#15803D] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={getPhoneCallHref()}
            aria-label="Ligar para a Joyfarma"
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-[#0F3557] hover:border-[#15803D] hover:text-[#15803D] hover:bg-emerald-50/40 text-[12.5px] sm:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            <Phone className="w-3.5 h-3.5 text-[#15803D] shrink-0" aria-hidden="true" />
            <span>Ligar</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-[#0F3557] hover:bg-slate-50 shrink-0"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menu móvel"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-50 text-[#15803D] font-semibold'
                    : 'text-[#0F172A] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
