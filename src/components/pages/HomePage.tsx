import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  FileDown,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { SITE_IMAGES, type RouteSlug } from '../../data/siteArchitecture';
import { ALL_POSTS } from '../../data/posts';

interface HomePageProps {
  onNavigate: (route: RouteSlug) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [leadEmail, setLeadEmail] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadError, setLeadError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const go = (route: RouteSlug) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(leadEmail.trim())) {
      setLeadError('Entre une adresse courriel valide pour recevoir ton plan PDF.');
      return;
    }
    setLeadError('');
    setLeadSubmitted(true);
  };

  const fourOptions: {
    id: string;
    label: string;
    title: string;
    description: string;
    cta: string;
    route: RouteSlug;
    icon: React.ReactNode;
    accentBorder: string;
    surfaceWash: string;
    iconBg: string;
    labelColor: string;
    ctaStyle: string;
  }[] = [
    {
      id: 'boutique',
      label: 'Fournitures coordonnées',
      title: 'Boutique Stampin’ Up!',
      description:
        'Papiers design, étampes, encres et rubans assortis livrés directement chez toi pour créer sans hésitation.',
      cta: 'Magasiner les produits',
      route: '/la-boutique/',
      icon: <ShoppingBag className="w-4 h-4" />,
      accentBorder: 'border-[#E3B9B3]',
      surfaceWash: 'bg-gradient-to-b from-[#E5D4D3]/65 via-[#E5D4D3]/20 to-transparent',
      iconBg: 'bg-[#007580] text-white',
      labelColor: 'text-[#007580]',
      ctaStyle:
        'bg-[#007580] text-white hover:bg-[#0095A9]',
    },
    {
      id: 'club',
      label: 'Rendez-vous mensuel + 5 ans d’archives',
      title: 'Club de cartes',
      description:
        'Débloque immédiatement 5 ans d’archives (classes, vidéos techniques, PDF), un cours mensuel sur Zoom et une soirée créative libre — avec ou sans kit.',
      cta: 'Découvrir le Club',
      route: '/club-creatif-stampin-up/',
      icon: <Calendar className="w-4 h-4" />,
      accentBorder: 'border-[#0095A9]',
      surfaceWash: 'bg-gradient-to-b from-[#7CA7AD]/32 via-[#7CA7AD]/10 to-transparent',
      iconBg: 'bg-[#0095A9] text-white',
      labelColor: 'text-[#0095A9]',
      ctaStyle:
        'bg-[#0095A9] text-white hover:bg-[#007580]',
    },
    {
      id: 'tutoriels',
      label: 'Pas-à-pas imprimables',
      title: 'Tutoriels PDF',
      description:
        'Télécharge mes fiches techniques gratuites et collections exclusives avec schémas de coupe et mesures précises.',
      cta: 'Voir les tutoriels',
      route: '/tutoriels/',
      icon: <FileDown className="w-4 h-4" />,
      accentBorder: 'border-[#8EA095]',
      surfaceWash: 'bg-gradient-to-b from-[#AFC6B7]/50 via-[#AFC6B7]/16 to-transparent',
      iconBg: 'bg-[#8EA095] text-white',
      labelColor: 'text-[#007580]',
      ctaStyle:
        'bg-[#8EA095] text-white hover:bg-[#007580]',
    },
    {
      id: 'catalogues',
      label: 'Collections en vigueur',
      title: 'Catalogues Stampin’ Up!',
      description:
        'Feuillette les nouveautés de la saison en version numérique ou demande ton exemplaire papier gratuit.',
      cta: 'Consulter les catalogues',
      route: '/catalogues-stampinup/',
      icon: <BookOpen className="w-4 h-4" />,
      accentBorder: 'border-[#E3B9B3]',
      surfaceWash: 'bg-gradient-to-b from-[#FAF1D1]/90 via-[#FAF1D1]/30 to-transparent',
      iconBg: 'bg-[#007580] text-[#FAF1D1]',
      labelColor: 'text-[#0095A9]',
      ctaStyle:
        'bg-[#FAF1D1] text-[#007580] border border-[#E3B9B3] hover:bg-[#007580] hover:text-white hover:border-[#007580]',
    },
  ];

  const keyMetrics = [
    {
      value: '2013',
      label: 'Démonstratrice Stampin’ Up! depuis octobre 2013',
    },
    {
      value: '5 ans',
      label: 'D’archives de cours et vidéos accessibles dans le Club',
    },
    {
      value: '12 / an',
      label: 'Classes mensuelles en direct sur Zoom avec rediffusion',
    },
    {
      value: String(ALL_POSTS.length),
      label: 'Projets créatifs et tutoriels gratuits sur le blog',
    },
  ];

  const faqs = [
    {
      q: 'Est-ce que je dois déjà savoir étamper pour commencer ?',
      a: 'Pas du tout ! Chaque projet et chaque classe mensuelle est expliqué étape par étape, avec des mesures simples et des rediffusions accessibles en tout temps pour créer à ton rythme.',
    },
    {
      q: 'Quelle est la différence entre le Club avec kit et l’option virtuelle ?',
      a: 'Avec le kit, tu reçois les papiers pré-coupés, rubans et embellissements directement chez toi chaque mois. En option virtuelle, tu accèdes aux mêmes cours Zoom, rediffusions, 5 ans d’archives, soirée créative libre et PDF en utilisant ton propre matériel.',
    },
    {
      q: 'Puis-je annuler mon abonnement au Club de cartes à tout moment ?',
      a: 'Oui, sans aucun engagement. Tu peux gérer ou annuler ton abonnement en un clic directement dans ton compte quand tu le souhaites.',
    },
  ];

  return (
    <div className="bg-white text-[#1A2B2E]">
      {/* 1. HERO — Titre, photo d'Andrée centrée entre le titre et le texte, et fond dégradé animé subtil */}
      <section className="relative overflow-hidden border-b border-[#E5D4D3]/70 bg-gradient-to-b from-[#FAF1D1]/30 via-white to-white">
        {/* Dégradés côtiers animés subtilement (Charte graphique) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 w-[520px] h-[520px] rounded-full opacity-55 animate-hero-drift"
          style={{
            background:
              'radial-gradient(circle at 40% 40%, #E3B9B3 0%, #E5D4D3 32%, #FAF1D1 64%, #7CA7AD 90%, transparent 100%)',
            filter: 'blur(48px)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full opacity-45 animate-hero-drift-alt"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, #7CA7AD 0%, #AFC6B7 38%, #FAF1D1 72%, transparent 100%)',
            filter: 'blur(52px)',
          }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-11 lg:py-14 relative">
          <div className="text-center flex flex-col items-center space-y-6">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#007580]">
                Démonstratrice indépendante Stampin’ Up! · Depuis 2013
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.15rem] font-semibold tracking-tight leading-[1.08] text-[#1A2B2E] text-balance">
                Décroche du quotidien grâce à la carterie guidée.
              </h1>
            </div>

            {/* Photo d'Andrée placée fluidement entre le titre et le texte */}
            <div className="relative flex items-center justify-center py-1">
              <svg
                aria-hidden="true"
                viewBox="0 0 280 280"
                fill="none"
                className="pointer-events-none absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)]"
              >
                <path
                  d="M42 216 A124 124 0 1 1 248 188"
                  stroke="#E3B9B3"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.9"
                />
                <path
                  d="M254 148 A116 116 0 0 1 92 246"
                  stroke="#0095A9"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  opacity="0.65"
                />
              </svg>
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden ring-4 ring-white shadow-md bg-[#E5D4D3]/30">
                <img
                  src={SITE_IMAGES.andreeAbout}
                  alt="Andrée Catudal à sa table de création avec son tablier Stampin' Up!"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <p className="text-base sm:text-lg text-[#526669] leading-relaxed max-w-xl">
              Des projets pas-à-pas, des papiers coordonnés et une communauté chaleureuse pour nourrir ta créativité et relâcher le stress, une carte à la fois.
            </p>

            <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => go('/club-creatif-stampin-up/')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium text-white bg-[#007580] hover:bg-[#0095A9] rounded-xl transition-colors cursor-pointer whitespace-nowrap shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580]"
              >
                <span>Découvrir le Club de cartes</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => go('/la-boutique/')}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-[#007580] bg-white/90 border border-[#007580]/35 hover:border-[#007580] hover:bg-[#FAF1D1]/60 rounded-xl transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580]"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span>Magasiner les produits</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LES 4 OPTIONS — Grille 2x2 colorée et ouverte (lavis pastel de la charte sans boites fermées) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-14">
        <div className="max-w-2xl mb-9 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0095A9]">
            Explore l’univers Création Catudal
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#007580] text-balance">
            Par où as-tu envie de commencer ?
          </h2>
          <p className="text-sm sm:text-base text-[#526669] leading-relaxed">
            Choisis ce qui te fait le plus plaisir aujourd’hui : fournitures coordonnées, cours guidé, tutoriels à imprimer ou catalogues de saison.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
          {fourOptions.map((item) => (
            <div
              key={item.id}
              className={`border-t-[3px] ${item.accentBorder} ${item.surfaceWash} rounded-t-xl px-6 pt-6 pb-5 flex flex-col justify-between gap-5`}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-xl shrink-0 shadow-2xs ${item.iconBg}`}
                  >
                    {item.icon}
                  </span>
                  <span className={`text-xs font-semibold uppercase tracking-wide ${item.labelColor}`}>
                    {item.label}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#007580]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#1A2B2E]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => go(item.route)}
                  className={`group inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580] ${item.ctaStyle}`}
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BANDEAU VEDETTE SARCELLES PLEINE LARGEUR — Focus Club de cartes (sans boite dans la boite) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#007580] via-[#007580] to-[#0095A9] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -bottom-24 w-96 h-96 rounded-full opacity-25"
          style={{ background: 'radial-gradient(circle, #E3B9B3 0%, transparent 70%)' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-wide text-[#FAF1D1]">
                Le Club de cartes · Académie créative
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight text-white leading-tight text-balance">
                Débloque 5 ans d’archives et crée trois magnifiques cartes chaque mois.
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                Rejoins notre cours en direct sur Zoom l’avant-dernier mercredi du mois, profite de la soirée créative libre et accède dès ton inscription à des dizaines de classes, vidéos techniques et PDF.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => go('/club-creatif-stampin-up/')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-[#007580] bg-[#FAF1D1] hover:bg-white rounded-xl transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF1D1]"
                >
                  <span>Voir les formules du Club</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/20 lg:pl-10 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-5 items-center sm:items-start">
              <div className="w-28 sm:w-32 shrink-0 rounded-xl overflow-hidden ring-2 ring-[#FAF1D1]/70 bg-white shadow-sm">
                <img
                  src={SITE_IMAGES.academieCard}
                  alt="Carte créée pour l'Académie créative"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF1D1]">
                  Inclus dès ton inscription
                </p>
                <ul className="space-y-2.5 text-sm text-white/95">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FAF1D1] shrink-0 mt-0.5" />
                    <span>5 ans d’archives : classes, vidéos techniques et PDF</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FAF1D1] shrink-0 mt-0.5" />
                    <span>Cours mensuel en direct sur Zoom + soirée créative libre</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FAF1D1] shrink-0 mt-0.5" />
                    <span>Formule virtuelle (dès 25 $/mois) ou avec kit livré</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INFOLETTRE GRATUITE PLEINE LARGEUR — Plan One Sheet Wonder (bandeau ouvert) */}
      <section className="border-b border-[#E3B9B3]/60 bg-gradient-to-r from-[#FAF1D1]/65 via-[#FAF1D1]/40 to-[#E5D4D3]/45">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-11 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-2">
              <p className="text-xs font-semibold text-[#007580]">
                Cadeau de bienvenue · Infolettre créative
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#1A2B2E] text-balance">
                Reçois gratuitement le plan de coupe One Sheet Wonder 12&quot; × 12&quot;
              </h2>
              <p className="text-sm text-[#526669] leading-relaxed">
                Crée jusqu’à 17 cartes avec une seule feuille de papier design et reçois mes nouveaux tutoriels gratuits chaque semaine.
              </p>
            </div>

            <div className="lg:col-span-5">
              {leadSubmitted ? (
                <div className="bg-white/90 border border-[#007580]/30 rounded-xl p-4 flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#007580] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#1A2B2E]">Inscription confirmée</p>
                    <p className="text-xs text-[#526669] mt-0.5">
                      Ton plan PDF a été envoyé à{' '}
                      <span className="font-medium text-[#1A2B2E]">{leadEmail}</span>.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-2" noValidate>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <label htmlFor="home-lead-email" className="sr-only">
                      Adresse courriel
                    </label>
                    <input
                      id="home-lead-email"
                      type="email"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      placeholder="ton@courriel.com"
                      className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-[#E3B9B3] rounded-lg focus:outline-none focus:border-[#007580]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-medium text-white bg-[#007580] hover:bg-[#0095A9] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Recevoir le plan
                    </button>
                  </div>
                  {leadError && <p className="text-xs text-red-700">{leadError}</p>}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PREUVE SOCIALE OUVERTE (Chiffres clés sans boites) + FAQ DYNAMIQUE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-12">
        {/* Chiffres clés ouverts */}
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#1A2B2E] text-balance">
              Une passion partagée depuis plus de dix ans
            </h2>
            <p className="text-sm text-[#526669]">
              Des ressources fiables et accessibles pour créer avec plaisir, quel que soit ton niveau.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6 lg:gap-x-0 lg:divide-x lg:divide-[#E3B9B3]/70">
            {keyMetrics.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${idx === 0 ? 'lg:pr-6' : idx === keyMetrics.length - 1 ? 'lg:pl-6' : 'lg:px-6'}`}
              >
                <p className="text-3xl sm:text-4xl font-semibold tabular-nums text-[#007580]">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-[#526669] mt-1.5 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ courte dynamique avec bouton + / - */}
        <div className="max-w-3xl mx-auto pt-8 border-t border-[#E5D4D3]">
          <div className="mb-6 space-y-1 text-center">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#1A2B2E]">
              Questions fréquentes
            </h2>
            <p className="text-sm text-[#526669]">
              Tout ce que tu dois savoir avant de te lancer.
            </p>
          </div>

          <div className="divide-y divide-[#E3B9B3] border-y border-[#E3B9B3]">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left py-0.5 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580] rounded-lg"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#1A2B2E] group-hover:text-[#007580] transition-colors">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full border shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#007580] border-[#007580] text-white'
                          : 'bg-white border-[#E3B9B3] text-[#007580] group-hover:border-[#007580] group-hover:bg-[#FAF1D1]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-2 pb-1 text-sm text-[#526669] leading-relaxed pr-10">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
