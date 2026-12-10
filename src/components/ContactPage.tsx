import { FormEvent, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  CornerUpRight,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  OFFICIAL_EMAIL,
  OFFICIAL_MAPS_URL,
  OFFICIAL_PHONE_DISPLAY,
  getPhoneCallHref,
  getWhatsAppHref,
} from '../config/contact';
import { CamamaMap } from './CamamaMap';

interface ContactPageProps {
  onNavigateHome: () => void;
}

const GOOGLE_MAPS_URL = OFFICIAL_MAPS_URL;
const WHATSAPP_URL = getWhatsAppHref('Olá Joyfarma, preciso de atendimento.');

export function ContactPage({ onNavigateHome }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Disponibilidade de medicamento / Entrega');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    phone: string;
    subject: string;
    message: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFormError('Por favor, preencha o seu nome completo e a mensagem.');
      return;
    }
    setFormError('');
    setSubmittedData({
      name: name.trim(),
      phone: phone.trim(),
      subject,
      message: message.trim(),
    });
  };

  const whatsappDirectUrl = submittedData
    ? getWhatsAppHref(
        `Olá Joyfarma! Nome: ${submittedData.name}${
          submittedData.phone ? ` | Contacto: ${submittedData.phone}` : ''
        } | Assunto: ${submittedData.subject} | Mensagem: ${submittedData.message}`
      )
    : WHATSAPP_URL;

  return (
    <section
      aria-labelledby="contactos-heading"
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
          <span className="text-[#0F3557] font-semibold">Contactos</span>
        </nav>

        {/* Heading & Subtitle */}
        <div>
          <h1
            id="contactos-heading"
            className="text-[28px] sm:text-[32px] font-extrabold text-[#0F3557] tracking-tight leading-tight"
          >
            Localização &amp; Contactos
          </h1>
          <p className="mt-1.5 text-[14.5px] text-slate-600 leading-relaxed">
            Estamos disponíveis 24 horas por dia na Rotunda do Camama, Luanda
            para esclarecer as suas dúvidas e atender os seus pedidos.
          </p>
        </div>

        {/* 2-Column Top Grid: Info Card Left + Message Form Right */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Atendimento Info & Actions Card */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200/80 shadow-xs p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-[17px] font-bold text-[#0F3557]">
                Informações de Atendimento
              </h2>

              <h3 className="mt-4 text-[20px] sm:text-[21px] font-extrabold text-[#0F3557] leading-snug">
                Joyfarma Camama — Rotunda do Camama, Luanda
              </h3>

              {/* Green 24h Badge */}
              <div className="mt-3.5 inline-flex items-center gap-1.5 bg-emerald-50 text-[#15803D] px-3 py-1.5 rounded-full text-[12.5px] font-semibold">
                <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Aberto 24 horas, todos os dias</span>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <CornerUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Como chegar</span>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#15803D] bg-white hover:bg-emerald-50 text-[#15803D] text-[13.5px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Falar no WhatsApp</span>
                </a>
              </div>

              <hr className="border-slate-200/80 my-6" />

              {/* Contact List */}
              <div className="space-y-3.5">
                <a
                  href={getPhoneCallHref()}
                  aria-label="Ligar para a Joyfarma"
                  className="flex items-center gap-3 text-[14.5px] font-bold text-[#0F172A] hover:text-[#15803D] transition-colors tabular-nums w-fit"
                >
                  <Phone
                    className="w-4 h-4 text-[#15803D] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{OFFICIAL_PHONE_DISPLAY}</span>
                </a>

                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="flex items-center gap-3 text-[14px] font-medium text-slate-700 hover:text-[#15803D] transition-colors w-fit"
                >
                  <Mail
                    className="w-4 h-4 text-[#15803D] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{OFFICIAL_EMAIL}</span>
                </a>

                <div className="flex items-center gap-3 text-[14px] text-slate-700">
                  <MapPin
                    className="w-4 h-4 text-[#15803D] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Camama (Rotunda do Camama), Luanda - Angola</span>
                </div>

                <div className="flex items-center gap-3 text-[14px] text-slate-700">
                  <Clock
                    className="w-4 h-4 text-[#15803D] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Atendimento contínuo 24h • Segunda a Domingo</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center gap-2 text-[12.5px] text-slate-500">
              <Info className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
              <span>
                Serviço de entregas ao domicílio na zona do Camama e Luanda.
              </span>
            </div>
          </div>

          {/* Right Column: Send a Message Form */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200/80 shadow-xs p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-[17px] font-bold text-[#0F3557]">
                Envie-nos uma Mensagem
              </h2>

              {submittedData ? (
                <div className="mt-5 bg-emerald-50/70 border border-[#15803D]/25 rounded-xl p-5 space-y-3">
                  <div className="flex items-center gap-2 text-[#15803D] font-bold text-[15px]">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Mensagem pronta para atendimento</span>
                  </div>
                  <p className="text-[13.5px] text-slate-700 leading-relaxed">
                    Obrigado, <strong>{submittedData.name}</strong>. Conclua o
                    envio directo para a nossa equipa farmacêutica pelo WhatsApp
                    ou por e-mail para atendimento imediato 24h.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-2.5">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-[13px] font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Enviar pelo WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0F3557] text-[13px] font-semibold transition-colors"
                    >
                      Nova mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                  {formError && (
                    <p
                      role="alert"
                      className="text-[12.5px] font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                    >
                      {formError}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-semibold text-[#0F3557] mb-1"
                    >
                      Nome completo
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Digite o seu nome completo"
                      className="w-full px-3.5 py-2.5 text-[13.5px] bg-white border border-slate-200 rounded-lg text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#15803D] focus:ring-1 focus:ring-[#15803D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13px] font-semibold text-[#0F3557] mb-1"
                    >
                      Telefone ou WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+244 9XX XXX XXX"
                      className="w-full px-3.5 py-2.5 text-[13.5px] bg-white border border-slate-200 rounded-lg text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#15803D] focus:ring-1 focus:ring-[#15803D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[13px] font-semibold text-[#0F3557] mb-1"
                    >
                      Assunto
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[13.5px] bg-white border border-slate-200 rounded-lg text-[#0F172A] focus:outline-none focus:border-[#15803D] focus:ring-1 focus:ring-[#15803D]"
                    >
                      <option value="Disponibilidade de medicamento / Entrega">
                        Disponibilidade de medicamento / Entrega
                      </option>
                      <option value="Envio de receita médica">
                        Envio de receita médica
                      </option>
                      <option value="Aconselhamento farmacêutico">
                        Aconselhamento farmacêutico
                      </option>
                      <option value="Outro assunto">Outro assunto</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-semibold text-[#0F3557] mb-1"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Escreva aqui a sua mensagem ou pedido..."
                      className="w-full px-3.5 py-2.5 text-[13.5px] bg-white border border-slate-200 rounded-lg text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#15803D] focus:ring-1 focus:ring-[#15803D] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-[13.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Enviar Mensagem</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Bottom Interactive Map Card (Existing Joyfarma Camama Location) */}
        <div className="mt-6 bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden h-[340px] lg:h-[380px]">
          <CamamaMap />
        </div>
      </div>
    </section>
  );
}
