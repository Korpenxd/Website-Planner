"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  carePlans,
  copy,
  designOptions,
  featureCategories,
  features,
  formatPrice,
  pageOptions,
  websiteTypes,
  type Feature,
  type Locale,
  type Price,
  type SelectOption,
} from "@/lib/planner-data";

type Theme = "dark" | "light";
type PricingMode = "standard" | "complex";
type StepId = "type" | "pages" | "design" | "features" | "care" | "summary";

type PlannerState = {
  websiteType: string;
  pages: string;
  design: string[];
  features: string[];
  care: string;
  pricingMode: PricingMode;
};

const defaultState: PlannerState = {
  websiteType: "business",
  pages: "up-to-5",
  design: [],
  features: ["contact"],
  care: "start",
  pricingMode: "standard",
};

const steps: { id: StepId; number: number; icon: string }[] = [
  { id: "type", number: 1, icon: "layout" },
  { id: "pages", number: 2, icon: "pages" },
  { id: "design", number: 3, icon: "sparkles" },
  { id: "features", number: 4, icon: "plug" },
  { id: "care", number: 5, icon: "shield" },
  { id: "summary", number: 6, icon: "list" },
];

const text = {
  sv: {
    product: "WEBBPLATSPLANERARE",
    localTest: "Publik testversion",
    navProject: "Projektöversikt",
    saveStatus: "Dina val sparas lokalt",
    themeDark: "Mörkt läge",
    themeLight: "Ljust läge",
    language: "English",
    introTitle: "Bygg din webbplats",
    introSubtitle: "Få en första uppskattning och lär dig vad olika funktioner innebär.",
    stepLabel: "Steg",
    of: "av",
    stepTitles: {
      type: "Webbplatsens typ",
      pages: "Sidor och innehåll",
      design: "Design och material",
      features: "Funktioner",
      care: "Drift och support",
      summary: "Sammanfattning",
    },
    stepDescriptions: {
      type: "Välj den typ som bäst beskriver projektet.",
      pages: "Uppskatta webbplatsens storlek.",
      design: "Välj vilken hjälp du behöver med uttryck och innehåll.",
      features: "Lägg till funktioner och se hur de fungerar.",
      care: "Välj hur webbplatsen ska tas hand om efter lansering.",
      summary: "Granska planen och skapa ett offertunderlag.",
    },
    headings: {
      type: "Vad vill du bygga?",
      pages: "Hur stor blir webbplatsen?",
      design: "Vilken hjälp behöver du med design och innehåll?",
      features: "Vilka funktioner behöver webbplatsen?",
      care: "Hur vill du hantera drift och support?",
      summary: "Din webbplatsplan",
    },
    subheadings: {
      type: "Välj det närmaste alternativet. Det går att justera senare.",
      pages: "En sida räknas som exempelvis Hem, Om, Tjänster eller Kontakt.",
      design: "Välj flera alternativ. Varje val förklaras innan det läggs till.",
      features: "Öppna ett alternativ för en förklaring och en liten funktionsdemo.",
      care: "Månadskostnaden visas separat från projektkostnaden.",
      summary: "Detta är ett första underlag, inte ett bindande prisförslag.",
    },
    estimate: "Din uppskattning",
    estimateHint: "Visa prisuppdelning",
    collapseEstimate: "Dölj prisuppdelning",
    exclVat: "exkl. moms",
    inclVat: "inkl. moms",
    basePackage: "Baspaket",
    selectedDesign: "Design och innehåll",
    selectedFeatures: "Valda funktioner",
    projectEstimate: "Uppskattad projektkostnad",
    monthlyCost: "Löpande Birdbrain-kostnad",
    thirdParty: "Möjliga externa tjänster",
    perMonth: "/ mån",
    noExtra: "Inga tillval ännu",
    disclaimer: "Uppskattningen bygger på dina val. Slutligt pris fastställs efter genomgång av innehåll, teknik och projektets omfattning.",
    next: "Fortsätt",
    back: "Tillbaka",
    viewSummary: "Se sammanfattning",
    restart: "Börja om",
    share: "Kopiera delbar länk",
    copied: "Länk kopierad",
    print: "Skriv ut / spara PDF",
    createLead: "Testa offertflödet",
    selected: "Vald",
    select: "Välj",
    add: "Lägg till",
    remove: "Ta bort",
    close: "Stäng",
    from: "från",
    range: "Prisintervall",
    pricingScope: "Projektets omfattning",
    standardScope: "Normal",
    complexScope: "Komplex",
    standardScopeHint: "Etablerade lösningar, tydligt innehåll och normal mängd anpassning.",
    complexScopeHint: "Fler specialanpassningar, integrationer eller ovanligt omfattande innehåll.",
    standardDisclaimer: "Normalintervallet går från beräknat grundpris till cirka 30 % marginal. Mer komplexa projekt kan hamna över intervallet.",
    complexDisclaimer: "Det komplexa intervallet visar ungefär 1,3–1,6 gånger grundpriset. Större specialsystem eller förändrad omfattning kan fortfarande kosta mer.",
    included: "Detta ingår",
    demo: "Exempel",
    dependenciesAdded: "Nödvändiga funktioner läggs till automatiskt.",
    needsReview: "Kräver projektgenomgång",
    recommended: "Rekommenderad",
    popular: "Populär",
    helpTitle: "Behöver du hjälp?",
    helpBody: "Du kan använda planen som diskussionsunderlag med Birdbrain IT.",
    helpLink: "Boka ett kostnadsfritt möte",
    previewTitle: "Så kan funktionen se ut",
    categories: "Filtrera funktioner",
    selections: "Dina val",
    oneTime: "Engångskostnad",
    ongoing: "Månadskostnad",
    autoAdded: "Automatiskt tillagd",
    summarySections: {
      overview: "Projektöversikt",
      design: "Design och innehåll",
      features: "Funktioner",
      care: "Drift och support",
      next: "Nästa steg",
    },
    summaryNote: "Planen och eventuella testuppgifter sparas bara i din webbläsare. Offertflödet är en förhandsvisning och skickar ingenting.",
    modalTitle: "Testa offertflödet",
    modalText: "Fyll i testuppgifter för att se hur ett framtida offertflöde kan fungera. Uppgifterna sparas endast i den här webbläsaren och skickas inte.",
    name: "Namn",
    email: "E-post",
    company: "Företag (valfritt)",
    notes: "Övrigt du vill berätta",
    submitTest: "Spara lokalt (test)",
    savedTest: "Testunderlaget har sparats lokalt.",
    required: "Fyll i namn och e-post.",
    noPlan: "Ingen löpande plan",
    externalRange: "cirka",
    recommendedForType: "Rekommenderat för vald webbplatstyp",
    testBannerTitle: "Publik testversion",
    testBannerBody: "Planeraren är under utveckling. Priser och funktioner kan ändras, och inga offert- eller kontaktuppgifter skickas.",
    giveFeedback: "Ge feedback",
    feedbackTitle: "Hjälp oss testa planeraren",
    feedbackIntro: "Berätta vad som var tydligt, oklart eller saknades. Du kan dela rapporten direkt eller kopiera den till ett meddelande till Adam.",
    feedbackClarity: "Hur tydligt var flödet?",
    feedbackPrice: "Hur kändes prisnivån?",
    feedbackPriceReasonable: "Rimlig",
    feedbackPriceLow: "För låg",
    feedbackPriceHigh: "För hög",
    feedbackPriceUnsure: "Osäker",
    feedbackWorked: "Vad fungerade bra?",
    feedbackUnclear: "Var något oklart eller svårt?",
    feedbackMissing: "Saknade du något?",
    feedbackIncludePlan: "Ta med min nuvarande webbplatsplan",
    feedbackDevice: "Webbläsare och skärmstorlek läggs till automatiskt.",
    feedbackSubmit: "Dela eller kopiera feedback",
    feedbackCopied: "Feedbacken har kopierats. Klistra in den i ett meddelande till Adam.",
    feedbackShared: "Feedbacken har delats.",
    feedbackRequired: "Skriv åtminstone en kort kommentar innan du fortsätter.",
    footerItems: ["Tydlig prissättning", "Svenska & engelska", "Responsiv design", "Ingen data skickas"],
  },
  en: {
    product: "WEBSITE PLANNER",
    localTest: "Public test version",
    navProject: "Project overview",
    saveStatus: "Your choices are saved locally",
    themeDark: "Dark mode",
    themeLight: "Light mode",
    language: "Svenska",
    introTitle: "Build your website",
    introSubtitle: "Get an initial estimate and learn what different features actually do.",
    stepLabel: "Step",
    of: "of",
    stepTitles: {
      type: "Website type",
      pages: "Pages and content",
      design: "Design and material",
      features: "Features",
      care: "Hosting and support",
      summary: "Summary",
    },
    stepDescriptions: {
      type: "Choose the type that best describes the project.",
      pages: "Estimate the size of the website.",
      design: "Choose the help you need with visuals and content.",
      features: "Add features and see how they work.",
      care: "Choose how the website should be maintained after launch.",
      summary: "Review the plan and create a quote brief.",
    },
    headings: {
      type: "What do you want to build?",
      pages: "How large will the website be?",
      design: "What help do you need with design and content?",
      features: "Which features does the website need?",
      care: "How should hosting and support be handled?",
      summary: "Your website plan",
    },
    subheadings: {
      type: "Choose the closest option. It can be adjusted later.",
      pages: "A page could be Home, About, Services or Contact.",
      design: "Choose several options. Each one is explained before it is added.",
      features: "Open an option for an explanation and a small functional demo.",
      care: "The monthly cost is kept separate from the project cost.",
      summary: "This is an initial brief, not a binding quotation.",
    },
    estimate: "Your estimate",
    estimateHint: "View price breakdown",
    collapseEstimate: "Hide price breakdown",
    exclVat: "excl. VAT",
    inclVat: "incl. VAT",
    basePackage: "Base package",
    selectedDesign: "Design and content",
    selectedFeatures: "Selected features",
    projectEstimate: "Estimated project cost",
    monthlyCost: "Ongoing Birdbrain cost",
    thirdParty: "Possible third-party services",
    perMonth: "/ month",
    noExtra: "No extras selected yet",
    disclaimer: "The estimate is based on your choices. The final price is confirmed after reviewing the content, technical requirements and project scope.",
    next: "Continue",
    back: "Back",
    viewSummary: "View summary",
    restart: "Start over",
    share: "Copy shareable link",
    copied: "Link copied",
    print: "Print / save PDF",
    createLead: "Preview quote flow",
    selected: "Selected",
    select: "Select",
    add: "Add",
    remove: "Remove",
    close: "Close",
    from: "from",
    range: "Price range",
    pricingScope: "Project scope",
    standardScope: "Standard",
    complexScope: "Complex",
    standardScopeHint: "Established solutions, clear content and a normal amount of customisation.",
    complexScopeHint: "More bespoke work, integrations or unusually extensive content.",
    standardDisclaimer: "The standard range runs from the calculated base price to an allowance of about 30%. More complex projects can exceed it.",
    complexDisclaimer: "The complex range shows roughly 1.3–1.6 times the base price. Larger bespoke systems or scope changes can still cost more.",
    included: "What is included",
    demo: "Example",
    dependenciesAdded: "Required features are added automatically.",
    needsReview: "Requires project review",
    recommended: "Recommended",
    popular: "Popular",
    helpTitle: "Need help?",
    helpBody: "Use the plan as a discussion brief with Birdbrain IT.",
    helpLink: "Book a free meeting",
    previewTitle: "How the feature could look",
    categories: "Filter features",
    selections: "Your choices",
    oneTime: "One-time cost",
    ongoing: "Monthly cost",
    autoAdded: "Added automatically",
    summarySections: {
      overview: "Project overview",
      design: "Design and content",
      features: "Features",
      care: "Hosting and support",
      next: "Next step",
    },
    summaryNote: "The plan and any test details are only saved in your browser. The quote flow is a preview and sends nothing.",
    modalTitle: "Preview quote flow",
    modalText: "Add test details to preview how a future quote flow could work. The details are stored only in this browser and are not submitted.",
    name: "Name",
    email: "Email",
    company: "Company (optional)",
    notes: "Anything else you want to add",
    submitTest: "Save locally (test)",
    savedTest: "The test brief has been saved locally.",
    required: "Enter a name and email.",
    noPlan: "No ongoing plan",
    externalRange: "about",
    recommendedForType: "Recommended for the selected website type",
    testBannerTitle: "Public test version",
    testBannerBody: "The planner is still being developed. Prices and features may change, and no quote or contact details are submitted.",
    giveFeedback: "Give feedback",
    feedbackTitle: "Help us test the planner",
    feedbackIntro: "Tell us what was clear, confusing or missing. You can share the report directly or copy it into a message to Adam.",
    feedbackClarity: "How clear was the flow?",
    feedbackPrice: "How did the pricing feel?",
    feedbackPriceReasonable: "Reasonable",
    feedbackPriceLow: "Too low",
    feedbackPriceHigh: "Too high",
    feedbackPriceUnsure: "Unsure",
    feedbackWorked: "What worked well?",
    feedbackUnclear: "Was anything confusing or difficult?",
    feedbackMissing: "Was anything missing?",
    feedbackIncludePlan: "Include my current website plan",
    feedbackDevice: "Browser and viewport information are added automatically.",
    feedbackSubmit: "Share or copy feedback",
    feedbackCopied: "The feedback was copied. Paste it into a message to Adam.",
    feedbackShared: "The feedback was shared.",
    feedbackRequired: "Add at least one short comment before continuing.",
    footerItems: ["Clear pricing", "Swedish & English", "Responsive design", "No data is submitted"],
  },
} as const;

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    layout: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M9 10h12"/></>,
    pages: <><rect x="6" y="4" width="13" height="16" rx="2"/><path d="M3 8V6a2 2 0 0 1 2-2h9M10 9h5M10 13h5"/></>,
    page: <><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5M9 13h6"/></>,
    stack: <><rect x="5" y="4" width="14" height="14" rx="2"/><path d="M3 8v11a2 2 0 0 0 2 2h11"/></>,
    sparkles: <><path d="m12 3 1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4z"/><path d="m18 14 .8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8zM5 13l.7 1.8L7.5 15l-1.8.7L5 17.5l-.7-1.8L2.5 15l1.8-.2z"/></>,
    plug: <><path d="M8 12h8M9 4v4M15 4v4M6 8h12v3a6 6 0 0 1-6 6v4"/></>,
    shield: <><path d="M12 3 4.5 6v5c0 5 3.2 8.2 7.5 10 4.3-1.8 7.5-5 7.5-10V6z"/></>,
    "shield-check": <><path d="M12 3 4.5 6v5c0 5 3.2 8.2 7.5 10 4.3-1.8 7.5-5 7.5-10V6z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></>,
    list: <><path d="M9 6h11M9 12h11M9 18h11"/><path d="m4 6 .7.7L6.2 5M4 12l.7.7 1.5-1.7M4 18l.7.7L6.2 17"/></>,
    building: <><path d="M4 21V5l8-3v19M12 8h8v13M8 7h.01M8 11h.01M8 15h.01M16 12h.01M16 16h.01"/></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m3 16 5-5 4 4 2-2 7 7"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01"/></>,
    utensils: <><path d="M6 3v8M3 3v5a3 3 0 0 0 6 0V3M6 11v10M15 3v18M15 3c4 1 5 6 0 9"/></>,
    cart: <><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M3 4h2l2.5 11h10l2-7H7"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    pen: <><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10z"/><path d="m13.5 7.5 3 3"/></>,
    text: <><path d="M4 6h16M12 6v14M8 20h8"/></>,
    camera: <><path d="M14.5 5 13 3h-2L9.5 5H5a2 2 0 0 0-2 2v11h18V7a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="4"/></>,
    move: <><path d="M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4"/></>,
    motion: <><path d="M4 12h4l2-5 4 10 2-5h4"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    message: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/><path d="M8 9h8M8 13h5"/></>,
    edit: <><path d="M4 20h4l11-11a2.1 2.1 0 0 0-3-3L5 17zM13.5 7.5l3 3"/></>,
    article: <><path d="M5 3h11l3 3v15H5z"/><path d="M16 3v4h4M8 11h8M8 15h8M8 7h4"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    card: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/></>,
    megaphone: <><path d="m3 11 12-5v12L3 13zM15 9l4-2v10l-4-2M6 14l2 6h3l-2-7"/></>,
    star: <><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    filter: <><path d="M3 5h18l-7 8v6l-4 2v-8z"/></>,
    upload: <><path d="M12 16V4M8 8l4-4 4 4M4 15v5h16v-5"/></>,
    chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/><path d="M8 9h8M8 13h5"/></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
    box: <><path d="m4 7 8-4 8 4v10l-8 4-8-4z"/><path d="m4 7 8 4 8-4M12 11v10"/></>,
    rocket: <><path d="M14 4c4-2 6-1 6-1s1 2-1 6l-5 5-4-4z"/><path d="m10 10-5 1-2 2 6 2 2 6 2-2 1-5M7 17l-3 3"/><circle cx="16" cy="7" r="1"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    chevron: <path d="m9 6 6 6-6 6"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    moon: <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5z"/>,
    copy: <><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></>,
    print: <><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></>,
    reset: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></>,
    x: <path d="m6 6 12 12M18 6 6 18"/>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] ?? paths.sparkles}
    </svg>
  );
}

function BirdbrainMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 56 56" role="img">
        <defs>
          <linearGradient id="birdGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2c8cff" />
            <stop offset="1" stopColor="#d647ea" />
          </linearGradient>
        </defs>
        <path d="M12 42c9-3 14-9 16-18 2-8 8-13 16-14-3 4-4 8-3 12 4 0 7 2 9 5-7 1-12 4-15 9-4 7-12 10-23 6Z" fill="none" stroke="url(#birdGradient)" strokeWidth="2.6" />
        <path d="M27 25c-4 0-8 2-12 6 5-1 9 0 12 2M31 20c-2-5-1-9 3-13" fill="none" stroke="url(#birdGradient)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="36.5" cy="17.5" r="1.4" fill="#7ed8ff" />
      </svg>
    </div>
  );
}

function sumPrices(items: { price: Price }[]) {
  return items.reduce(
    (total, item) => ({ min: total.min + item.price.min, max: total.max + item.price.max }),
    { min: 0, max: 0 },
  );
}

function roundEstimate(value: number) {
  return Math.round(value / 100) * 100;
}

function estimateRange(price: Price, mode: PricingMode): Price {
  if (price.min === 0) return { min: 0, max: 0 };

  // Negative values are page-count discounts, so retain their explicit range.
  if (price.min < 0) return price;

  const minFactor = mode === "complex" ? 1.3 : 1;
  const maxFactor = mode === "complex" ? 1.6 : 1.3;
  return {
    min: roundEstimate(price.min * minFactor),
    max: roundEstimate(price.min * maxFactor),
  };
}

