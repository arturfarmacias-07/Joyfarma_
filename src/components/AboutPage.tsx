import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardList,
  Clock,
  HeartHandshake,
  MessageCircle,
  Package,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import { getWhatsAppHref } from '../config/contact';

interface AboutPageProps {
  onNavigateHome: () => void;
}

const ABOUT_IMAGE_URL = '/assets/aistudio/IMG_20261208_142304_35da420e.jpg';

const WHATSAPP_PHARMACIST_URL = getWhatsAppHref(
  'Olá Joyfarma, gostaria de falar com um farmacêutico.'
);

const PILLARS = [
  {
    title: 'Funcionamento 24 horas por dia',
    description:
      'Equipa disponível todos os dias, incluindo fins de semana e feriados, para o servir quando mais precisa.',
    icon: Clock,
  },
  {
    title: 'Serviço de entregas ao domicílio',
    description:
      'Serviço de entrega rápido e seguro na zona do Camama e Luanda, directamente à sua porta.',
    icon: Truck,
  },
  {
    title: 'Variedade de produtos',
    description:
      'Ampla selecção de fármacos, suplementos, equipamentos médicos, dermocosmética, ortopedia e cuidados infantis.',
    icon: Package,
  },
  {
    title: 'Cartão Vantagem Plus',
    description:
      'Parceria activa com o cartão Vantagem Plus para oferecer soluções inteligentes e económicas ao utente.',
    icon: Award,
  },
];

export function AboutPage({ onNavigateHome }: AboutPageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      aria-labelledby="sobre-heading"
      className="bg-[#F4F7F9] py-8 md:py-10"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        {/* Top Breadcrumb */}
        <nav
          aria-label="Navegação estrutural"
          className="flex items-center gap-2 text-[12.5px] font-medium text-slate-500 mb-3"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-[#15803D] transition-colors"
          >
            Início
          </button>
          <span aria-hidden="true">&gt;</span>
          <span className="text-[#0F3557] font-semibold">Sobre Nós</span>
        </nav>

        {/* Page Title & Slogan */}
        <div>
          <h1
            id="sobre-heading"
            className="text-[28px] sm:text-[32px] font-extrabold text-[#0F3557] tracking-tight leading-tight"
          >
            Sobre a Joyfarma
          </h1>
          <p className="mt-1.5 text-[14.5px] text-slate-600 leading-relaxed">
            <span className="font-semibold text-[#15803D]">
              O Futuro da Tua Saúde!!
            </span>{' '}
            Compromisso diário com a saúde, confiança e bem-estar das famílias
            em Luanda.
          </p>
        </div>

        {/* Hero Split Card: Real Pharmacy Photo Left + Quem Somos Right */}
        <article className="mt-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-6 bg-[#0F3557] rounded-xl overflow-hidden h-[240px] sm:h-[270px] lg:h-[290px] relative">
            {imgFailed ? (
              <div className="w-full h-full flex flex-col items-center justify-center text-white/80 p-8 gap-2">
                <Users className="w-10 h-10 text-white" aria-hidden="true" />
                <span className="text-sm font-semibold">Farmácia Joyfarma — Luanda</span>
              </div>
            ) : (
              <img
                src={ABOUT_IMAGE_URL}
                alt="Interior da Farmácia Joyfarma na Rotunda do Camama, Luanda"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-[center_36%]"
              />
            )}
          </div>

          <div className="lg:col-span-6 py-1 sm:py-2 pr-1 sm:pr-3 flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-emerald-50 border border-[#15803D]/15 text-[#15803D] flex items-center justify-center shrink-0">
                <ClipboardList className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="text-[20px] font-bold text-[#0F3557]">
                Quem Somos
              </h2>
            </div>

            <p className="mt-4 text-[14px] text-slate-600 leading-relaxed">
              Somos uma empresa angolana do sector farmacêutico, formada por
              sócios nacionais, com instalações operacionais em Luanda, na Zona
              do Camama (Rua Direita do Camama / Rotunda do Camama), Luanda,
              Angola.
            </p>
            <p className="mt-3 text-[14px] text-slate-600 leading-relaxed">
              Oferecemos atendimento contínuo 24 horas por dia, combinando
              proximidade ao utente, produtos certificados e aconselhamento
              técnico rigoroso.
            </p>
          </div>
        </article>

        {/* 2-Column Middle Feature Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-6 flex flex-col items-start h-full">
            <span className="w-10 h-10 rounded-lg bg-[#F4F7F9] border border-slate-200/60 text-[#15803D] flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-[16.5px] font-bold text-[#0F3557]">
              O Nosso Compromisso
            </h2>
            <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">
              Comercializar produtos originais e de confiança (fármacos,
              suplementos, equipamentos médicos, cosméticos e acessórios),
              oferecendo sempre uma solução inteligente e económica. A saúde é um
              património valioso.
            </p>
          </article>

          <article className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-6 flex flex-col items-start h-full">
            <span className="w-10 h-10 rounded-lg bg-[#F4F7F9] border border-slate-200/60 text-[#15803D] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-[16.5px] font-bold text-[#0F3557]">
              Qualidade &amp; Segurança Farmacêutica
            </h2>
            <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">
              Trabalhamos exclusivamente com fornecedores autorizados e mantemos
              controlo rigoroso de conservação e armazenamento, garantindo
              eficácia e segurança em cada medicamento dispensado.
            </p>
          </article>
        </div>

        {/* Centered Section: Porquê Escolher a Joyfarma */}
        <div className="mt-10 md:mt-12">
          <div className="text-center">
            <h2 className="text-[22px] sm:text-[24px] font-bold text-[#0F3557] tracking-tight">
              Porquê Escolher a Joyfarma
            </h2>
            <div
              aria-hidden="true"
              className="w-12 h-[3px] bg-[#15803D]/40 rounded-full mx-auto mt-2.5"
            />
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5 flex flex-col items-start h-full"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#F4F7F9] border border-slate-200/60 text-[#15803D] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 text-[14.5px] font-bold text-[#0F3557] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom WhatsApp Pharmacist CTA Strip */}
        <div className="mt-8 bg-white rounded-xl border border-slate-200/80 shadow-xs px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-[13px] text-slate-700 text-center sm:text-left">
            <CheckCircle2
              className="w-4 h-4 text-[#15803D] shrink-0 hidden sm:block"
              aria-hidden="true"
            />
            <span>
              Tem dúvidas sobre a sua receita ou procura um medicamento
              específico? Fale directamente com a nossa equipa pelo WhatsApp.
            </span>
          </div>

          <a
            href={WHATSAPP_PHARMACIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com Farmacêutico pelo WhatsApp"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:border-[#15803D] hover:bg-emerald-50 text-[#0F3557] hover:text-[#15803D] text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
            <span>Falar com Farmacêutico</span>
          </a>
        </div>
      </div>
    </section>
  );
}
