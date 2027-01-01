import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  FileDown,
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
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
    iconBg: string;
    cardTint: string;
  }[] = [
    {
      id: 'boutique',
      label: 'Fournitures coordonnées',
      title: 'Boutique Stampin’ Up!',
      description:
        'Papiers design, étampes, encres et rubans assortis livrés directement chez toi pour créer sans hésitation.',
      cta: 'Accéder à la Boutique',
      route: '/la-boutique/',
      icon: <ShoppingBag className="w-5 h-5" />,
      iconBg: 'bg-[#007580] text-white',
      cardTint: 'bg-[#E5D4D3]/20 border-[#E3B9B3]',
    },
    {
      id: 'club',
      label: 'Rendez-vous mensuel',
      title: 'Club de cartes',
      description:
        'Crée trois magnifiques cartes chaque mois en direct sur Zoom ou en rediffusion, avec ou sans kit postal.',
      cta: 'Découvrir le Club',
      route: '/club-creatif-stampin-up/',
      icon: <Calendar className="w-5 h-5" />,
      iconBg: 'bg-[#0095A9] text-white',
      cardTint: 'bg-[#7CA7AD]/10 border-[#7CA7AD]/45',
    },
    {
      id: 'tutoriels',
      label: 'Pas-à-pas imprimables',
      title: 'Tutoriels PDF',
      description:
        'Télécharge mes fiches techniques gratuites et collections exclusives avec schémas de coupe et mesures précises.',
      cta: 'Voir les tutoriels',
      route: '/tutoriels/',
      icon: <FileDown className="w-5 h-5" />,
      iconBg: 'bg-[#8EA095] text-white',
      cardTint: 'bg-[#AFC6B7]/20 border-[#8EA095]/45',
    },
    {
      id: 'catalogues',
      label: 'Collections en vigueur',
      title: 'Catalogues Stampin’ Up!',
      description:
        'Feuillette les nouveautés de la saison en version numérique ou demande ton exemplaire papier gratuit.',
      cta: 'Consulter les catalogues',
      route: '/catalogues-stampinup/',
      icon: <BookOpen className="w-5 h-5" />,
      iconBg: 'bg-[#007580] text-white',
      cardTint: 'bg-[#FAF1D1]/45 border-[#E3B9B3]',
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
      a: 'Avec le kit, tu reçois les papiers pré-coupés, rubans et embellissements directement chez toi chaque mois. En option virtuelle, tu accèdes aux mêmes cours Zoom, rediffusions, 5 ans d’archives et PDF en utilisant ton propre matériel.',
    },
    {
      q: 'Puis-je annuler mon abonnement au Club de cartes à tout moment ?',
      a: 'Oui, sans aucun engagement. Tu peux gérer ou annuler ton abonnement en un clic directement dans ton compte quand tu le souhaites.',
    },
  ];

  return (
    <div className="bg-white text-[#1A2B2E]">
      {/* 1. HERO — Promesse claire + 1 bouton principal à gauche, 1 seule photo chaleureuse à droite */}
      <section className="relative overflow-hidden border-b border-[#E5D4D3]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle at 40% 40%, #E5D4D3 0%, #E3B9B3 30%, #FAF1D1 62%, #7CA7AD 90%, transparent 100%)',
            filter: 'blur(40px)',
          }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-14 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Gauche : tout le texte et l'unique appel à l'action principal */}
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium tracking-wide text-[#007580]">
                Démonstratrice indépendante Stampin’ Up! · Depuis 2013
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.15rem] font-semibold tracking-tight leading-[1.08] text-[#1A2B2E] text-balance">
                Décroche du quotidien grâce à la carterie guidée.
              </h1>

              <p className="text-base sm:text-lg text-[#526669] leading-relaxed max-w-xl">
                Des projets pas-à-pas, des papiers coordonnés et une communauté chaleureuse pour nourrir ta créativité et relâcher le stress, une carte à la fois.
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => go('/club-creatif-stampin-up/')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium text-white bg-[#007580] hover:bg-[#0095A9] rounded-xl transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580]"
                >
                  <span>Découvrir le Club de cartes</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            {/* Droite : une seule belle photo chaleureuse d'Andrée en train de créer, sans texte par-dessus */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border-2 border-[#E3B9B3] bg-[#E5D4D3]/25 aspect-[4/3] lg:aspect-[5/4] shadow-xs">
                <img
                  src={SITE_IMAGES.andreeAbout}
                  alt="Andrée Catudal à sa table de création avec son tablier Stampin' Up!"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LES 4 OPTIONS — Grille 2x2 équilibrée, hauteur égale, 1 bouton clair par carte */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
        <div className="max-w-2xl mb-7 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1A2B2E] text-balance">
            Quatre façons simples de nourrir ta créativité
          </h2>
          <p className="text-sm sm:text-base text-[#526669] leading-relaxed">
            Choisis ce qui te fait le plus plaisir aujourd’hui : fournitures coordonnées, cours guidé, tutoriels à imprimer ou catalogues de saison.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {fourOptions.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border p-6 flex flex-col justify-between gap-5 transition-colors hover:border-[#007580] ${item.cardTint}`}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-xl shrink-0 ${item.iconBg}`}
                  >
                    {item.icon}
                  </span>
                  <span className="text-xs font-medium text-[#007580]">
                    {item.label}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-semibold text-[#1A2B2E]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#526669] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => go(item.route)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#007580] bg-white border border-[#DADADA] hover:border-[#007580] hover:bg-[#007580] hover:text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580]"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BANNIÈRE VEDETTE SARCELLES — Focus unique sur l'abonnement Club de cartes */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 lg:pb-12">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#007580] via-[#007580] to-[#0095A9] text-white p-7 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-24 w-80 h-80 rounded-full opacity-25"
            style={{ background: 'radial-gradient(circle, #E3B9B3 0%, transparent 70%)' }}
          />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-wide text-[#FAF1D1]">
                Le Club de cartes · Académie créative
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white text-balance">
                Crée trois magnifiques cartes chaque mois, avec ou sans kit.
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                Rejoins notre atelier en direct sur Zoom l’avant-dernier mercredi du mois et débloque immédiatement 5 ans d’archives de cours, vidéos techniques et tutoriels PDF.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => go('/club-creatif-stampin-up/')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#007580] bg-[#FAF1D1] hover:bg-white rounded-xl transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF1D1]"
                >
                  <span>Voir les formules du Club</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/10 border border-white/20 rounded-xl p-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 items-center">
              <div className="w-28 sm:w-32 shrink-0 rounded-lg overflow-hidden border border-white/20 bg-white">
                <img
                  src={SITE_IMAGES.academieCard}
                  alt="Carte créée pour l'Académie créative"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#FAF1D1]">
                  Inclus dans ton abonnement
                </p>
                <ul className="space-y-2 text-sm text-white/95">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FAF1D1] shrink-0 mt-0.5" />
                    <span>5 ans de classes mensuelles et vidéos techniques</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FAF1D1] shrink-0 mt-0.5" />
                    <span>Cours Zoom en direct + rediffusion + PDF</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FAF1D1] shrink-0 mt-0.5" />
                    <span>Formule virtuelle (dès 25 $/mois) ou avec kit</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INFOLETTRE GRATUITE — Plan One Sheet Wonder */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 lg:pb-12">
        <div className="bg-gradient-to-r from-[#E5D4D3]/45 via-[#FAF1D1]/55 to-[#E5D4D3]/35 border border-[#E3B9B3] rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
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
                <div className="bg-white border border-[#007580]/30 rounded-xl p-4 flex items-start gap-3">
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
                      className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-[#DADADA] rounded-lg focus:outline-none focus:border-[#007580]"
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

      {/* 5. PREUVE SOCIALE (Chiffres clés clairs) + FAQ COURTE */}
      <section className="border-t border-[#E5D4D3] bg-[#E5D4D3]/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-12 space-y-10">
          {/* Chiffres clés clairs */}
          <div className="space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#1A2B2E] text-balance">
                Une passion partagée depuis plus de dix ans
              </h2>
              <p className="text-sm text-[#526669]">
                Des ressources fiables et accessibles pour créer avec plaisir, quel que soit ton niveau.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {keyMetrics.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white border border-[#E5D4D3] rounded-xl p-5"
                >
                  <p className="text-2xl sm:text-3xl font-semibold tabular-nums text-[#007580]">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-[#526669] mt-1.5 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ courte (3 questions) */}
          <div className="max-w-3xl mx-auto pt-4 border-t border-[#E5D4D3]">
            <div className="mb-5 space-y-1 text-center">
              <h2 className="text-xl sm:text-2xl font-semibold text-[#1A2B2E]">
                Questions fréquentes
              </h2>
              <p className="text-sm text-[#526669]">
                Tout ce que tu dois savoir avant de te lancer.
              </p>
            </div>

            <div className="bg-white border border-[#E5D4D3] rounded-2xl divide-y divide-[#E5D4D3] px-5 sm:px-6">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left py-0.5 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-medium text-[#1A2B2E]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#007580] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-sm text-[#526669] leading-relaxed pr-6">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