function PriceLabel({ price, locale, pricingMode, consultation }: { price: Price; locale: Locale; pricingMode: PricingMode; consultation?: boolean }) {
  if (consultation) {
    return <span className="consultation-label">{text[locale].needsReview}</span>;
  }
  const range = estimateRange(price, pricingMode);
  if (range.min === 0 && range.max === 0) return <span>{locale === "sv" ? "Ingår" : "Included"}</span>;
  if (range.min === range.max) return <span>+ {formatPrice(range.min, locale)}</span>;
  return <span>+ {formatPrice(range.min, locale)} – {formatPrice(range.max, locale)}</span>;
}

function MiniPreview({ type, locale }: { type: Feature["preview"]; locale: Locale }) {
  const sv = locale === "sv";
  if (type === "booking") {
    return (
      <div className="mini-ui booking-preview">
        <div className="mini-label">{sv ? "Välj tjänst" : "Choose service"}</div>
        <div className="mini-select">{sv ? "Konsultation – 30 min" : "Consultation – 30 min"}<span>⌄</span></div>
        <div className="mini-label row-label"><span>{sv ? "Välj tid" : "Choose time"}</span><strong>23 {sv ? "maj" : "May"}</strong></div>
        <div className="time-row"><button>09:00</button><button className="active">10:30</button><button>13:00</button><button>14:30</button></div>
      </div>
    );
  }
  if (type === "form") {
    return (
      <div className="mini-ui form-preview">
        <div className="field"><span>{sv ? "Namn" : "Name"}</span><b>Anna Andersson</b></div>
        <div className="field"><span>{sv ? "Vad behöver du hjälp med?" : "What can we help with?"}</span><b>{sv ? "Ny företagswebbplats" : "New business website"}</b></div>
        <button>{sv ? "Skicka förfrågan" : "Send enquiry"}</button>
      </div>
    );
  }
  if (type === "shop") {
    return (
      <div className="mini-ui shop-preview">
        <div className="product-card"><span className="product-image" /><div><strong>Studio Lamp</strong><small>899 kr</small></div><button>+</button></div>
        <div className="cart-line"><span>{sv ? "Varukorg" : "Cart"}</span><strong>1 798 kr</strong></div>
        <button className="wide">{sv ? "Till kassan" : "Checkout"}</button>
      </div>
    );
  }
  if (type === "login") {
    return (
      <div className="mini-ui login-preview">
        <div className="avatar-dot">AS</div><strong>{sv ? "Välkommen tillbaka" : "Welcome back"}</strong>
        <div className="field"><span>{sv ? "E-post" : "Email"}</span><b>anna@exempel.se</b></div>
        <button>{sv ? "Logga in" : "Sign in"}</button>
      </div>
    );
  }
  if (type === "blog") {
    return (
      <div className="mini-ui article-preview">
        <div className="article-image" /><div><small>INSIKTER</small><strong>{sv ? "Så planerar du en bättre webbplats" : "How to plan a better website"}</strong><span>{sv ? "5 min läsning" : "5 min read"}</span></div>
      </div>
    );
  }
  if (type === "newsletter") {
    return (
      <div className="mini-ui newsletter-preview"><strong>{sv ? "Få våra bästa webbtips" : "Get our best website tips"}</strong><p>{sv ? "Ett kort mejl när vi har något användbart att dela." : "A short email when we have something useful to share."}</p><div><span>namn@exempel.se</span><button>→</button></div></div>
    );
  }
  if (type === "reviews") {
    return (
      <div className="mini-ui reviews-preview"><div className="stars">★★★★★</div><strong>5,0</strong><p>“{sv ? "Tydlig process och riktigt bra resultat." : "Clear process and a genuinely great result."}”</p></div>
    );
  }
  if (type === "map") {
    return <div className="mini-ui map-preview"><span className="road one"/><span className="road two"/><span className="map-pin">●</span><strong>Alingsås</strong></div>;
  }
  if (type === "search") {
    return <div className="mini-ui search-preview"><div><Icon name="search" size={16}/><span>{sv ? "Sök efter tjänst..." : "Search services..."}</span></div><p><strong>3</strong> {sv ? "resultat hittades" : "results found"}</p></div>;
  }
  if (type === "filters") {
    return <div className="mini-ui filters-preview"><button>{sv ? "Kategori" : "Category"}⌄</button><button>{sv ? "Pris" : "Price"}⌄</button><button>{sv ? "Nyast" : "Newest"}⌄</button><div className="result-bars"><span/><span/><span/></div></div>;
  }
  if (type === "upload") {
    return <div className="mini-ui upload-preview"><Icon name="upload" size={28}/><strong>{sv ? "Dra filer hit" : "Drop files here"}</strong><span>PDF, JPG, PNG · max 10 MB</span></div>;
  }
  if (type === "chat") {
    return <div className="mini-ui chat-preview"><div className="bubble left">{sv ? "Hej! Hur kan vi hjälpa?" : "Hi! How can we help?"}</div><div className="bubble right">{sv ? "Jag vill bygga om min sida." : "I want to rebuild my site."}</div><div className="chat-input">{sv ? "Skriv ett meddelande..." : "Write a message..."}<button>→</button></div></div>;
  }
  if (type === "analytics") {
    return <div className="mini-ui analytics-preview"><div className="metric"><span>{sv ? "Besök" : "Visits"}</span><strong>2 481</strong><small>+18%</small></div><div className="bars"><i/><i/><i/><i/><i/><i/></div></div>;
  }
  if (type === "seo") {
    return <div className="mini-ui seo-preview"><small>BIRDBRAIN IT</small><strong>{sv ? "Webbdesign i Alingsås | Birdbrain IT" : "Web design in Alingsås | Birdbrain IT"}</strong><span>birdbrain.it/webbplatser</span><p>{sv ? "Skräddarsydda webbplatser för småföretag..." : "Custom websites for small businesses..."}</p></div>;
  }
  if (type === "cms") {
    return <div className="mini-ui cms-preview"><div className="cms-nav"><span className="active"/><span/><span/></div><div className="cms-content"><div className="field"><span>{sv ? "Sidrubrik" : "Page heading"}</span><b>{sv ? "Våra tjänster" : "Our services"}</b></div><button>{sv ? "Publicera ändring" : "Publish change"}</button></div></div>;
  }
  return <div className="mini-ui"><strong>{sv ? "Interaktiv förhandsvisning" : "Interactive preview"}</strong></div>;
}

