import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE_DISPLAY,
  getWhatsAppHref,
} from '../config/contact';
import { LegalDocumentType, PageTab } from '../types/navigation';
import { JoyfarmaCrossIcon } from './Header';

interface FooterProps {
  onNavigate: (tab: PageTab) => void;
  onOpenLegal: (doc: LegalDocumentType) => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#0F3557] text-white">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 pt-12 pb-7">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-9 border-b border-white/15">
          {/* Column 1: Brand & Description */}
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="inline-flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-lg"
            >
              <span className="w-7 h-7 rounded-md bg-white text-[#15803D] flex items-center justify-center shrink-0">
                <JoyfarmaCrossIcon className="w-4 h-4" />
              </span>
              <span className="text-[17px] font-extrabold tracking-tight text-white">
                JOYFARMA
              </span>
            </button>
            <p className="mt-3.5 text-[13px] text-slate-200 leading-relaxed max-w-[260px]">
              A sua farmácia de confiança em Luanda.
            </p>
          </div>

          {/* Column 2: Quick Links (2-column subgrid matching reference) */}
          <div className="md:col-span-4">
            <h2 className="text-[14px] font-bold text-white mb-4">
              Links rápidos
            </h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[13px] text-slate-200">
              <button
                type="button"
                onClick={() => onNavigate('inicio')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Início
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contactos')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Contactos
              </button>
              <button
                type="button"
                onClick={() => onNavigate('produtos')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Produtos
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('privacidade')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Termos de Privacidade
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sobre')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Sobre Nós
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('cookies')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Política de Cookies
              </button>
            </div>
          </div>

          {/* Column 3: Direct Contacts */}
          <div className="md:col-span-4">
            <h2 className="text-[14px] font-bold text-white mb-4">
              Contactos
            </h2>
            <ul className="space-y-2.5 text-[13px] text-slate-200">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  WhatsApp: {OFFICIAL_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="hover:text-white transition-colors"
                >
                  {OFFICIAL_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                <span>Camama, Luanda - Angola</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                <span>Horário: Aberto 24h • Todos os dias</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 text-center text-[12px] text-slate-300">
          © 2024 Joyfarma. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
