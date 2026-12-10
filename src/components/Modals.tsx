import { useEffect } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { getPhoneCallHref, getWhatsAppHref } from '../config/contact';
import { CATALOG_PRODUCTS } from '../data/catalog';
import { ProductItem } from '../data/products';
import { LegalDocumentType } from '../types/navigation';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const catalogEntry = CATALOG_PRODUCTS.find((p) => p.id === product.id);
  const categoryLabel = catalogEntry
    ? `${catalogEntry.officialCategory} • ${catalogEntry.subcategory}`
    : product.category;

  const whatsappHref = getWhatsAppHref(
    `Olá Joyfarma! Gostaria de consultar a disponibilidade e o valor de: ${product.name}.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl border border-slate-200/90 shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/80">
          <div className="min-w-0 pr-3">
            <span className="text-[11.5px] font-semibold text-[#15803D] block truncate">
              {categoryLabel}
            </span>
            <h2
              id="product-modal-title"
              className="text-[18px] font-bold text-[#0F3557] leading-snug"
            >
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ficha do produto"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex flex-col sm:flex-row items-center gap-5 bg-[#F4F7F9] rounded-xl border border-slate-200/60 p-4">
            <img
              src={product.image}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              className="w-28 h-28 object-contain bg-white rounded-lg p-2 border border-slate-200/80 shrink-0"
            />
            <div className="space-y-1.5 text-center sm:text-left">
              <p className="text-[14.5px] font-bold text-[#0F3557]">
                {product.dosageOrSize}
              </p>
              <p className="text-[12.5px] text-slate-600">
                Princípio activo / Composição: {product.activeIngredient}
              </p>
              <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#15803D]">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Consulte disponibilidade e valor com a equipa</span>
              </p>
            </div>
          </div>

          <div className="space-y-2.5 text-[13.5px] text-slate-700 leading-relaxed">
            <p>
              <strong className="text-[#0F3557]">Descrição: </strong>
              {product.description}
            </p>
            <p>
              <strong className="text-[#0F3557]">Modo de utilização: </strong>
              {product.usage}
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200/80">
            <a
              href={getPhoneCallHref()}
              aria-label={`Ligar para consultar ${product.name}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#15803D] text-[#15803D] hover:bg-emerald-50 text-[13px] font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Ligar agora</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pedir ${product.name} via WhatsApp`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-[13px] font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Pedir via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  doc: LegalDocumentType;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;

  const isPrivacy = doc === 'privacidade';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-lg w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2
            id="legal-modal-title"
            className="text-[17px] font-bold text-[#0F3557]"
          >
            {isPrivacy ? 'Termos de Privacidade' : 'Política de Cookies'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar informação legal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-3 text-[13.5px] text-slate-700 leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                A <strong>Joyfarma</strong> respeita a privacidade dos seus
                utentes e clientes em Luanda, tratando qualquer informação
                fornecida por telefone, WhatsApp ou e-mail (joyfarma01@gmail.com)
                exclusivamente para aconselhamento farmacêutico e coordenação de
                entregas.
              </p>
              <p>
                Não partilhamos dados pessoais com terceiros alheios ao serviço
                de entrega farmacêutica.
              </p>
            </>
          ) : (
            <>
              <p>
                Este portal institucional da <strong>Joyfarma</strong> utiliza
                apenas armazenamento técnico essencial no navegador para garantir
                uma navegação rápida entre as secções e o funcionamento do mapa
                interactivo da Rotunda do Camama.
              </p>
              <p>
                Não são utilizados cookies publicitários ou de rastreamento
                comercial.
              </p>
            </>
          )}

          <div className="pt-3 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-[13px] font-semibold"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
