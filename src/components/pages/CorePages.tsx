import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  FileDown,
  Gift,
  Mail,
  Minus,
  Package,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import rawTutorialsData from '../../data/tutorials.json';
import { SITE_IMAGES, withBase, type RouteSlug } from '../../data/siteArchitecture';

export interface TutorialRecord {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  pagesCount: string;
  isPaid: boolean;
  price: string;
  fileUrl: string;
  checkoutUrl: string;
}

const TUTORIALS: TutorialRecord[] = (rawTutorialsData as TutorialRecord[]).map((tut) => ({
  ...tut,
  coverImage: withBase(tut.coverImage),
  fileUrl: tut.fileUrl ? withBase(tut.fileUrl) : '',
}));

interface CorePagesProps {
  route: RouteSlug;
  onNavigate: (route: RouteSlug) => void;
}

export const CorePages: React.FC<CorePagesProps> = ({ route, onNavigate }) => {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('Club de cartes / Académie créative');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [contactError, setContactError] = useState('');
  const [tutorialFilter, setTutorialFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [selectedVirtualPlan, setSelectedVirtualPlan] = useState<'monthly' | 'quarterly' | 'semiannual'>('monthly');
  const [selectedKitPlan, setSelectedKitPlan] = useState<'postage' | 'gatineau'>('postage');
  const [openClubFaq, setOpenClubFaq] = useState<number | null>(null);

  const VIRTUAL_PLANS = [
    {
      id: 'monthly' as const,
      price: '25 $',
      cadence: '/ mois',
      label: 'Forfait mensuel',
      note: 'Souple et accessible pour commencer',
      compareAt: '',
      savingsBadge: '',
      checkoutUrl: 'https://checkout.teachable.com/secure/941763/checkout/order_z0htrjw0',
    },
    {
      id: 'quarterly' as const,
      price: '65 $',
      cadence: '/ 3 mois',
      label: 'Plan 3 mois',
      note: 'Revient à 21,67 $ / mois',
      compareAt: '75 $',
      savingsBadge: '10 $ de rabais',
      checkoutUrl: 'https://checkout.teachable.com/secure/941763/checkout/order_qhg45msv',
    },
    {
      id: 'semiannual' as const,
      price: '125 $',
      cadence: '/ 6 mois',
      label: 'Plan 6 mois',
      note: 'Revient à 20,83 $ / mois',
      compareAt: '150 $',
      savingsBadge: '1 mois gratuit',
      checkoutUrl: 'https://checkout.teachable.com/secure/941763/checkout/order_0yhhq6dd',
    },
  ];

  const KIT_PLANS = [
    {
      id: 'postage' as const,
      price: '62 $',
      cadence: '/ mois',
      label: 'Avec kit · Livré chez toi',
      note: 'Frais de poste inclus partout au Canada',
      checkoutUrl: 'https://checkout.teachable.com/secure/941763/checkout/order_d7nbbl69',
    },
    {
      id: 'gatineau' as const,
      price: '55 $',
      cadence: '/ mois',
      label: 'Avec kit · Cueillette à Gatineau',
      note: 'Sans frais de poste (ramassage local)',
      checkoutUrl: 'https://checkout.teachable.com/secure/941763/checkout/order_vp41cmwp',
    },
  ];

  const activeVirtualPlan =
    VIRTUAL_PLANS.find((p) => p.id === selectedVirtualPlan) || VIRTUAL_PLANS[0];
  const activeKitPlan =
    KIT_PLANS.find((p) => p.id === selectedKitPlan) || KIT_PLANS[0];

  const baseRoute = (route.split('#')[0] || '/') as RouteSlug;

  const go = (target: RouteSlug) => {
    onNavigate(target);
    if (!target.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isBoutiqueView =
    baseRoute === '/la-boutique/' ||
    baseRoute === '/boutique/';
  const isTutorielsView = baseRoute === '/tutoriels/';

  if (
    isBoutiqueView ||
    isTutorielsView ||
    baseRoute === '/club-creatif-stampin-up/' ||
    baseRoute === '/catalogues-stampinup/'
  ) {
    return (
      <div className="bg-white text-[#1A2B2E]">
        {isBoutiqueView && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-7 pb-12 sm:pt-9 sm:pb-16">
            <header className="max-w-2xl space-y-2 mb-7">
              <h1 className="text-3xl sm:text-4xl font-bold italic tracking-tight text-[#007580]">
                La Boutique
              </h1>
              <p className="text-sm sm:text-base text-[#526669] leading-relaxed">
                Choisis par où commencer : produits officiels Stampin’ Up!, Club de cartes, tutoriels PDF ou catalogues en vigueur.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Carte 1 : Boutique Stampin' Up! (Mise en avant) */}
              <a
                href="https://www.stampinup.ca/fr/?demoid=2126905"
                target="_blank"
                rel="noreferrer"
                className="group relative flex flex-col justify-between gap-5 p-6 sm:p-7 rounded-2xl border-2 border-[#007580] bg-gradient-to-br from-[#E5D4D3]/45 via-[#FAF1D1]/30 to-white shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580]"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#007580] text-white shrink-0">
                      <ShoppingBag className="w-5 h-5" />
                    </span>
                    <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-md bg-[#FAF1D1] text-[#007580] border border-[#E3B9B3] whitespace-nowrap">
                      Commander en ligne
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#007580] group-hover:text-[#0095A9] transition-colors">
                      Boutique Stampin’ Up!
                    </h2>
                    <p className="text-sm sm:text-[15px] text-[#526669] leading-relaxed">
                      Papier, étampes, encres et outils officiels livrés directement chez toi.
                    </p>
                  </div>
                </div>
                <div className="pt-1">
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#007580] group-hover:bg-[#0095A9] rounded-lg transition-colors whitespace-nowrap">
                    <span>Magasiner les produits</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>

              {/* Carte 2 : Le Club de cartes (Académie créative) — Hover Bleu Côtier & Turquoise */}
              <a
                href="#/club-creatif-stampin-up/"
                onClick={(e) => {
                  e.preventDefault();
                  go('/club-creatif-stampin-up/');
                }}
                className="group flex flex-col justify-between gap-5 p-6 sm:p-7 rounded-2xl border border-[#E5D4D3] bg-white hover:border-[#0095A9] hover:bg-gradient-to-br hover:from-[#7CA7AD]/35 hover:via-[#7CA7AD]/15 hover:to-[#FAF1D1]/35 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580]"
              >
                <div className="space-y-3.5">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#7CA7AD]/25 text-[#007580] group-hover:bg-[#0095A9] group-hover:text-white transition-colors shrink-0">
                    <Calendar className="w-5 h-5" />
                  </span>
                  <div className="space-y-1.5">
                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1A2B2E] group-hover:text-[#007580] transition-colors">
                      Le Club de cartes (Académie créative)
                    </h2>
                    <p className="text-sm sm:text-[15px] text-[#526669] group-hover:text-[#1A2B2E]/85 leading-relaxed transition-colors">
                      Cours mensuels en direct, 5 ans d&apos;archives et kits livrés à la maison.
                    </p>
                  </div>
                </div>
                <div className="pt-1">
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#007580] bg-[#F8FAFA] border border-[#DADADA] group-hover:border-[#0095A9] group-hover:bg-[#0095A9] group-hover:text-white rounded-lg transition-colors whitespace-nowrap">
                    <span>Découvrir le Club</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>

              {/* Carte 3 : Tutoriels PDF (Gratuits & Payants) — Hover Sauge Pastel */}
              <a
                href="#/tutoriels/"
                onClick={(e) => {
                  e.preventDefault();
                  go('/tutoriels/');
                }}
                className="group flex flex-col justify-between gap-5 p-6 sm:p-7 rounded-2xl border border-[#E5D4D3] bg-white hover:border-[#8EA095] hover:bg-gradient-to-br hover:from-[#AFC6B7]/50 hover:via-[#AFC6B7]/22 hover:to-[#FAF1D1]/35 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580]"
              >
                <div className="space-y-3.5">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#AFC6B7]/35 text-[#007580] group-hover:bg-[#8EA095] group-hover:text-white transition-colors shrink-0">
                    <FileDown className="w-5 h-5" />
                  </span>
                  <div className="space-y-1.5">
                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1A2B2E] group-hover:text-[#007580] transition-colors">
                      Tutoriels PDF (Gratuits &amp; Payants)
                    </h2>
                    <p className="text-sm sm:text-[15px] text-[#526669] group-hover:text-[#1A2B2E]/85 leading-relaxed transition-colors">
                      Pas-à-pas détaillés à télécharger pour créer à ton rythme.
                    </p>
                  </div>
                </div>
                <div className="pt-1">
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#007580] bg-[#F8FAFA] border border-[#DADADA] group-hover:border-[#007580] group-hover:bg-[#007580] group-hover:text-white rounded-lg transition-colors whitespace-nowrap">
                    <span>Voir les tutoriels</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>

              {/* Carte 4 : Catalogues Stampin' Up! — Hover Sable Doux & Rose Poudré */}
              <a
                href="#/catalogues-stampinup/"
                onClick={(e) => {
                  e.preventDefault();
                  go('/catalogues-stampinup/');
                }}
                className="group flex flex-col justify-between gap-5 p-6 sm:p-7 rounded-2xl border border-[#E5D4D3] bg-white hover:border-[#E3B9B3] hover:bg-gradient-to-br hover:from-[#FAF1D1]/90 hover:via-[#E5D4D3]/45 hover:to-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580]"
              >
                <div className="space-y-3.5">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FAF1D1] text-[#007580] group-hover:bg-[#007580] group-hover:text-[#FAF1D1] transition-colors shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </span>
                  <div className="space-y-1.5">
                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1A2B2E] group-hover:text-[#007580] transition-colors">
                      Catalogues Stampin’ Up!
                    </h2>
                    <p className="text-sm sm:text-[15px] text-[#526669] group-hover:text-[#1A2B2E]/85 leading-relaxed transition-colors">
                      Feuillette les catalogues en ligne ou commande ta copie papier.
                    </p>
                  </div>
                </div>
                <div className="pt-1">
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#007580] bg-[#F8FAFA] border border-[#DADADA] group-hover:border-[#007580] group-hover:bg-[#007580] group-hover:text-white rounded-lg transition-colors whitespace-nowrap">
                    <span>Consulter les catalogues</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </div>
          </div>
        )}

        {isTutorielsView && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
            <a
              href="#/la-boutique/"
              onClick={(e) => {
                e.preventDefault();
                go('/la-boutique/');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526669] hover:text-[#007580] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Retour à la Boutique
            </a>

            {/* Page dédiée : Tutoriels PDF à télécharger (/tutoriels/) */}
            {(() => {
              const filteredTutorials = TUTORIALS.filter((tut) => {
                if (tutorialFilter === 'free') return !tut.isPaid;
                if (tutorialFilter === 'paid') return tut.isPaid;
                return true;
              });

              return (
                <section id="tutoriels" className="space-y-6">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="max-w-2xl space-y-2">
                      <p className="text-xs font-medium uppercase tracking-wider text-[#007580]">
                        Fiches techniques PDF · Étape par étape
                      </p>
                      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A2B2E]">
                        Tutoriels PDF à télécharger
                      </h1>
                      <p className="text-sm sm:text-base text-[#526669] leading-relaxed">
                        Retrouve mes fiches techniques imprimables avec schémas de coupe, mesures précises et consignes d’assemblage — tutoriels gratuits et collections exclusives.
                      </p>
                    </div>
                    <p className="text-xs text-[#526669] tabular-nums shrink-0">
                      {filteredTutorials.length}{' '}
                      {filteredTutorials.length > 1 ? 'fiches disponibles' : 'fiche disponible'}
                    </p>
                  </div>

                  {/* Filter Tabs: Tous / Gratuits / Payants */}
                  <div
                    className="flex flex-wrap items-center gap-2"
                    role="tablist"
                    aria-label="Filtrer les tutoriels PDF"
                  >
                    {[
                      { key: 'all' as const, label: 'Tous' },
                      { key: 'free' as const, label: 'Gratuits' },
                      { key: 'paid' as const, label: 'Payants' },
                    ].map((tab) => {
                      const active = tutorialFilter === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setTutorialFilter(tab.key)}
                          className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#007580] text-white'
                              : 'bg-white text-[#526669] border border-[#DADADA] hover:text-[#1A2B2E] hover:border-[#007580]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {filteredTutorials.length === 0 ? (
                    <div className="bg-[#F8FAFA] border border-[#DADADA] rounded-2xl p-8 text-center space-y-3">
                      <p className="text-base font-medium text-[#1A2B2E]">
                        Nos prochains tutoriels PDF exclusifs seront ajoutés ici très bientôt.
                      </p>
                      <p className="text-sm text-[#526669] max-w-lg mx-auto">
                        En attendant, profite de nos {TUTORIALS.filter((t) => !t.isPaid).length} fiches gratuites ou découvre les projets mensuels du Club de cartes.
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setTutorialFilter('free')}
                          className="px-4 py-2 text-xs font-medium text-white bg-[#007580] hover:bg-[#0095A9] rounded-lg transition-colors cursor-pointer"
                        >
                          Voir les tutoriels gratuits
                        </button>
                        <button
                          type="button"
                          onClick={() => go('/club-creatif-stampin-up/')}
                          className="px-4 py-2 text-xs font-medium text-[#1A2B2E] bg-white border border-[#DADADA] hover:border-[#007580] rounded-lg transition-colors cursor-pointer"
                        >
                          Découvrir le Club de cartes
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredTutorials.map((tut) => (
                        <article
                          key={tut.id}
                          className="group bg-white border border-[#DADADA] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#007580] transition-colors"
                        >
                          <div>
                            <div className="aspect-[4/3] bg-[#E5D4D3]/25 border-b border-[#E5D4D3] overflow-hidden p-3 flex items-center justify-center">
                              <img
                                src={tut.coverImage}
                                alt={`Aperçu du tutoriel ${tut.title}`}
                                loading="lazy"
                                className="w-full h-full object-cover object-top rounded-lg border border-[#DADADA] bg-white group-hover:scale-[1.02] transition-transform duration-200"
                              />
                            </div>

                            <div className="p-5 space-y-2.5">
                              <div className="flex items-center justify-between gap-2">
                                {tut.isPaid ? (
                                  <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-md bg-[#FAF1D1] text-[#1A2B2E] border border-[#DADADA] tabular-nums">
                                    {tut.price}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center px-2.5 py-0.5 text-[11px] font-medium rounded-md bg-[#F8FAFA] text-[#007580] border border-[#007580]/25">
                                    Gratuit
                                  </span>
                                )}
                                <span className="text-xs text-[#526669] tabular-nums">
                                  {tut.pagesCount}
                                </span>
                              </div>

                              <h3 className="text-base font-semibold text-[#1A2B2E] leading-snug">
                                {tut.title}
                              </h3>

                              <p className="text-sm text-[#526669] leading-relaxed">
                                {tut.description}
                              </p>

                              {tut.isPaid && (
                                <ul className="pt-2 border-t border-[#DADADA] space-y-1 text-xs text-[#526669]">
                                  <li className="flex items-center gap-1.5">
                                    <Check className="w-3.5 h-3.5 text-[#007580] shrink-0" />
                                    <span>Guide complet ({tut.pagesCount})</span>
                                  </li>
                                  <li className="flex items-center gap-1.5">
                                    <Check className="w-3.5 h-3.5 text-[#007580] shrink-0" />
                                    <span>Photos pas à pas et gabarits</span>
                                  </li>
                                  <li className="flex items-center gap-1.5">
                                    <Check className="w-3.5 h-3.5 text-[#007580] shrink-0" />
                                    <span>Liste détaillée du matériel</span>
                                  </li>
                                </ul>
                              )}
                            </div>
                          </div>

                          <div className="px-5 pb-5 pt-1">
                            {tut.isPaid ? (
                              <a
                                href={tut.checkoutUrl || '#'}
                                target="_blank"
                                rel="noreferrer"
                                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1A2B2E] bg-[#FAF1D1] hover:bg-[#F3E5B1] border border-[#DADADA] rounded-lg transition-colors"
                              >
                                <ShoppingBag className="w-4 h-4 text-[#007580] shrink-0" />
                                <span>Acheter le tutoriel</span>
                                <ExternalLink className="w-3 h-3 shrink-0" />
                              </a>
                            ) : (
                              <a
                                href={tut.fileUrl}
                                target="_blank"
                                rel="noreferrer"
                                download
                                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#007580] hover:bg-[#0095A9] rounded-lg transition-colors"
                              >
                                <FileDown className="w-4 h-4 shrink-0" />
                                <span>Télécharger le PDF</span>
                              </a>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              );
            })()}
          </div>
        )}

        {baseRoute === '/club-creatif-stampin-up/' && (
          <div className="bg-white text-[#1A2B2E]">
            {/* 1. HERO — Palette officielle Sarcelle #007580 -> Turquoise #0095A9 + motifs étoiles & vagues */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#007580] via-[#007580] to-[#0095A9] text-white border-b-4 border-[#E3B9B3]">
              {/* Motifs subtils tirés de la charte graphique (étoiles 4 branches + vagues) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 220"
                fill="none"
                className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-25 hidden sm:block"
              >
                {/* 4-point stars */}
                <path d="M230 34 L233 43 L242 46 L233 49 L230 58 L227 49 L218 46 L227 43 Z" fill="#FAF1D1" />
                <path d="M286 54 L288 60 L294 62 L288 64 L286 70 L284 64 L278 62 L284 60 Z" fill="#E3B9B3" />
                <path d="M196 76 L198 81 L203 83 L198 85 L196 90 L194 85 L189 83 L194 81 Z" fill="#E5D4D3" />
                <path d="M318 100 L321 108 L329 111 L321 114 L318 122 L315 114 L307 111 L315 108 Z" fill="#FAF1D1" />
                {/* 4 flowing coastal waves */}
                <path d="M120 155 C175 155, 210 115, 265 115 C300 115, 330 130, 360 122" stroke="#FAF1D1" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M135 167 C190 167, 225 127, 280 127 C315 127, 338 140, 360 134" stroke="#E3B9B3" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M150 179 C205 179, 240 139, 295 139 C325 139, 345 150, 360 146" stroke="#AFC6B7" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M165 191 C220 191, 255 151, 310 151 C335 151, 350 160, 360 158" stroke="#E5D4D3" strokeWidth="1.5" strokeLinecap="round" />
              </svg>

              <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-7 pb-14 sm:pt-9 sm:pb-16 space-y-7">
                <a
                  href="#/la-boutique/"
                  onClick={(e) => {
                    e.preventDefault();
                    go('/la-boutique/');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF1D1] hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Retour à la Boutique
                </a>

                <div className="max-w-3xl mx-auto text-center flex flex-col items-center space-y-6">
                  <div className="space-y-4">
                    <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#FAF1D1] text-xs font-semibold uppercase tracking-wider text-[#007580]">
                      <span>Club de cartes · Académie créative</span>
                    </p>
                    <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.14] text-white text-balance">
                      Crée trois magnifiques cartes chaque mois{' '}
                      <span className="text-[#FAF1D1]">même si tu as peu de temps!</span>
                    </h1>
                  </div>

                  {/* Portrait circulaire d'Andrée placé entre le titre et le texte */}
                  <div className="relative flex items-center justify-center py-1">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-4 rounded-full opacity-40 blur-2xl"
                      style={{
                        background:
                          'radial-gradient(circle, #FAF1D1 0%, #E3B9B3 55%, transparent 75%)',
                      }}
                    />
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
                        opacity="0.85"
                      />
                      <path
                        d="M254 148 A116 116 0 0 1 92 246"
                        stroke="#FAF1D1"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                    </svg>
                    <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden ring-4 ring-[#FAF1D1]/90 shadow-lg bg-[#007580]">
                      <img
                        src={SITE_IMAGES.andreeContact}
                        alt="Andrée Catudal souriante à sa table de création de cartes"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top scale-[1.03]"
                      />
                    </div>
                  </div>

                  <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
                    Rejoins le Club de cartes et débloque immédiatement{' '}
                    <strong className="font-semibold text-[#FAF1D1]">5 ans d&apos;archives</strong>{' '}
                    (des dizaines de classes et de vidéos techniques) dès ton inscription — en plus d&apos;un nouveau cours en direct et de projets exclusifs chaque mois.
                  </p>

                  <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById('forfaits');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#007580] bg-[#FAF1D1] hover:bg-white rounded-xl transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                    >
                      <span>Choisir mon forfait</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="text-xs sm:text-sm font-medium text-[#E5D4D3]">
                      Accès immédiat · Sans engagement
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. QU'EST-CE QUE LE CLUB DE CARTES ? — Mise en page ouverte et aérée (sans boites fermées) */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-16 space-y-12">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0095A9]">
                  Un rendez-vous créatif chaque mois
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#007580] text-balance">
                  Qu&apos;est-ce que le club de cartes?
                </h2>
                <p className="text-base text-[#526669] leading-relaxed">
                  Le club de cartes, c&apos;est un rendez-vous mensuel pour découvrir et développer ta créativité dans une ambiance chaleureuse et bien plus encore!
                </p>
              </div>

              {/* 2 colonnes éditoriales ouvertes séparées par de l'espace et un fin filet */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 pt-2">
                <div className="border-t-2 border-[#E3B9B3] pt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#007580]/10 text-[#007580] shrink-0">
                      <Video className="w-4 h-4" />
                    </span>
                    <h3 className="text-lg font-bold text-[#007580]">
                      Accès en tout temps dès ton inscription
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm sm:text-[15px] text-[#1A2B2E]">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#007580] shrink-0 mt-1" />
                      <span>Une bibliothèque de vidéos techniques</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#007580] shrink-0 mt-1" />
                      <span>5 ans de classes mensuelles</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#007580] shrink-0 mt-1" />
                      <span>Des tonnes de pliages originaux, des trucs et astuces</span>
                    </li>
                  </ul>
                </div>

                <div className="border-t-2 border-[#7CA7AD] pt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0095A9]/10 text-[#0095A9] shrink-0">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <h3 className="text-lg font-bold text-[#007580]">
                      Chaque mois, du nouveau contenu s&apos;ajoute
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm sm:text-[15px] text-[#1A2B2E]">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-1" />
                      <span>Classe de cartes (vidéo Zoom + tutoriel PDF)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-1" />
                      <span>Kit de cartes pour la classe (dans l&apos;option avec kit)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-1" />
                      <span>Soirée créative libre (Zoom en direct, non enregistrée)</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Phrase d'invitation ouverte + filet décoratif vague */}
              <div className="pt-2 text-center space-y-3">
                <p className="text-lg sm:text-xl font-semibold text-[#007580] max-w-2xl mx-auto text-balance">
                  Viens t&apos;amuser à créer de jolies cartes chaque mois en bonne compagnie!
                </p>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 18"
                  fill="none"
                  className="w-36 h-auto mx-auto opacity-80"
                >
                  <path d="M4 12 C46 12, 68 4, 108 4 C136 4, 156 10, 176 7" stroke="#E3B9B3" strokeWidth="1.75" strokeLinecap="round" />
                  <path d="M18 16 C60 16, 82 8, 122 8 C146 8, 162 13, 176 11" stroke="#7CA7AD" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            </section>

            {/* 3. EN DIRECT & EN REDIFFUSION — Bandeau ouvert pleine largeur */}
            <section className="border-y border-[#7CA7AD]/35 bg-[#7CA7AD]/10">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 py-11 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4 space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0095A9]">
                    En direct &amp; en rediffusion
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#007580] leading-snug">
                    L&apos;avant-dernier mercredi de chaque mois
                  </h2>
                </div>
                <div className="md:col-span-8 space-y-3 text-sm sm:text-base text-[#1A2B2E] leading-relaxed">
                  <p>
                    Mon cours de cartes se donne en direct sur Zoom. Tu peux me poser tes questions directement pendant le cours, prendre de la confiance dans ta création et apprendre plein de petits trucs.
                  </p>
                  <p className="text-[#526669]">
                    Tu ne peux pas être présente en direct? Aucun souci : le cours est enregistré et disponible en rediffusion en tout temps dans l&apos;Académie créative.
                  </p>
                </div>
              </div>
            </section>

            {/* 4. DEUX FAÇONS DE PARTICIPER — Comparaison claire côte à côte (sans répétition) */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-16 space-y-8">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0095A9]">
                  Deux façons de participer
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#007580] text-balance">
                  Choisis la formule qui te convient le mieux
                </h2>
                <p className="text-sm sm:text-base text-[#526669]">
                  Même ambiance chaleureuse, mêmes 5 ans d&apos;archives — seule la réception du matériel change.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                {/* Option 1 : Le Club Virtuel (Sans kit) */}
                <div className="rounded-2xl bg-[#7CA7AD]/10 border border-[#7CA7AD]/45 p-7 sm:p-8 flex flex-col justify-between gap-6 transition-all duration-200 hover:border-[#007580]">
                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#0095A9]">
                        100 % en ligne · Sans kit
                      </p>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#007580]">
                        Le Club Virtuel
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#526669] leading-relaxed">
                        Idéal si tu as déjà le matériel nécessaire à la maison et que tu souhaites créer à ton rythme avec tes propres papiers et couleurs.
                      </p>
                    </div>

                    <ul className="space-y-3 text-sm sm:text-[15px] text-[#1A2B2E]">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-1" />
                        <span>Accès au cours en direct sur Zoom chaque mois + rediffusion illimitée</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-1" />
                        <span>Tutoriel PDF détaillé avec mesures précises pour les 3 modèles du mois</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-1" />
                        <span>Déblocage immédiat des 5 ans d&apos;archives et vidéos techniques</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-1" />
                        <span>Soirée créative libre sur Zoom incluse chaque mois</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#7CA7AD]/35 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm text-[#526669]">
                      Dès <strong className="font-semibold text-[#007580]">25 $/mois</strong> · Sans engagement
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById('forfaits');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#007580] hover:text-[#0095A9] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Voir les tarifs virtuels</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Option 2 : Le Club avec Kit (Livré directement chez toi) */}
                <div className="rounded-2xl bg-gradient-to-br from-[#FAF1D1]/70 via-[#FAF1D1]/30 to-[#E5D4D3]/35 border border-[#E3B9B3] p-7 sm:p-8 flex flex-col justify-between gap-6 transition-all duration-200 hover:border-[#007580]">
                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#0095A9]">
                        Livré directement chez toi · Clé en main
                      </p>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#007580]">
                        Le Club avec kit
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#526669] leading-relaxed">
                        Tout l&apos;accès virtuel <strong className="font-semibold text-[#1A2B2E]">plus</strong> un kit préparé chaque mois pour profiter pleinement de la classe, sans rien couper d&apos;avance :
                      </p>
                    </div>

                    <ul className="space-y-3 text-sm sm:text-[15px] text-[#1A2B2E]">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#007580] shrink-0 mt-1" />
                        <span>
                          La moitié du papier design, ruban et embellissements{' '}
                          <strong className="font-semibold text-[#007580]">
                            (valeur d&apos;environ 30 $ en produit)
                          </strong>
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#007580] shrink-0 mt-1" />
                        <span>
                          Le matériel pré-coupé pour faire{' '}
                          <strong className="font-semibold text-[#007580]">
                            6 cartes (2 de chaque modèle)
                          </strong>
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Gift className="w-4 h-4 text-[#007580] shrink-0 mt-1" />
                        <span>
                          <strong className="font-semibold text-[#007580]">
                            Cadeau fidélité :
                          </strong>{' '}
                          reçois un cadeau avec ton kit tous les 6 mois consécutifs, en plus de surprises à l&apos;occasion!
                        </span>
                      </li>
                    </ul>

                    <p className="text-xs text-[#526669] leading-relaxed">
                      Le jeu d’étampes ou le lot utilisé n’est pas inclus, mais tu peux te le procurer en supplément. Tu peux t’abonner et te désabonner à tout moment.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E3B9B3]/70 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm text-[#526669]">
                      <strong className="font-semibold text-[#007580]">62 $/mois</strong> livré ·{' '}
                      <strong className="font-semibold text-[#007580]">55 $/mois</strong> à Gatineau
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById('forfaits');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#007580] hover:text-[#0095A9] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Voir les tarifs avec kit</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. TÉMOIGNAGES — Mise en page respirante SANS boites */}
            <section className="border-y border-[#E3B9B3]/60 bg-[#E5D4D3]/30">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 lg:py-16 space-y-10">
                <div className="text-center max-w-xl mx-auto space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0095A9]">
                    Témoignages de la communauté
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#007580]">
                    Ce que les élèves du Club disent
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  {[
                    {
                      quote:
                        "J’avais pas tous les matériaux alors j’ai utilisé ce que j’avais. Merci Andrée encore pour une belle soirée comme on aime.",
                      author: 'Donna',
                    },
                    {
                      quote:
                        'Merci Andrée pour ces beaux moments à créer ensemble... ça fait tellement de bien.',
                      author: 'Lise',
                    },
                    {
                      quote:
                        'Merci pour ce beau cours et la belle soirée, c’est toujours un plaisir de vous « voir » mesdames!',
                      author: 'Marie-Josée',
                    },
                    {
                      quote:
                        "J'ai beaucoup aimé mon expérience avec toi. Tu es un excellent professeur. Merci de partager tes connaissances avec nous. À réitérer...",
                      author: 'France',
                    },
                  ].map((item) => (
                    <figure
                      key={item.author}
                      className="pt-5 border-t border-[#E3B9B3] flex flex-col justify-between gap-3"
                    >
                      <blockquote className="text-base sm:text-[17px] text-[#1A2B2E] leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="text-2xl font-serif text-[#0095A9] mr-1 leading-none"
                        >
                          «
                        </span>
                        {item.quote}
                        <span
                          aria-hidden="true"
                          className="text-2xl font-serif text-[#0095A9] ml-1 leading-none"
                        >
                          »
                        </span>
                      </blockquote>
                      <figcaption className="text-sm font-semibold text-[#007580]">
                        — {item.author}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. QUI JE SUIS ? — Section éditoriale ouverte sans boite fermée (seule image conservée) */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 lg:py-16">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
                <div className="md:col-span-4 flex justify-center md:justify-start">
                  <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-4 border-[#E3B9B3] bg-white shrink-0 shadow-xs">
                    <img
                      src={SITE_IMAGES.andreePortrait}
                      alt="Andrée Catudal, démonstratrice indépendante Stampin' Up!"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="md:col-span-8 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0095A9]">
                    Ton animatrice
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#007580]">
                    Qui je suis ?
                  </h2>
                  <p className="text-base text-[#1A2B2E] leading-relaxed">
                    Je suis Andrée Catudal, démonstratrice indépendante Stampin&apos; Up! depuis plus de 10 ans.
                  </p>
                  <p className="text-base text-[#526669] leading-relaxed">
                    J&apos;adore partager ma passion pour la création de cartes et passer du bon temps entre amies.
                  </p>
                  <p className="font-script text-4xl text-[#007580] pt-1 leading-none">
                    Andrée Catudal
                  </p>
                </div>
              </div>
            </section>

            {/* 6. OPTIONS D'ABONNEMENT AVEC OU SANS KIT */}
            <section
              id="forfaits"
              className="border-t border-[#E3B9B3] bg-gradient-to-b from-[#E5D4D3]/35 via-[#FAF1D1]/25 to-white scroll-mt-20"
            >
              <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-10">
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0095A9]">
                    Inscription au Club de cartes
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#007580]">
                    Choisis ta formule : sans kit ou avec kit
                  </h2>
                  <p className="text-sm sm:text-base text-[#526669]">
                    Les deux formules incluent l&apos;accès immédiat aux 5 ans d&apos;archives, au cours Zoom mensuel, au tutoriel PDF et à la soirée créative libre.
                  </p>
                </div>

                {/* 2 colonnes équilibrées et scannables — Sarcelle #007580 & Rose Poudré #E3B9B3 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                  {/* Colonne 1 : Sans kit / Virtuel (bandeau Sarcelle #007580 -> #0095A9) */}
                  <div className="bg-white border-2 border-[#007580] rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs">
                    <div>
                      <div className="bg-gradient-to-r from-[#007580] to-[#0095A9] px-6 sm:px-8 py-5 flex items-start justify-between gap-3 text-white">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/15 text-[#FAF1D1] shrink-0">
                            <Video className="w-5 h-5" />
                          </span>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF1D1]">
                              100 % en ligne · Accessible
                            </p>
                            <h3 className="text-xl sm:text-2xl font-bold text-white">
                              Sans kit / Virtuel
                            </h3>
                          </div>
                        </div>
                        <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-md bg-[#FAF1D1] text-[#007580] whitespace-nowrap">
                          Dès 25 $/mois
                        </span>
                      </div>

                      <div className="p-6 sm:p-8 space-y-5">
                        <p className="text-sm text-[#526669] leading-relaxed">
                          Parfait pour commencer tout en douceur avec le matériel que tu as déjà à la maison — ou pour créer de partout dans le monde.
                        </p>

                        {/* 3 paliers virtuels sélectionnables */}
                        <div
                          className="space-y-2.5"
                          role="radiogroup"
                          aria-label="Forfaits sans kit / virtuel"
                        >
                          {VIRTUAL_PLANS.map((plan) => {
                            const active = selectedVirtualPlan === plan.id;
                            return (
                              <button
                                key={plan.id}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() => setSelectedVirtualPlan(plan.id)}
                                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580] ${
                                  active
                                    ? 'border-2 border-[#007580] bg-[#7CA7AD]/12'
                                    : 'border-[#DADADA] bg-white hover:border-[#0095A9]'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <span
                                    aria-hidden="true"
                                    className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                      active ? 'border-[#007580]' : 'border-[#B1B1B1]'
                                    }`}
                                  >
                                    {active && (
                                      <span className="w-2 h-2 rounded-full bg-[#007580]" />
                                    )}
                                  </span>
                                  <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="text-sm font-semibold text-[#1A2B2E]">
                                        {plan.label}
                                      </span>
                                      {plan.savingsBadge && (
                                        <span
                                          className={`inline-flex items-center px-2 py-0.5 text-[11px] font-semibold rounded-md whitespace-nowrap ${
                                            plan.id === 'semiannual'
                                              ? 'bg-[#0095A9] text-white'
                                              : 'bg-[#FAF1D1] text-[#007580] border border-[#E3B9B3]'
                                          }`}
                                        >
                                          {plan.savingsBadge}
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-xs text-[#526669] mt-0.5">{plan.note}</p>
                                  </div>
                                </div>

                                <div className="text-right shrink-0 tabular-nums">
                                  <div className="flex items-baseline justify-end gap-1.5">
                                    {plan.compareAt && (
                                      <span className="text-xs text-[#526669] line-through">
                                        {plan.compareAt}
                                      </span>
                                    )}
                                    <span className="text-lg font-bold text-[#007580]">
                                      {plan.price}
                                    </span>
                                  </div>
                                  <span className="text-[11px] text-[#526669] block -mt-0.5">
                                    {plan.cadence}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        <ul className="space-y-2 text-xs sm:text-sm text-[#1A2B2E] pt-1">
                          <li className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-0.5" />
                            <span>Cours Zoom en direct + rediffusion + tutoriel PDF chaque mois</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-0.5" />
                            <span>Accès immédiat aux 5 ans d&apos;archives et vidéos techniques</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-0.5" />
                            <span>Soirée créative libre sur Zoom incluse</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                      <a
                        href={activeVirtualPlan.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#007580] hover:bg-[#0095A9] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580]"
                      >
                        <span>Je m&apos;inscris — {activeVirtualPlan.price} {activeVirtualPlan.cadence}</span>
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                    </div>
                  </div>

                  {/* Colonne 2 : Avec kit mensuel (bandeau Rose Poudré #E3B9B3 -> #E5D4D3) */}
                  <div className="bg-white border-2 border-[#E3B9B3] rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs">
                    <div>
                      <div className="bg-gradient-to-r from-[#E3B9B3] to-[#E5D4D3] px-6 sm:px-8 py-5 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#007580] text-white shrink-0">
                            <Package className="w-5 h-5" />
                          </span>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#007580]">
                              Clé en main · Matériel inclus
                            </p>
                            <h3 className="text-xl sm:text-2xl font-bold text-[#1A2B2E]">
                              Le Club avec kit
                            </h3>
                          </div>
                        </div>
                        <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-md bg-[#FAF1D1] text-[#007580] whitespace-nowrap">
                          Cadeau aux 6 mois
                        </span>
                      </div>

                      <div className="p-6 sm:p-8 space-y-5">
                        <p className="text-sm text-[#526669] leading-relaxed">
                          Tout l&apos;accès virtuel <strong>plus</strong> le matériel préparé chaque mois (~30 $ de papier design, ruban, embellissements + pièces pré-coupées pour 6 cartes).
                        </p>

                        {/* 2 options avec kit sélectionnables */}
                        <div
                          className="space-y-2.5"
                          role="radiogroup"
                          aria-label="Forfaits avec kit"
                        >
                          {KIT_PLANS.map((plan) => {
                            const active = selectedKitPlan === plan.id;
                            return (
                              <button
                                key={plan.id}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() => setSelectedKitPlan(plan.id)}
                                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580] ${
                                  active
                                    ? 'border-2 border-[#007580] bg-[#E5D4D3]/35'
                                    : 'border-[#DADADA] bg-white hover:border-[#E3B9B3]'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <span
                                    aria-hidden="true"
                                    className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                      active ? 'border-[#007580]' : 'border-[#B1B1B1]'
                                    }`}
                                  >
                                    {active && (
                                      <span className="w-2 h-2 rounded-full bg-[#007580]" />
                                    )}
                                  </span>
                                  <div>
                                    <span className="text-sm font-semibold text-[#1A2B2E] block">
                                      {plan.label}
                                    </span>
                                    <p className="text-xs text-[#526669] mt-0.5">{plan.note}</p>
                                  </div>
                                </div>

                                <div className="text-right shrink-0 tabular-nums">
                                  <span className="text-lg font-bold text-[#007580] block">
                                    {plan.price}
                                  </span>
                                  <span className="text-[11px] text-[#526669] block -mt-0.5">
                                    {plan.cadence}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Date limite logistique du kit */}
                        <div className="flex items-start gap-2.5 rounded-xl bg-[#FAF1D1] border border-[#E3B9B3] p-3.5">
                          <Clock className="w-4 h-4 text-[#007580] shrink-0 mt-0.5" />
                          <p className="text-xs sm:text-[13px] text-[#1A2B2E] leading-relaxed">
                            <strong className="font-semibold text-[#007580]">Date limite du kit :</strong> Inscris-toi avant le <strong>5 du mois</strong> pour recevoir le kit du mois en cours (les commandes de produits et envois postaux partent juste après).
                          </p>
                        </div>

                        <ul className="space-y-2 text-xs sm:text-sm text-[#1A2B2E]">
                          <li className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-0.5" />
                            <span>Tout l&apos;accès virtuel + 5 ans d&apos;archives inclus</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#0095A9] shrink-0 mt-0.5" />
                            <span>Cadeau surprise offert tous les 6 mois consécutifs</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                      <a
                        href={activeKitPlan.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#007580] hover:bg-[#0095A9] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580]"
                      >
                        <span>Je m&apos;inscris — {activeKitPlan.price} {activeKitPlan.cadence}</span>
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Mention légale unique, discrète et claire */}
                <p className="text-xs text-[#526669] text-center max-w-2xl mx-auto leading-relaxed">
                  Tous les forfaits sont des abonnements facturés automatiquement selon la fréquence choisie (mensuelle, aux 3 mois ou aux 6 mois) jusqu&apos;à annulation. Tu peux annuler en tout temps à partir de la page de gestion de ton compte, sans engagement.
                </p>

                {/* Micro-FAQ dynamique avec bouton + / - */}
                <div className="pt-8 border-t border-[#E3B9B3] max-w-3xl mx-auto space-y-6">
                  <div className="text-center space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0095A9]">
                      Questions fréquentes
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#007580]">
                      Encore une petite hésitation ?
                    </h3>
                  </div>

                  <div className="divide-y divide-[#E3B9B3] border-y border-[#E3B9B3]">
                    {[
                      {
                        q: 'Est-ce que je dois être experte ?',
                        a: 'Non ! Le Club est conçu pour être accessible aux débutantes comme aux passionnées. Chaque étape est guidée simplement, sans pression.',
                      },
                      {
                        q: 'Que faire si je ne peux pas assister au Zoom en direct ?',
                        a: "Aucun souci : la rediffusion complète et le tutoriel PDF sont déposés dans l'Académie créative pour créer à ton rythme.",
                      },
                      {
                        q: "Comment fonctionne l'annulation ?",
                        a: 'En un clic directement dans la page de gestion de ton compte, à tout moment et sans aucun engagement.',
                      },
                    ].map((faq, idx) => {
                      const isOpen = openClubFaq === idx;
                      return (
                        <div key={faq.q} className="py-4">
                          <button
                            type="button"
                            onClick={() => setOpenClubFaq(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 text-left py-1 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007580] rounded-lg"
                          >
                            <span className="text-base font-semibold text-[#1A2B2E] group-hover:text-[#007580] transition-colors">
                              {faq.q}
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
                              <p className="pt-2.5 pb-1 pr-10 text-sm sm:text-[15px] text-[#526669] leading-relaxed">
                                {faq.a}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {baseRoute === '/catalogues-stampinup/' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
            <a
              href="#/la-boutique/"
              onClick={(e) => {
                e.preventDefault();
                go('/la-boutique/');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526669] hover:text-[#007580] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Retour à la Boutique
            </a>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium uppercase tracking-wider text-[#007580]">
                Catalogues Stampin’ Up!
              </p>
              <h1 className="text-3xl font-semibold">Catalogue Stampin’ Up! en vigueur</h1>
              <p className="text-base text-[#526669]">
                Feuillette la collection actuelle en format numérique ou demande ton exemplaire papier gratuit (au Canada).
              </p>
            </div>

            <div className="bg-white border border-[#DADADA] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-[#F8FAFA] border-b md:border-b-0 md:border-r border-[#DADADA] overflow-hidden flex items-center justify-center">
                <img
                  src={SITE_IMAGES.catalogueSepDec2026}
                  alt="Couverture du catalogue Stampin Up Septembre-Décembre 2026"
                  referrerPolicy="no-referrer"
                  className="w-full h-full max-h-[380px] object-contain p-4"
                />
              </div>
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#007580]">
                  <BookOpen className="w-4 h-4" />
                  <span>Édition francophone · Canada</span>
                </div>
                <h2 className="text-2xl font-semibold text-[#1A2B2E]">
                  Catalogue Septembre–Décembre 2026
                </h2>
                <p className="text-sm sm:text-base text-[#526669] leading-relaxed">
                  Collections festives des Fêtes, projets d’automne, calendriers de l’Avent et souvenirs saisonniers.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="https://www.stampinup.ca/fr/?demoid=2126905"
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 text-xs font-medium text-white bg-[#007580] hover:bg-[#0095A9] rounded-lg transition-colors"
                  >
                    Consulter en ligne
                  </a>
                  <button
                    type="button"
                    onClick={() => go('/contact/')}
                    className="px-5 py-2.5 text-xs font-medium text-[#1A2B2E] border border-[#DADADA] hover:border-[#007580] rounded-lg cursor-pointer transition-colors"
                  >
                    Demander la version papier
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    );
  }

  if (baseRoute === '/scrapbookeusespassionnees/') {
    return (
      <div className="bg-white text-[#1A2B2E]">
        <section className="border-b border-[#E5D4D3] bg-gradient-to-b from-[#E5D4D3]/40 via-[#FAF1D1]/25 to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 lg:py-14 space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0095A9]">
                Communauté francophone · Les Scrapbookeuses passionnées
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold italic tracking-tight text-[#007580] text-balance">
                Joindre Les Scrapbookeuses passionnées!
              </h1>
            </div>

            {/* Photo rectangulaire de l'équipe juste sous le titre pour bien voir chaque membre */}
            <figure className="max-w-4xl mx-auto rounded-2xl overflow-hidden border-2 border-[#E3B9B3] bg-white shadow-sm flex flex-col">
              <img
                src={SITE_IMAGES.montebelloRetreat2026}
                alt="Photo souvenir de notre weekend à Montebello en septembre 2026 avec Les Scrapbookeuses passionnées"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[540px] object-cover object-top"
              />
              <figcaption className="px-5 py-3 text-xs text-[#526669] bg-[#FAF1D1]/40 border-t border-[#E5D4D3] text-center">
                Photo souvenir de notre weekend à Montebello en septembre 2026.
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-base sm:text-lg text-[#526669] leading-relaxed">
                  La trousse de démarrage reste la meilleure offre chez Stampin’ Up! : que ce soit pour économiser sur ton propre matériel ou développer ton activité créative, tu décides de ton rythme.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => go('/contact/')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium text-white bg-[#007580] hover:bg-[#0095A9] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Discuter de l’adhésion avec Andrée</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white border border-[#E3B9B3] rounded-2xl p-6 space-y-4 shadow-2xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#007580]">
                  Trousse de base · Offre permanente
                </p>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold tabular-nums text-[#007580]">135 $</span>
                  <span className="text-sm text-[#526669]">
                    pour choisir <strong className="text-[#007580]">170 $ de produits</strong>
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-[#526669] border-t border-[#E5D4D3] pt-4">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#007580] shrink-0 mt-0.5" />
                    <span>Fournitures d’affaires offertes + carte de bienvenue faite main</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#007580] shrink-0 mt-0.5" />
                    <span>Rabais membre de 20 % sur tes achats suivants</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#007580] shrink-0 mt-0.5" />
                    <span>Aucune obligation de vendre ni de faire des ateliers</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-t-[3px] border-[#0095A9] bg-gradient-to-b from-[#7CA7AD]/20 via-[#7CA7AD]/5 to-transparent rounded-t-xl p-6 space-y-3">
              <Users className="w-5 h-5 text-[#007580]" />
              <h2 className="text-xl font-bold text-[#007580]">La force de notre communauté</h2>
              <ul className="space-y-2 text-sm text-[#526669]">
                <li>• Groupe Facebook privé et entraide bienveillante</li>
                <li>• Défi créatif mensuel avec tirages et programme de reconnaissance</li>
                <li>• Soirées créatives trimestrielles et rencontres mensuelles (Projet mystère &amp; tutoriel exclusif)</li>
                <li>• Week-ends mémorables en équipe (comme notre retraite à Montebello)</li>
              </ul>
            </div>

            <div className="border-t-[3px] border-[#E3B9B3] bg-gradient-to-b from-[#FAF1D1]/70 via-[#E5D4D3]/20 to-transparent rounded-t-xl p-6 space-y-3">
              <Sparkles className="w-5 h-5 text-[#007580]" />
              <h2 className="text-xl font-bold text-[#007580]">Même si tu débutes complètement</h2>
              <p className="text-sm text-[#526669] leading-relaxed">
                Je suis là pour te montrer les bases de l’art du papier et de l’étampage afin de t’aider à démarrer du bon pied. Tu n’es jamais seule ni laissée à toi-même, et tu accèdes aussi à mes formations vidéo.
              </p>
              <div className="pt-2 text-sm text-[#1A2B2E] space-y-1">
                <p>
                  Courriel :{' '}
                  <a href="mailto:andree.creation.su@gmail.com" className="text-[#007580] font-medium hover:underline">
                    andree.creation.su@gmail.com
                  </a>
                </p>
                <p className="tabular-nums">Téléphone : 819 930-6738</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (baseRoute === '/a-propos/') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-[#007580]">
            Démonstratrice indépendante Stampin’ Up! · Depuis 2013
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A2B2E]">
            À propos d’Andrée Catudal
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#E5D4D3] bg-[#E5D4D3]/20">
            <img
              src={SITE_IMAGES.andreeAbout}
              alt="Andrée Catudal à sa table de création avec son tablier Stampin' Up!"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top min-h-[340px]"
            />
          </div>

          <div className="lg:col-span-7 bg-gradient-to-br from-[#E5D4D3]/30 to-[#F8FAFA] border border-[#E5D4D3] rounded-2xl p-7 sm:p-9 space-y-5 text-base text-[#1A2B2E] leading-relaxed flex flex-col justify-between">
            <div className="space-y-4">
              <p>
                Bonjour ! Je suis <strong>Andrée Catudal</strong>, mère de deux grands enfants et soutenue par un conjoint merveilleux dans tous mes projets créatifs.
              </p>
              <p>
                Je suis démonstratrice indépendante Stampin’ Up! depuis <strong>octobre 2013</strong>. J’adore partager ma passion, animer des ateliers créatifs, enseigner des techniques accessibles et créer de belles amitiés précieuses au sein de ma communauté, <em>Les Scrapbookeuses passionnées</em>.
              </p>
              <p>
                Pour moi, la créativité est une façon douce de décrocher du quotidien, de réduire le stress et de profiter pleinement du moment présent.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E5D4D3] flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm font-medium text-[#007580]">— Andrée Catudal</span>
              <button
                type="button"
                onClick={() => go('/contact/')}
                className="px-4 py-2 text-sm font-medium text-white bg-[#007580] hover:bg-[#0095A9] rounded-lg transition-colors cursor-pointer"
              >
                Écrire à Andrée
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: /contact/
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.includes('@') || !contactMessage.trim()) {
      setContactError('Merci de remplir ton nom, un courriel valide et ton message.');
      return;
    }
    setContactError('');
    setContactSent(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <div className="w-56 sm:w-64 aspect-[4/5] rounded-2xl overflow-hidden border border-[#E5D4D3] bg-[#E5D4D3]/20">
            <img
              src={SITE_IMAGES.andreeContact}
              alt="Andrée Catudal souriante à sa table de bricolage"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#007580]">
            Parlons de tes projets créatifs
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1A2B2E]">
            Me contacter
          </h1>
          <p className="text-sm sm:text-base text-[#526669] leading-relaxed">
            Une question sur un produit Stampin’ Up!, le Club de cartes ou l’adhésion à mon équipe ? Il me fera grand plaisir de te répondre rapidement.
          </p>

          <div className="bg-[#E5D4D3]/25 border border-[#E5D4D3] rounded-2xl p-5 space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#007580] shrink-0" />
              <a href="mailto:andree.creation.su@gmail.com" className="text-[#007580] font-medium hover:underline">
                andree.creation.su@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#007580] shrink-0" />
              <span className="tabular-nums text-[#1A2B2E]">819 930-6738</span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#007580] shrink-0" />
              <span className="text-[#526669]">Club de cartes : avant-dernier mercredi, 19h</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#DADADA] rounded-2xl p-6 sm:p-8">
          {contactSent ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#007580]/10 text-[#007580] flex items-center justify-center mx-auto">
                <Check className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-semibold text-[#1A2B2E]">Message envoyé !</h2>
              <p className="text-sm text-[#526669] max-w-md mx-auto">
                Merci {contactName}. Ta demande concernant « {contactTopic} » a bien été enregistrée pour {contactEmail}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setContactSent(false);
                  setContactMessage('');
                }}
                className="text-sm font-medium text-[#007580] hover:underline cursor-pointer"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="c-name" className="text-xs font-medium text-[#1A2B2E]">
                    Ton prénom et nom
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Marie-Claire Tremblay"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DADADA] rounded-lg focus:outline-none focus:border-[#007580]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="c-email" className="text-xs font-medium text-[#1A2B2E]">
                    Courriel
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="ton@exemple.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DADADA] rounded-lg focus:outline-none focus:border-[#007580]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="c-topic" className="text-xs font-medium text-[#1A2B2E]">
                  Sujet de ta demande
                </label>
                <select
                  id="c-topic"
                  value={contactTopic}
                  onChange={(e) => setContactTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DADADA] rounded-lg focus:outline-none focus:border-[#007580]"
                >
                  <option>Club de cartes / Académie créative</option>
                  <option>Commander des produits Stampin’ Up!</option>
                  <option>Joindre Les Scrapbookeuses passionnées!</option>
                  <option>Recevoir un catalogue papier</option>
                  <option>Autre question créative</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="c-msg" className="text-xs font-medium text-[#1A2B2E]">
                  Ton message
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Écris-moi ta question..."
                  className="w-full px-3.5 py-2.5 text-sm border border-[#DADADA] rounded-lg focus:outline-none focus:border-[#007580]"
                />
              </div>

              {contactError && <p className="text-xs text-red-700">{contactError}</p>}

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-[#007580] hover:bg-[#0095A9] rounded-lg transition-colors cursor-pointer"
              >
                Envoyer mon message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
