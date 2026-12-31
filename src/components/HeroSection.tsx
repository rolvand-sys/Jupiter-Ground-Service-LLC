import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import {
  JGS_FACEBOOK_URL,
  JGS_GOOGLE_PROFILE_URL,
} from '../data/defaultCms';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  selectedServiceId: string | null;
}

export function HeroSection({ selectedServiceId }: HeroSectionProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const heroCopy = cms.sections.hero;
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const hasVerifiedCount = biz.googleReviewCount > 0;
  const filledStars = Math.round(biz.googleRating || 0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [acreage, setAcreage] = useState(t.hero.acreageOptions[0]);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeServiceLabel = useMemo(() => {
    if (!selectedServiceId) return null;
    const found = cms.services.find((s) => s.id === selectedServiceId);
    if (!found) return null;
    return language === 'es' ? found.titleEs : found.titleEn;
  }, [selectedServiceId, cms.services, language]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digitsOnly = phone.replace(/\D/g, '');
    if (!name.trim() || digitsOnly.length < 7 || !location.trim()) {
      setErrorMsg(t.hero.validationError);
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#41AD49]/40 bg-[#181918] text-[#F5F7F5]"
    >
      {/* Background Hero Field Image (Real Published Jupiter Ground Service Photo) */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {biz.heroImageUrl && (
          <img
            src={resolveAssetUrl(biz.heroImageUrl)}
            alt={`${biz.businessName} — ${biz.primaryKeyword[language]}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-50"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#121312]/94 via-[#181918]/80 to-[#1C5F20]/45"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: High-Impact Anton Display H1 & Trust Signals */}
          <div className="lg:col-span-7 space-y-6">
            {/* Clean Trust Metadata Strip */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#F5F7F5]">
              <span className="inline-flex items-center gap-1.5 text-[#7CE07E]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{heroCopy.licensedLabel[language]}</span>
              </span>
              <span className="text-white/30" aria-hidden="true">
                |
              </span>
              <span className="text-white/90">{heroCopy.spanishBadge[language]}</span>
              {hasVerifiedCount ? (
                <>
                  <span className="text-white/30" aria-hidden="true">
                    |
                  </span>
                  <a
                    href={JGS_GOOGLE_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#7CE07E] hover:underline"
                  >
                    <span className="flex items-center gap-0.5" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < filledStars
                              ? 'fill-current text-[#7CE07E]'
                              : 'text-white/35'
                          }`}
                        />
                      ))}
                    </span>
                    <span>
                      {biz.googleRating.toFixed(1)}★ · {t.hero.googleReviewsSuffix}
                    </span>
                  </a>
                </>
              ) : (
                <>
                  <span className="text-white/30" aria-hidden="true">
                    |
                  </span>
                  <div className="inline-flex items-center gap-2.5">
                    <a
                      href={JGS_GOOGLE_PROFILE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F5F7F5]/90 hover:text-[#7CE07E] transition-colors"
                    >
                      Google
                    </a>
                    <span className="text-white/30" aria-hidden="true">
                      ·
                    </span>
                    <a
                      href={JGS_FACEBOOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F5F7F5]/90 hover:text-[#7CE07E] transition-colors"
                    >
                      Facebook
                    </a>
                  </div>
                </>
              )}
            </div>

            {/* HUGE Impactful Anton Display H1 */}
            <div className="space-y-5">
              <p className="font-sans uppercase tracking-[0.16em] text-xs sm:text-sm font-semibold text-[#7CE07E]">
                {language === 'es'
                  ? 'Manejo de Terrenos · Licenciados y Asegurados · Est. 2012'
                  : 'Land Management · Licensed & Insured · Est. 2012'}
                {' '}· {biz.businessName}
              </p>
              <h1
                className="font-display uppercase tracking-[0.015em] leading-[0.98] text-white drop-shadow-md"
                style={{ fontSize: 'clamp(3.35rem, 6.8vw, 6.15rem)', textWrap: 'balance' }}
              >
                {biz.primaryKeyword[language]}
              </h1>
              <p className="text-sm sm:text-base lg:text-[1.0625rem] text-[#F5F7F5]/92 max-w-2xl leading-relaxed font-normal">
                {heroCopy.subheadline[language]}
              </p>
            </div>

            {/* Primary CTA Cluster */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#estimator"
                className="inline-flex items-center gap-2 bg-[#2D9332] hover:bg-[#217125] border border-[#7CE07E]/60 text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-md transition-colors duration-150 shadow-lg whitespace-nowrap"
              >
                <span>{heroCopy.ctaEstimate[language]}</span>
                <ArrowRight className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#schedule"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF6EA] border border-white text-[#161816] font-bold text-sm sm:text-base px-5 py-3.5 rounded-md transition-colors duration-150 shadow-md whitespace-nowrap"
              >
                <CalendarDays
                  className="w-4 h-4 text-[#2D9332] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.nav.schedule}</span>
              </a>

              {hasPhone ? (
                <a
                  href={biz.phoneHref}
                  onClick={(e) => {
                    e.preventDefault();
                    openCallModal();
                  }}
                  className="inline-flex items-center gap-2 border border-[#7CE07E]/45 bg-[#222422]/90 hover:bg-[#222422] text-white font-semibold text-sm sm:text-base px-5 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <PhoneCall
                    className="w-4 h-4 text-[#7CE07E] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {heroCopy.ctaCall[language]} ·{' '}
                    <span className="font-mono tabular-nums">{biz.phone}</span>
                  </span>
                </a>
              ) : (
                <a
                  href={JGS_FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#7CE07E]/45 bg-[#222422]/90 hover:bg-[#222422] text-white font-semibold text-sm sm:text-base px-5 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageSquare
                    className="w-4 h-4 text-[#7CE07E] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Facebook</span>
                </a>
              )}
            </div>

            {/* Service Coverage Bar */}
            <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#F5F7F5]/88">
              <MapPin className="w-4 h-4 text-[#7CE07E] shrink-0" aria-hidden="true" />
              <span className="font-semibold text-white">
                {heroCopy.serviceAreaPrefix[language]}:
              </span>
              <span>{biz.serviceArea}</span>
            </div>
          </div>

          {/* Right Column: Immediate On-Site Estimate Request Card */}
          <div id="site-visit-form" className="lg:col-span-5">
            <div className="bg-[#202220]/96 backdrop-blur-md border border-[#41AD49]/50 rounded-xl p-6 sm:p-7 shadow-2xl">
              {submitted ? (
                <div className="space-y-4 py-4">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#41AD49]/20 text-[#7CE07E]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2 className="font-display tracking-wide text-2xl sm:text-3xl text-[#7CE07E] uppercase">
                    {t.hero.successTitle}
                  </h2>
                  <p className="text-sm text-[#F5F7F5]/90 leading-relaxed">
                    {t.hero.successMessage}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    {hasPhone ? (
                      <a
                        href={biz.phoneHref}
                        onClick={(e) => {
                          e.preventDefault();
                          openCallModal();
                        }}
                        className="inline-flex items-center gap-2 bg-[#2D9332] hover:bg-[#217125] border border-[#7CE07E]/50 text-white font-bold text-sm px-4 py-2.5 rounded-md transition-colors"
                      >
                        <PhoneCall className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                        <span className="font-mono tabular-nums">{biz.phone}</span>
                      </a>
                    ) : (
                      <a
                        href={JGS_FACEBOOK_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#2D9332] hover:bg-[#217125] border border-[#7CE07E]/50 text-white font-bold text-sm px-4 py-2.5 rounded-md transition-colors"
                      >
                        <span>Facebook</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setLocation('');
                      }}
                      className="text-xs font-semibold text-[#7CE07E] hover:text-white underline underline-offset-4 cursor-pointer"
                    >
                      {t.hero.successReset}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="space-y-1.5">
                    <h2 className="font-display tracking-wide text-2xl sm:text-[1.75rem] text-[#7CE07E] leading-tight uppercase">
                      {heroCopy.formTitle[language]}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#F5F7F5]/85 leading-relaxed">
                      {heroCopy.formSubtitle[language]}
                    </p>
                  </div>

                  {activeServiceLabel && (
                    <div className="text-xs text-[#F5F7F5] bg-[#141514]/90 border border-[#41AD49]/55 rounded-md px-3 py-2">
                      <span className="font-semibold text-[#7CE07E]">
                        {t.hero.serviceFocusLabel}:{' '}
                      </span>
                      <span className="font-medium">{activeServiceLabel}</span>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="hero-name"
                        className="block text-xs font-semibold text-[#F5F7F5] mb-1.5"
                      >
                        {t.hero.nameLabel}
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.hero.namePlaceholder}
                        className="w-full bg-[#141514] border border-white/20 focus:border-[#41AD49] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-white/45"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-phone"
                        className="block text-xs font-semibold text-[#F5F7F5] mb-1.5"
                      >
                        {t.hero.phoneLabel}
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.hero.phonePlaceholder}
                        className="w-full bg-[#141514] border border-white/20 focus:border-[#41AD49] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white font-mono placeholder:text-white/45"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-location"
                        className="block text-xs font-semibold text-[#F5F7F5] mb-1.5"
                      >
                        {t.hero.locationLabel}
                      </label>
                      <input
                        id="hero-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder={t.hero.locationPlaceholder}
                        className="w-full bg-[#141514] border border-white/20 focus:border-[#41AD49] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-white/45"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-acreage"
                        className="block text-xs font-semibold text-[#F5F7F5] mb-1.5"
                      >
                        {t.hero.acreageLabel}
                      </label>
                      <select
                        id="hero-acreage"
                        value={acreage}
                        onChange={(e) => setAcreage(e.target.value)}
                        className="w-full bg-[#141514] border border-white/20 focus:border-[#41AD49] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white"
                      >
                        {t.hero.acreageOptions.map((opt) => (
                          <option
                            key={opt}
                            value={opt}
                            className="bg-[#141514] text-white"
                          >
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs text-[#7CE07E] font-medium">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#2D9332] hover:bg-[#217125] border border-[#7CE07E]/60 text-white font-bold text-sm sm:text-base py-3 px-4 rounded-md transition-colors duration-150 cursor-pointer shadow-md"
                  >
                    {t.hero.submitButton}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