export function WebsitePlanner() {
  const [locale, setLocale] = useState<Locale>("sv");
  const [theme, setTheme] = useState<Theme>("dark");
  const [currentStep, setCurrentStep] = useState<StepId>("type");
  const [state, setState] = useState<PlannerState>(defaultState);
  const [expandedFeature, setExpandedFeature] = useState<string>("booking-system");
  const [featureCategory, setFeatureCategory] = useState<string>("all");
  const [includeVat, setIncludeVat] = useState(true);
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [estimateHovered, setEstimateHovered] = useState(false);
  const [estimatePinned, setEstimatePinned] = useState(false);
  const [mounted, setMounted] = useState(false);
  const stepScrollerRef = useRef<HTMLDivElement>(null);
  const stepButtonRefs = useRef<Record<StepId, HTMLButtonElement | null>>({
    type: null,
    pages: null,
    design: null,
    features: null,
    care: null,
    summary: null,
  });
  const recenterTimerRef = useRef<number | null>(null);
  const estimateHoverCloseTimerRef = useRef<number | null>(null);

  const t = text[locale];
  const stepIndex = steps.findIndex((step) => step.id === currentStep);
  const estimateExpanded = currentStep !== "summary" && (estimateHovered || estimatePinned);

  const clearEstimateHoverClose = useCallback(() => {
    if (estimateHoverCloseTimerRef.current !== null) {
      window.clearTimeout(estimateHoverCloseTimerRef.current);
      estimateHoverCloseTimerRef.current = null;
    }
  }, []);

  const closeEstimate = useCallback(() => {
    clearEstimateHoverClose();
    setEstimateHovered(false);
    setEstimatePinned(false);
  }, [clearEstimateHoverClose]);

  const openEstimateFromHover = useCallback(() => {
    clearEstimateHoverClose();
    setEstimateHovered(true);
  }, [clearEstimateHoverClose]);

  const scheduleEstimateHoverClose = useCallback(() => {
    clearEstimateHoverClose();
    estimateHoverCloseTimerRef.current = window.setTimeout(() => {
      setEstimateHovered(false);
      estimateHoverCloseTimerRef.current = null;
    }, 360);
  }, [clearEstimateHoverClose]);

  const toggleEstimate = useCallback(() => {
    if (estimateHovered || estimatePinned) {
      closeEstimate();
      return;
    }
    setEstimatePinned(true);
  }, [closeEstimate, estimateHovered, estimatePinned]);

  useEffect(() => () => clearEstimateHoverClose(), [clearEstimateHoverClose]);

  const centerCurrentStep = useCallback((behavior: ScrollBehavior = "smooth") => {
    const scroller = stepScrollerRef.current;
    const button = stepButtonRefs.current[currentStep];
    if (!scroller || !button) return;

    const scrollerRect = scroller.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const targetLeft = scroller.scrollLeft
      + (buttonRect.left - scrollerRect.left)
      - (scroller.clientWidth - buttonRect.width) / 2;
    const maxLeft = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    scroller.scrollTo({
      left: Math.min(Math.max(0, targetLeft), maxLeft),
      behavior,
    });
  }, [currentStep]);

  const scheduleStepRecentering = () => {
    if (recenterTimerRef.current) window.clearTimeout(recenterTimerRef.current);
    recenterTimerRef.current = window.setTimeout(() => centerCurrentStep("smooth"), 1800);
  };

  /* Local storage and URL-hash hydration intentionally runs once after mount. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("birdbrain-planner-theme") as Theme | null;
    const savedLocale = window.localStorage.getItem("birdbrain-planner-locale") as Locale | null;
    const savedVat = window.localStorage.getItem("birdbrain-planner-include-vat");
    const savedState = window.localStorage.getItem("birdbrain-planner-state");
    const hash = window.location.hash.startsWith("#plan=") ? window.location.hash.slice(6) : "";

    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
    if (savedLocale === "sv" || savedLocale === "en") setLocale(savedLocale);
    if (savedVat === "true" || savedVat === "false") setIncludeVat(savedVat === "true");

    try {
      if (hash) {
        const decoded = JSON.parse(window.atob(hash)) as PlannerState;
        setState({ ...defaultState, ...decoded });
      } else if (savedState) {
        setState({ ...defaultState, ...(JSON.parse(savedState) as PlannerState) });
      }
    } catch {
      setState(defaultState);
    }
    setMounted(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = locale;
    window.localStorage.setItem("birdbrain-planner-theme", theme);
    window.localStorage.setItem("birdbrain-planner-locale", locale);
    window.localStorage.setItem("birdbrain-planner-include-vat", String(includeVat));
    window.localStorage.setItem("birdbrain-planner-state", JSON.stringify(state));
  }, [theme, locale, includeVat, state, mounted]);

  useEffect(() => {
    if (!mounted) return;
    if (recenterTimerRef.current) {
      window.clearTimeout(recenterTimerRef.current);
      recenterTimerRef.current = null;
    }
    const frame = window.requestAnimationFrame(() => centerCurrentStep("smooth"));
    return () => window.cancelAnimationFrame(frame);
  }, [centerCurrentStep, mounted]);

  useEffect(() => {
    const handleResize = () => centerCurrentStep("auto");
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [centerCurrentStep]);

  useEffect(() => () => {
    if (recenterTimerRef.current) window.clearTimeout(recenterTimerRef.current);
  }, []);

  const selectedType = websiteTypes.find((item) => item.id === state.websiteType) ?? websiteTypes[0];
  const selectedPages = pageOptions.find((item) => item.id === state.pages) ?? pageOptions[1];
  const selectedDesign = designOptions.filter((item) => state.design.includes(item.id));
  const selectedFeatures = features.filter((item) => state.features.includes(item.id));
  const selectedCare = carePlans.find((item) => item.id === state.care) ?? carePlans[2];

  const projectBasePrice = useMemo(() => {
    const designTotal = sumPrices(selectedDesign);
    const featureTotal = sumPrices(selectedFeatures);
    return Math.max(0, selectedType.price.min + selectedPages.price.min + designTotal.min + featureTotal.min);
  }, [selectedDesign, selectedFeatures, selectedPages, selectedType]);

  const projectPrice = useMemo(
    () => estimateRange({ min: projectBasePrice, max: projectBasePrice }, state.pricingMode),
    [projectBasePrice, state.pricingMode],
  );

  const externalMonthly = useMemo(
    () => selectedFeatures.reduce(
      (total, item) => ({
        min: total.min + (item.monthlyThirdParty?.min ?? 0),
        max: total.max + (item.monthlyThirdParty?.max ?? 0),
      }),
      { min: 0, max: 0 },
    ),
    [selectedFeatures],
  );

  const displayPrice = (price: Price) => {
    const multiplier = includeVat ? 1.25 : 1;
    return {
      min: Math.round(price.min * multiplier),
      max: Math.round(price.max * multiplier),
    };
  };

  const itemPrice = (price: Price) => displayPrice(estimateRange(price, state.pricingMode));
  const pricingDisclaimer = state.pricingMode === "complex" ? t.complexDisclaimer : t.standardDisclaimer;

  const toggleArrayOption = (key: "design" | "features", id: string) => {
    setState((previous) => {
      const exists = previous[key].includes(id);
      let nextValues = exists ? previous[key].filter((value) => value !== id) : [...previous[key], id];

      if (key === "features" && !exists) {
        const item = features.find((feature) => feature.id === id);
        for (const dependency of item?.dependencies ?? []) {
          if (!nextValues.includes(dependency)) nextValues.push(dependency);
        }
      }

      if (key === "features" && exists) {
        const stillRequired = features.some(
          (feature) => nextValues.includes(feature.id) && feature.dependencies?.includes(id),
        );
        if (stillRequired && !nextValues.includes(id)) nextValues = [...nextValues, id];
      }

      return { ...previous, [key]: nextValues };
    });
  };

  const goNext = () => {
    if (stepIndex < steps.length - 1) {
      setEstimatePinned(false);
      setCurrentStep(steps[stepIndex + 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goBack = () => {
    if (stepIndex > 0) {
      setEstimatePinned(false);
      setCurrentStep(steps[stepIndex - 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const reset = () => {
    setState(defaultState);
    setCurrentStep("type");
    setExpandedFeature("booking-system");
    setFeatureCategory("all");
    setFormMessage("");
    setIncludeVat(true);
    setEstimatePinned(false);
    window.history.replaceState(null, "", window.location.pathname);
  };

  const share = async () => {
    const encoded = window.btoa(JSON.stringify(state));
    const url = `${window.location.origin}${window.location.pathname}#plan=${encoded}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt(locale === "sv" ? "Kopiera länken:" : "Copy the link:", url);
    }
  };

  const saveTestLead = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!String(data.get("name") ?? "").trim() || !String(data.get("email") ?? "").trim()) {
      setFormMessage(t.required);
      return;
    }
    window.localStorage.setItem("birdbrain-planner-test-lead", JSON.stringify({
      name: data.get("name"),
      email: data.get("email"),
      company: data.get("company"),
      notes: data.get("notes"),
      plan: state,
      savedAt: new Date().toISOString(),
    }));
    setFormMessage(t.savedTest);
  };

  const submitFeedback = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const worked = String(data.get("worked") ?? "").trim();
    const unclear = String(data.get("unclear") ?? "").trim();
    const missing = String(data.get("missing") ?? "").trim();

    if (!worked && !unclear && !missing) {
      setFeedbackMessage(t.feedbackRequired);
      return;
    }

    const clarity = String(data.get("clarity") ?? "3");
    const priceFeel = String(data.get("priceFeel") ?? "reasonable");
    const priceLabels: Record<string, string> = {
      reasonable: t.feedbackPriceReasonable,
      low: t.feedbackPriceLow,
      high: t.feedbackPriceHigh,
      unsure: t.feedbackPriceUnsure,
    };
    const includePlanInFeedback = data.get("includePlan") === "on";
    const reportLines = [
      "Birdbrain Website Planner – Public Test Feedback",
      `Date: ${new Date().toLocaleString(locale === "sv" ? "sv-SE" : "en-GB")}`,
      `Language: ${locale.toUpperCase()}`,
      `Clarity: ${clarity}/5`,
      `Pricing: ${priceLabels[priceFeel] ?? priceFeel}`,
      "",
      `What worked well: ${worked || "—"}`,
      `What was unclear: ${unclear || "—"}`,
      `What was missing: ${missing || "—"}`,
      "",
      `Viewport: ${window.innerWidth} × ${window.innerHeight}`,
      `Browser: ${navigator.userAgent}`,
      `Page: ${window.location.origin}${window.location.pathname}`,
    ];

    if (includePlanInFeedback) {
      reportLines.push(
        "",
        "Current plan:",
        `Website type: ${copy(selectedType.title, locale)}`,
        `Pages: ${copy(selectedPages.title, locale)}`,
        `Design: ${selectedDesign.map((item) => copy(item.title, locale)).join(", ") || "—"}`,
        `Features: ${selectedFeatures.map((item) => copy(item.title, locale)).join(", ") || "—"}`,
        `Care: ${copy(selectedCare.title, locale)}`,
        `Estimate: ${formatPrice(displayPrice(projectPrice).min, locale)} – ${formatPrice(displayPrice(projectPrice).max, locale)} (${includeVat ? t.inclVat : t.exclVat})`,
      );
    }

    const report = reportLines.join("\n");

    try {
      if (navigator.share) {
        await navigator.share({ title: t.feedbackTitle, text: report });
        setFeedbackMessage(t.feedbackShared);
      } else {
        await navigator.clipboard.writeText(report);
        setFeedbackMessage(t.feedbackCopied);
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(report);
        setFeedbackMessage(t.feedbackCopied);
      } catch {
        const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = "birdbrain-planner-feedback.txt";
        link.click();
        URL.revokeObjectURL(downloadUrl);
        setFeedbackMessage(t.feedbackCopied);
      }
    }
  };

  const renderedFeatures = featureCategory === "all"
    ? features
    : features.filter((feature) => feature.category === featureCategory);

  const isDependency = (id: string) => features.some(
    (feature) => state.features.includes(feature.id) && feature.dependencies?.includes(id),
  );

  return (
    <main className={`app-shell ${currentStep === "summary" ? "summary-active" : ""}`}>
      <header className="topbar">
        <div className="brand-group">
          <BirdbrainMark />
          <div>
            <div className="brand-name">BIRDBRAIN <span>IT</span></div>
            <div className="product-name">{t.product} <span>· {t.localTest}</span></div>
          </div>
        </div>
        <div className="topbar-actions">
          <span className="save-indicator"><span className="save-dot" />{t.saveStatus}</span>
          <button className="utility-button language-toggle" onClick={() => setLocale(locale === "sv" ? "en" : "sv")} aria-label="Switch language">
            <Icon name="globe" size={17} /><span className="utility-label language-label">{t.language}</span>
          </button>
          <button className="utility-button icon-only-mobile" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? t.themeLight : t.themeDark}>
            <Icon name={theme === "dark" ? "sun" : "moon"} size={17} />
            <span>{theme === "dark" ? t.themeLight : t.themeDark}</span>
          </button>
        </div>
      </header>

      <section className="testing-banner" aria-label={t.testBannerTitle}>
        <div className="testing-banner-copy">
          <span className="testing-banner-icon"><Icon name="info" size={17}/></span>
          <div><strong>{t.testBannerTitle}</strong><p>{t.testBannerBody}</p></div>
        </div>
        <button type="button" className="testing-feedback-button" onClick={() => { setFeedbackMessage(""); setFeedbackOpen(true); }}>
          <Icon name="message" size={16}/>{t.giveFeedback}
        </button>
      </section>

      <div className={`planner-layout ${currentStep === "summary" ? "summary-mode" : ""}`}>
        <section className="content-panel">
          <div key={currentStep} className="step-stage">
          <div className="content-heading">
            <div><span className="eyebrow">{t.stepLabel} {stepIndex + 1} / 6</span><h2>{t.headings[currentStep]}</h2><p>{t.subheadings[currentStep]}</p></div>
          </div>

          {currentStep === "type" && (
            <div className="option-grid type-grid">
              {websiteTypes.map((item) => {
                const active = state.websiteType === item.id;
                return (
                  <button key={item.id} className={`choice-card ${active ? "selected" : ""}`} onClick={() => setState((previous) => ({ ...previous, websiteType: item.id }))}>
                    <span className="choice-icon"><Icon name={item.icon} size={23} /></span>
                    <span className="choice-content"><strong>{copy(item.title, locale)}</strong><small>{copy(item.description, locale)}</small></span>
                    <span className="choice-bottom"><span>{formatPrice(itemPrice(item.price).min, locale)} – {formatPrice(itemPrice(item.price).max, locale)}</span><span className="radio-dot">{active && <Icon name="check" size={14}/>}</span></span>
                  </button>
                );
              })}
            </div>
          )}

          {currentStep === "pages" && (
            <div className="option-list">
              {pageOptions.map((item) => <SingleChoiceRow key={item.id} item={item} locale={locale} pricingMode={state.pricingMode} includeVat={includeVat} selected={state.pages === item.id} onClick={() => setState((previous) => ({ ...previous, pages: item.id }))} />)}
              <div className="info-card"><Icon name="info" size={19}/><div><strong>{locale === "sv" ? "Vad räknas som en sida?" : "What counts as a page?"}</strong><p>{locale === "sv" ? "Hem, Om oss, Tjänster, Priser och Kontakt är normalt fem sidor. En bloggpost räknas däremot inte som en separat designsida när bloggsystemet redan finns." : "Home, About, Services, Pricing and Contact are normally five pages. A blog post is not a separate design page once the blog system exists."}</p></div></div>
            </div>
          )}

          {currentStep === "design" && (
            <div className="option-grid design-grid">
              {designOptions.map((item) => <MultiChoiceCard key={item.id} item={item} locale={locale} pricingMode={state.pricingMode} includeVat={includeVat} selected={state.design.includes(item.id)} onClick={() => toggleArrayOption("design", item.id)} />)}
            </div>
          )}

          {currentStep === "features" && (
            <div className="features-section">
              <div className="category-strip" aria-label={t.categories}>
                {featureCategories.map((category) => <button key={category.id} className={featureCategory === category.id ? "active" : ""} onClick={() => setFeatureCategory(category.id)}>{copy(category.label, locale)}</button>)}
              </div>
              <div className="feature-list">
                {renderedFeatures.map((feature) => {
                  const selected = state.features.includes(feature.id);
                  const expanded = expandedFeature === feature.id;
                  const recommended = selectedType.recommendedFeatures?.includes(feature.id);
                  const dependency = isDependency(feature.id);
                  return (
                    <article key={feature.id} className={`feature-card ${selected ? "selected" : ""} ${expanded ? "expanded" : ""}`}>
                      <button className="feature-summary" onClick={() => setExpandedFeature(expanded ? "" : feature.id)} aria-expanded={expanded}>
                        <span className={`feature-check ${selected ? "checked" : ""}`} onClick={(event) => { event.stopPropagation(); toggleArrayOption("features", feature.id); }} role="checkbox" aria-checked={selected} tabIndex={0}>{selected && <Icon name="check" size={15}/>}</span>
                        <span className="feature-icon"><Icon name={feature.icon} size={22}/></span>
                        <span className="feature-copy"><span className="feature-title-line"><strong>{copy(feature.title, locale)}</strong>{recommended && <em>{t.recommendedForType}</em>}{dependency && <em className="auto-tag">{t.autoAdded}</em>}</span><small>{copy(feature.description, locale)}</small></span>
                        <span className="feature-price"><PriceLabel price={displayPrice(feature.price)} locale={locale} pricingMode={state.pricingMode} consultation={feature.consultation}/></span>
                        <span className={`expand-icon ${expanded ? "open" : ""}`}><Icon name="chevron" size={18}/></span>
                      </button>
                      {expanded && (
                        <div className="feature-details">
                          <div className="preview-column"><span className="detail-label">{t.previewTitle}</span><MiniPreview type={feature.preview} locale={locale}/></div>
                          <div className="includes-column"><span className="detail-label">{t.included}</span><ul>{feature.includes.map((line) => <li key={copy(line, locale)}><Icon name="check" size={15}/>{copy(line, locale)}</li>)}</ul>{feature.dependencies?.length ? <p className="dependency-note"><Icon name="info" size={15}/>{t.dependenciesAdded}</p> : null}<button className={`selection-button ${selected ? "remove" : ""}`} onClick={() => toggleArrayOption("features", feature.id)}>{selected ? t.remove : t.add} <Icon name={selected ? "x" : "arrow"} size={16}/></button></div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {currentStep === "care" && (
            <div className="option-grid care-grid">
              {carePlans.map((plan) => {
                const active = state.care === plan.id;
                return (
                  <button key={plan.id} className={`care-card ${active ? "selected" : ""}`} onClick={() => setState((previous) => ({ ...previous, care: plan.id }))}>
                    {plan.recommended && <span className="card-badge">{t.recommended}</span>}
                    <span className="choice-icon"><Icon name={plan.icon} size={24}/></span>
                    <strong>{copy(plan.title, locale)}</strong>
                    <p>{copy(plan.description, locale)}</p>
                    <div className="care-price"><strong>{formatPrice(plan.monthly, locale)}</strong><span>{plan.monthly ? t.perMonth : ""}</span></div>
                    <ul>{plan.included.map((line) => <li key={copy(line, locale)}><Icon name="check" size={14}/>{copy(line, locale)}</li>)}</ul>
                    <span className="radio-label"><span className="radio-dot">{active && <Icon name="check" size={14}/>}</span>{active ? t.selected : t.select}</span>
                  </button>
                );
              })}
            </div>
          )}

          {currentStep === "summary" && (
            <div className="summary-page">
              <div className="summary-hero">
                <div><span className="eyebrow">{t.projectEstimate}</span><strong>{formatPrice(displayPrice(projectPrice).min, locale)} – {formatPrice(displayPrice(projectPrice).max, locale)}</strong><small>{includeVat ? t.inclVat : t.exclVat}</small></div>
                <div className="summary-monthly"><span>{t.ongoing}</span><strong>{formatPrice(selectedCare.monthly * (includeVat ? 1.25 : 1), locale)} {selectedCare.monthly ? t.perMonth : ""}</strong><small>{copy(selectedCare.title, locale)}</small></div>
                <PricingModeControl mode={state.pricingMode} onChange={(pricingMode) => setState((previous) => ({ ...previous, pricingMode }))} locale={locale} variant="summary" />
              </div>
              <div className="summary-sections">
                <SummarySection title={t.summarySections.overview} icon="layout"><SummaryRow label={copy(selectedType.title, locale)} value={`${formatPrice(itemPrice(selectedType.price).min, locale)} – ${formatPrice(itemPrice(selectedType.price).max, locale)}`}/><SummaryRow label={copy(selectedPages.title, locale)} value={selectedPages.price.min === 0 && selectedPages.price.max === 0 ? locale === "sv" ? "Ingår" : "Included" : `+ ${formatPrice(itemPrice(selectedPages.price).min, locale)} – ${formatPrice(itemPrice(selectedPages.price).max, locale)}`}/></SummarySection>
                <SummarySection title={t.summarySections.design} icon="sparkles">{selectedDesign.length ? selectedDesign.map((item) => <SummaryRow key={item.id} label={copy(item.title, locale)} value={item.price.min === item.price.max ? `+ ${formatPrice(itemPrice(item.price).min, locale)}` : `+ ${formatPrice(itemPrice(item.price).min, locale)} – ${formatPrice(itemPrice(item.price).max, locale)}`}/>) : <p className="empty-summary">{t.noExtra}</p>}</SummarySection>
                <SummarySection title={t.summarySections.features} icon="plug">{selectedFeatures.length ? selectedFeatures.map((item) => <SummaryRow key={item.id} label={copy(item.title, locale)} value={item.consultation ? t.needsReview : item.price.min === item.price.max ? `+ ${formatPrice(itemPrice(item.price).min, locale)}` : `+ ${formatPrice(itemPrice(item.price).min, locale)} – ${formatPrice(itemPrice(item.price).max, locale)}`}/>) : <p className="empty-summary">{t.noExtra}</p>}</SummarySection>
                <SummarySection title={t.summarySections.care} icon="shield"><SummaryRow label={copy(selectedCare.title, locale)} value={selectedCare.monthly ? `${formatPrice(selectedCare.monthly * (includeVat ? 1.25 : 1), locale)} ${t.perMonth}` : t.noPlan}/>{externalMonthly.max > 0 && <SummaryRow label={t.thirdParty} value={`${t.externalRange} ${formatPrice(displayPrice(externalMonthly).min, locale)} – ${formatPrice(displayPrice(externalMonthly).max, locale)} ${t.perMonth}`}/>}</SummarySection>
              </div>
              <div className="summary-note"><Icon name="info" size={18}/><p>{t.summaryNote}</p></div>
              <div className="summary-actions"><button className="primary-action" onClick={() => setModalOpen(true)}>{t.createLead}<Icon name="arrow" size={17}/></button><button className="secondary-action" onClick={share}><Icon name="copy" size={17}/>{copied ? t.copied : t.share}</button><button className="secondary-action" onClick={() => window.print()}><Icon name="print" size={17}/>{t.print}</button></div>
            </div>
          )}

          <div className="content-navigation">
            <button className="secondary-action" onClick={goBack} disabled={stepIndex === 0}><span className="back-arrow"><Icon name="arrow" size={16}/></span>{t.back}</button>
            {currentStep !== "summary" ? <button className="primary-action" onClick={goNext}>{currentStep === "care" ? t.viewSummary : t.next}<Icon name="arrow" size={17}/></button> : <button className="secondary-action" onClick={reset}><Icon name="reset" size={16}/>{t.restart}</button>}
          </div>
          </div>
        </section>
      </div>

      <div className="planner-toolbar-shell">
        <div className={`planner-toolbar ${currentStep === "summary" ? "summary-active" : ""}`}>
          {currentStep !== "summary" && <aside
            className={`estimate-panel toolbar-estimate ${estimateExpanded ? "expanded" : ""}`}
            onMouseEnter={openEstimateFromHover}
            onMouseLeave={scheduleEstimateHoverClose}
          >
            <button
              className="estimate-compact-trigger"
              onClick={toggleEstimate}
              aria-expanded={estimateExpanded}
            >
              <span>
                <small>{t.projectEstimate}</small>
                <strong>{formatPrice(displayPrice(projectPrice).min, locale)} – {formatPrice(displayPrice(projectPrice).max, locale)}</strong>
                <em>{includeVat ? t.inclVat : t.exclVat} · {state.pricingMode === "complex" ? t.complexScope : t.standardScope}</em>
              </span>
              <span className="estimate-trigger-action">
                <small>{estimateExpanded ? t.collapseEstimate : t.estimateHint}</small>
                <i className={estimateExpanded ? "open" : ""}><Icon name="chevron" size={17}/></i>
              </span>
            </button>

            <div className="estimate-breakdown">
                <div className="estimate-breakdown-inner">
                  <div className="estimate-header">
                    <div><span className="eyebrow">{t.selections}</span><h2>{t.estimate}</h2></div>
                    <div className="estimate-header-actions">
                      <label className="vat-toggle"><span>{includeVat ? t.inclVat : t.exclVat}</span><input type="checkbox" checked={includeVat} onChange={(event) => setIncludeVat(event.target.checked)}/><i /></label>
                      <button className="estimate-drawer-close" type="button" onClick={closeEstimate} aria-label={t.close} title={t.close}><Icon name="x" size={18}/></button>
                    </div>
                  </div>
                  <PricingModeControl mode={state.pricingMode} onChange={(pricingMode) => setState((previous) => ({ ...previous, pricingMode }))} locale={locale} variant="drawer" />
                  <EstimateGroup title={t.basePackage}><EstimateLine label={copy(selectedType.title, locale)} value={`${formatPrice(itemPrice(selectedType.price).min, locale)} – ${formatPrice(itemPrice(selectedType.price).max, locale)}`} description={copy(selectedType.description, locale)}/><EstimateLine label={copy(selectedPages.title, locale)} value={selectedPages.price.min === 0 && selectedPages.price.max === 0 ? locale === "sv" ? "Ingår" : "Included" : `+ ${formatPrice(itemPrice(selectedPages.price).min, locale)} – ${formatPrice(itemPrice(selectedPages.price).max, locale)}`}/></EstimateGroup>
                  <EstimateGroup title={t.selectedDesign} count={selectedDesign.length}>{selectedDesign.length ? selectedDesign.map((item) => <EstimateLine key={item.id} label={copy(item.title, locale)} value={item.price.min === item.price.max ? `+ ${formatPrice(itemPrice(item.price).min, locale)}` : `+ ${formatPrice(itemPrice(item.price).min, locale)} – ${formatPrice(itemPrice(item.price).max, locale)}`} onRemove={() => toggleArrayOption("design", item.id)}/>) : <p className="empty-estimate">{t.noExtra}</p>}</EstimateGroup>
                  <EstimateGroup title={t.selectedFeatures} count={selectedFeatures.length}>{selectedFeatures.length ? selectedFeatures.map((item) => <EstimateLine key={item.id} label={copy(item.title, locale)} value={item.consultation ? t.needsReview : item.price.min === item.price.max ? `+ ${formatPrice(itemPrice(item.price).min, locale)}` : `+ ${formatPrice(itemPrice(item.price).min, locale)} – ${formatPrice(itemPrice(item.price).max, locale)}`} onRemove={() => toggleArrayOption("features", item.id)}/>) : <p className="empty-estimate">{t.noExtra}</p>}</EstimateGroup>
                  <div className="estimate-total"><span>{t.projectEstimate}</span><strong>{formatPrice(displayPrice(projectPrice).min, locale)} – {formatPrice(displayPrice(projectPrice).max, locale)}</strong><small>{includeVat ? t.inclVat : t.exclVat}</small></div>
                  <div className="estimate-disclaimer"><Icon name="info" size={18}/><p>{pricingDisclaimer}</p></div>
                  <div className="monthly-box"><div><span>{t.monthlyCost}</span><strong>{copy(selectedCare.title, locale)}</strong><small>{copy(selectedCare.description, locale)}</small></div><strong>{formatPrice(selectedCare.monthly * (includeVat ? 1.25 : 1), locale)} {selectedCare.monthly ? t.perMonth : ""}</strong>{externalMonthly.max > 0 && <p><span>{t.thirdParty}</span><b>{formatPrice(displayPrice(externalMonthly).min, locale)} – {formatPrice(displayPrice(externalMonthly).max, locale)} {t.perMonth}</b></p>}</div>
                  <button className="primary-action full" onClick={() => { closeEstimate(); setCurrentStep("summary"); }}>{t.viewSummary}<Icon name="arrow" size={17}/></button>
                  <div className="estimate-actions"><button onClick={share}><Icon name="copy" size={16}/>{copied ? t.copied : t.share}</button><button onClick={reset}><Icon name="reset" size={16}/>{t.restart}</button></div>
                </div>
              </div>
          </aside>}

          <div
            className="step-scroll-region"
            ref={stepScrollerRef}
            onScroll={scheduleStepRecentering}
          >
            <nav className="step-nav horizontal" aria-label="Planner steps">
              <span
                className="step-progress-marker"
                aria-hidden="true"
                style={{ transform: `translateX(${stepIndex * 100}%)` }}
              />
              {steps.map((step, index) => {
                const active = step.id === currentStep;
                const complete = index < stepIndex;
                return (
                  <button
                    key={step.id}
                    ref={(node) => { stepButtonRefs.current[step.id] = node; }}
                    className={`step-button ${active ? "active" : ""} ${complete ? "complete" : ""}`}
                    onClick={() => {
                      setEstimatePinned(false);
                      setCurrentStep(step.id);
                    }}
                    aria-current={active ? "step" : undefined}
                  >
                    <span className="step-number" aria-hidden="true">{step.number}</span>
                    <span className="step-title">{t.stepTitles[step.id]}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      <footer className="footer-strip">{t.footerItems.map((item) => <span key={item}><Icon name="check" size={14}/>{item}</span>)}</footer>

      {modalOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setModalOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="quote-modal-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setModalOpen(false)} aria-label={t.close}><Icon name="x" size={19}/></button>
            <span className="eyebrow">{t.localTest}</span><h2 id="quote-modal-title">{t.modalTitle}</h2><p>{t.modalText}</p>
            <form onSubmit={saveTestLead}>
              <label>{t.name}<input name="name" autoComplete="name" /></label>
              <label>{t.email}<input name="email" type="email" autoComplete="email" /></label>
              <label>{t.company}<input name="company" autoComplete="organization" /></label>
              <label>{t.notes}<textarea name="notes" rows={4} /></label>
              {formMessage && <div className={`form-message ${formMessage === t.savedTest ? "success" : "error"}`}>{formMessage}</div>}
              <button className="primary-action full" type="submit">{t.submitTest}<Icon name="arrow" size={17}/></button>
            </form>
          </div>
        </div>
      )}

      {feedbackOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setFeedbackOpen(false)}>
          <div className="modal feedback-modal" role="dialog" aria-modal="true" aria-labelledby="feedback-modal-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setFeedbackOpen(false)} aria-label={t.close}><Icon name="x" size={19}/></button>
            <span className="eyebrow">{t.localTest}</span><h2 id="feedback-modal-title">{t.feedbackTitle}</h2><p>{t.feedbackIntro}</p>
            <form onSubmit={submitFeedback}>
              <fieldset className="feedback-rating">
                <legend>{t.feedbackClarity}</legend>
                <div>{[1, 2, 3, 4, 5].map((rating) => <label key={rating}><input type="radio" name="clarity" value={rating} defaultChecked={rating === 3}/><span>{rating}</span></label>)}</div>
              </fieldset>
              <label>{t.feedbackPrice}
                <select name="priceFeel" defaultValue="reasonable">
                  <option value="reasonable">{t.feedbackPriceReasonable}</option>
                  <option value="low">{t.feedbackPriceLow}</option>
                  <option value="high">{t.feedbackPriceHigh}</option>
                  <option value="unsure">{t.feedbackPriceUnsure}</option>
                </select>
              </label>
              <label>{t.feedbackWorked}<textarea name="worked" rows={3}/></label>
              <label>{t.feedbackUnclear}<textarea name="unclear" rows={3}/></label>
              <label>{t.feedbackMissing}<textarea name="missing" rows={3}/></label>
              <label className="feedback-plan-check"><input type="checkbox" name="includePlan" defaultChecked/><span>{t.feedbackIncludePlan}</span></label>
              <small className="feedback-device-note">{t.feedbackDevice}</small>
              {feedbackMessage && <div className={`form-message ${feedbackMessage === t.feedbackRequired ? "error" : "success"}`}>{feedbackMessage}</div>}
              <button className="primary-action full" type="submit"><Icon name="message" size={17}/>{t.feedbackSubmit}</button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

function SingleChoiceRow({ item, locale, pricingMode, includeVat, selected, onClick }: { item: SelectOption; locale: Locale; pricingMode: PricingMode; includeVat: boolean; selected: boolean; onClick: () => void }) {
  const t = text[locale];
  const multiplier = includeVat ? 1.25 : 1;
  const displayed = { min: Math.round(item.price.min * multiplier), max: Math.round(item.price.max * multiplier) };
  const range = estimateRange(displayed, pricingMode);
  return (
    <button className={`single-choice-row ${selected ? "selected" : ""}`} onClick={onClick}>
      <span className="choice-icon"><Icon name={item.icon} size={22}/></span>
      <span className="choice-content"><span className="title-with-badge"><strong>{copy(item.title, locale)}</strong>{item.badge && <em>{copy(item.badge, locale)}</em>}</span><small>{copy(item.description, locale)}</small></span>
      <span className="row-price">{item.consultation ? t.needsReview : range.min === 0 && range.max === 0 ? locale === "sv" ? "Ingår" : "Included" : range.min === range.max ? `+ ${formatPrice(range.min, locale)}` : `+ ${formatPrice(range.min, locale)} – ${formatPrice(range.max, locale)}`}</span>
      <span className="radio-dot">{selected && <Icon name="check" size={14}/>}</span>
    </button>
  );
}

function MultiChoiceCard({ item, locale, pricingMode, includeVat, selected, onClick }: { item: SelectOption; locale: Locale; pricingMode: PricingMode; includeVat: boolean; selected: boolean; onClick: () => void }) {
  const multiplier = includeVat ? 1.25 : 1;
  const displayed = { min: Math.round(item.price.min * multiplier), max: Math.round(item.price.max * multiplier) };
  return (
    <button className={`choice-card multi ${selected ? "selected" : ""}`} onClick={onClick}>
      {item.badge && <span className="card-badge">{copy(item.badge, locale)}</span>}
      <span className="choice-icon"><Icon name={item.icon} size={23}/></span>
      <span className="choice-content"><strong>{copy(item.title, locale)}</strong><small>{copy(item.description, locale)}</small></span>
      <span className="choice-bottom"><PriceLabel price={displayed} locale={locale} pricingMode={pricingMode}/><span className="check-square">{selected && <Icon name="check" size={14}/>}</span></span>
    </button>
  );
}

function PricingModeControl({ mode, onChange, locale, variant }: { mode: PricingMode; onChange: (mode: PricingMode) => void; locale: Locale; variant: "drawer" | "summary" }) {
  const t = text[locale];
  const hint = mode === "complex" ? t.complexScopeHint : t.standardScopeHint;
  return (
    <div className={`pricing-mode-control ${variant}`}>
      <div className="pricing-mode-heading"><span>{t.pricingScope}</span><small>{hint}</small></div>
      <div className="pricing-mode-switch" role="group" aria-label={t.pricingScope}>
        <button type="button" className={mode === "standard" ? "active" : ""} onClick={() => onChange("standard")} aria-pressed={mode === "standard"}>{t.standardScope}</button>
        <button type="button" className={mode === "complex" ? "active" : ""} onClick={() => onChange("complex")} aria-pressed={mode === "complex"}>{t.complexScope}</button>
      </div>
    </div>
  );
}

function EstimateGroup({ title, count, children }: { title: string; count?: number; children: React.ReactNode }) {
  return <section className="estimate-group"><h3>{title}{typeof count === "number" && <span>{count}</span>}</h3>{children}</section>;
}

function EstimateLine({ label, value, description, onRemove }: { label: string; value: string; description?: string; onRemove?: () => void }) {
  return <div className="estimate-line"><div><strong>{label}</strong>{description && <small>{description}</small>}</div><span>{value}</span>{onRemove && <button onClick={onRemove} aria-label={`Remove ${label}`}><Icon name="x" size={14}/></button>}</div>;
}

function SummarySection({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return <section className="summary-section"><h3><span><Icon name={icon} size={18}/></span>{title}</h3><div>{children}</div></section>;
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return <div className="summary-row"><span>{label}</span><strong>{value}</strong></div>;
}
