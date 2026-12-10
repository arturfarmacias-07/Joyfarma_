import { useState } from 'react';
import { Clock, Phone, Search, Truck, Users } from 'lucide-react';
import { getPhoneCallHref } from '../config/contact';
import { OfficialCategoryName } from '../data/catalog';
import { PageTab } from '../types/navigation';

interface HomePageProps {
  onNavigate: (
    tab: PageTab,
    options?: { category?: OfficialCategoryName | null }
  ) => void;
}

const HERO_IMAGE_URL = '/assets/aistudio/IMG_20261208_142304_35da420e.jpg';

const POPULAR_CATEGORIES: ReadonlyArray<{
  label: string;
  category: OfficialCategoryName;
  image: string;
  imageAlt: string;
}> = [
  {
    label: 'Vitaminas & Suplementos',
    category: 'VITAMINAS',
    image: '/src/assets/images/product_vitamina_c_1796743601343.jpg',
    imageAlt: 'Suplemento de Vitamina C Joyfarma',
  },
  {
    label: 'Leite & Nutrição Infantil',
    category: 'LEITE INFANTIL',
    image: '/assets/products/nutriben-aoc-1.jpg',
    imageAlt: 'Leite infantil Joyfarma',
  },
  {
    label: 'Tosse, Gripe & Alívio',
    category: 'ANTI TÚSSICOS',
    image: '/src/assets/images/product_paracetamol_box_1796743601318.jpg',
    imageAlt: 'Medicamentos para tosse, gripe e dores Joyfarma',
  },
  {
    label: 'Cuidados da Pele',
    category: 'CUIDADOS DA PELE',
    image: '/src/assets/images/product_la_roche_posay_1796743601534.jpg',
    imageAlt: 'Dermocosmética e cuidados da pele Joyfarma',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <div className="bg-[#F4F7F9]">
      {/* Hero Banner */}
      <section
        aria-label="Apresentação Joyfarma"
        className="relative overflow-hidden bg-[#0F3557]"
      >
        {/* Background Real Joyfarma Pharmacy Photo on Right */}
        {!heroImgFailed && (
          <div className="absolute inset-y-0 right-0 w-full md:w-[66%]">
            <img
              src={HERO_IMAGE_URL}
              alt="Interior da Farmácia Joyfarma na Rotunda do Camama"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-[60%_38%]"
            />
          </div>
        )}

        {/* Left-to-Right Institutional Dark Blue Gradient Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0F3557 0%, #0F3557 36%, rgba(15, 53, 87, 0.92) 48%, rgba(15, 53, 87, 0.36) 72%, rgba(15, 53, 87, 0.08) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-0 bg-[#0F3557]/60"
        />

        <div className="relative z-10 max-w-[1180px] mx-auto px-4 sm:px-6 py-14 md:py-16 lg:py-[76px]">
          <div className="max-w-[540px]">
            {/* Top Status Badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-xs border border-white/20 rounded-full px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#15803D] ring-2 ring-white/60 shrink-0"
              />
              <span className="text-[12px] font-semibold text-white">
                Aberto agora • Aberto 24 horas
              </span>
            </div>

            {/* Main Uppercase Hero Heading */}
            <h1 className="mt-5 text-[34px] sm:text-[42px] lg:text-[46px] font-extrabold text-white uppercase tracking-tight leading-[1.08]">
              A SUA FARMÁCIA,
              <br />
              SEMPRE ABERTA
            </h1>

            {/* Subtitle */}
            <p className="mt-3.5 text-[17px] sm:text-[19px] font-medium text-white/95 leading-snug">
              Farmácia 24 Horas na Rotunda do Camama
            </p>

            {/* Description */}
            <p className="mt-2 text-[14px] sm:text-[15px] text-slate-200 leading-relaxed max-w-[440px]">
              Aberta agora, sempre. Medicamentos, saúde e bem-estar disponíveis a
              qualquer hora.
            </p>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('produtos')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-[14px] font-semibold transition-colors whitespace-nowrap shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Consultar Produtos</span>
              </button>

              <a
                href={getPhoneCallHref()}
                aria-label="Ligar para a Joyfarma"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/60 bg-white/10 hover:bg-white/20 text-white text-[14px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ligar</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Strip: #F4F7F9 Band with 3 Vertical-Stacked White Cards */}
      <section
        aria-label="Diferenciais Joyfarma"
        className="bg-[#F4F7F9] py-8 md:py-10"
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {/* Card 1 */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-6 flex flex-col items-start h-full">
              <div className="w-11 h-11 rounded-lg bg-[#F4F7F9] border border-slate-200/60 text-[#15803D] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-[15.5px] font-bold text-[#0F3557] leading-snug">
                Atendimento 24/7
              </h2>
              <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                Sempre disponíveis quando precisa, com atendimento ininterrupto
                na Rotunda do Camama.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-6 flex flex-col items-start h-full">
              <div className="w-11 h-11 rounded-lg bg-[#F4F7F9] border border-slate-200/60 text-[#15803D] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-[15.5px] font-bold text-[#0F3557] leading-snug">
                Entrega Rápida
              </h2>
              <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                Entregas na zona do Camama e Luanda, directamente à sua porta com
                segurança.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-6 flex flex-col items-start h-full">
              <div className="w-11 h-11 rounded-lg bg-[#F4F7F9] border border-slate-200/60 text-[#15803D] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-[15.5px] font-bold text-[#0F3557] leading-snug">
                Equipa Qualificada
              </h2>
              <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                Farmacêuticos prontos para ajudar, aconselhar e cuidar da sua
                família.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories Section: White Band with 4 Cards */}
      <section
        aria-labelledby="popular-categories-heading"
        className="bg-white border-t border-slate-200/70 py-10 md:py-12"
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2
              id="popular-categories-heading"
              className="text-[20px] sm:text-[22px] font-bold text-[#0F3557] tracking-tight"
            >
              Categorias Populares
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('produtos')}
              className="text-[13.5px] font-semibold text-[#15803D] hover:text-[#166534] hover:underline whitespace-nowrap shrink-0"
            >
              Ver Todos
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {POPULAR_CATEGORIES.map((item) => (
              <button
                key={item.category}
                type="button"
                onClick={() => onNavigate('produtos', { category: item.category })}
                className="group bg-white rounded-xl border border-slate-200/80 shadow-xs p-3.5 flex items-center gap-3.5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#15803D] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                <div className="w-14 h-14 rounded-lg bg-[#F4F7F9] border border-slate-200/60 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                  />
                </div>
                <span className="text-[14px] font-bold text-[#0F3557] group-hover:text-[#15803D] leading-snug transition-colors">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
