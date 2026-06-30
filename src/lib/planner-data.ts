export type Locale = "sv" | "en";
export type Copy = { sv: string; en: string };
export type Price = { min: number; max: number };

export type WebsiteType = {
  id: string;
  title: Copy;
  description: Copy;
  price: Price;
  icon: string;
  recommendedFeatures?: string[];
};

export type SelectOption = {
  id: string;
  title: Copy;
  description: Copy;
  price: Price;
  icon: string;
  badge?: Copy;
  consultation?: boolean;
};

export type Feature = SelectOption & {
  category: "communication" | "booking" | "commerce" | "content" | "users" | "marketing" | "other";
  includes: Copy[];
  dependencies?: string[];
  preview: "form" | "booking" | "shop" | "login" | "blog" | "newsletter" | "reviews" | "map" | "search" | "filters" | "upload" | "chat" | "analytics" | "seo" | "cms";
  monthlyThirdParty?: Price;
};

export type CarePlan = {
  id: string;
  title: Copy;
  description: Copy;
  monthly: number;
  icon: string;
  included: Copy[];
  recommended?: boolean;
};

export const websiteTypes: WebsiteType[] = [
  {
    id: "business",
    title: { sv: "Företagswebbplats", en: "Business website" },
    description: { sv: "En tydlig webbplats som presenterar företaget, tjänsterna och kontaktvägarna.", en: "A clear website presenting the company, services and ways to get in touch." },
    price: { min: 7500, max: 11500 },
    icon: "building",
    recommendedFeatures: ["contact", "analytics", "seo"],
  },
  {
    id: "portfolio",
    title: { sv: "Portfolio", en: "Portfolio" },
    description: { sv: "Visa projekt, bilder eller kreativt arbete i en visuellt driven presentation.", en: "Show projects, photography or creative work in a visually led presentation." },
    price: { min: 7000, max: 10500 },
    icon: "image",
    recommendedFeatures: ["cms", "analytics"],
  },
  {
    id: "booking",
    title: { sv: "Bokningsbaserad verksamhet", en: "Booking-based business" },
    description: { sv: "För salonger, konsulter och andra verksamheter där kunder bokar tider.", en: "For salons, consultants and other businesses where customers book appointments." },
    price: { min: 8500, max: 13000 },
    icon: "calendar",
    recommendedFeatures: ["booking-system", "contact", "analytics"],
  },
  {
    id: "restaurant",
    title: { sv: "Restaurang eller café", en: "Restaurant or café" },
    description: { sv: "Meny, öppettider, bokning, karta och innehåll som är lätt att uppdatera.", en: "Menu, opening hours, booking, map and content that is easy to update." },
    price: { min: 8500, max: 13500 },
    icon: "utensils",
    recommendedFeatures: ["booking-system", "map", "cms"],
  },
  {
    id: "ecommerce",
    title: { sv: "Webbutik", en: "Online store" },
    description: { sv: "Design och grundstruktur för en webbutik. Butik, betalning och redigerbart innehåll väljs som funktioner senare.", en: "Design and foundation for an online store. Shop, payment and editable content are selected as features later." },
    price: { min: 10000, max: 15000 },
    icon: "cart",
    recommendedFeatures: ["shop", "analytics", "seo"],
  },
  {
    id: "membership",
    title: { sv: "Medlems- eller kundportal", en: "Membership or client portal" },
    description: { sv: "Design och grundstruktur för en portal. Inloggning och kundfunktioner prissätts som tillval senare.", en: "Design and foundation for a portal. Login and client features are priced as additions later." },
    price: { min: 11000, max: 17000 },
    icon: "users",
    recommendedFeatures: ["accounts", "cms"],
  },
];

export const pageOptions: SelectOption[] = [
  {
    id: "one-page",
    title: { sv: "En enda sida", en: "Single-page site" },
    description: { sv: "Allt innehåll samlas på en längre sida med tydliga sektioner.", en: "All content is collected on one longer page with clear sections." },
    price: { min: -2000, max: -1000 },
    icon: "page",
  },
  {
    id: "up-to-5",
    title: { sv: "Upp till 5 sidor", en: "Up to 5 pages" },
    description: { sv: "Till exempel Hem, Om, Tjänster, Projekt och Kontakt.", en: "For example Home, About, Services, Work and Contact." },
    price: { min: 0, max: 0 },
    icon: "pages",
    badge: { sv: "Vanligast", en: "Most common" },
  },
  {
    id: "6-10",
    title: { sv: "6–10 sidor", en: "6–10 pages" },
    description: { sv: "För fler tjänster, målgrupper, platser eller innehållsområden.", en: "For more services, audiences, locations or content areas." },
    price: { min: 1800, max: 3500 },
    icon: "pages",
  },
  {
    id: "11-20",
    title: { sv: "11–20 sidor", en: "11–20 pages" },
    description: { sv: "En större webbplats med tydligare informationsstruktur och mer innehåll.", en: "A larger website with more structure and content." },
    price: { min: 4500, max: 8000 },
    icon: "stack",
  },
  {
    id: "20-plus",
    title: { sv: "Fler än 20 sidor", en: "More than 20 pages" },
    description: { sv: "Behöver normalt innehållsinventering och en separat projektgenomgång.", en: "Normally requires a content inventory and a separate project review." },
    price: { min: 8000, max: 16000 },
    icon: "stack",
    consultation: true,
  },
];

export const designOptions: SelectOption[] = [
  {
    id: "custom-design",
    title: { sv: "Skräddarsydd visuell design", en: "Custom visual design" },
    description: { sv: "En unik designriktning anpassad efter varumärke, målgrupp och innehåll.", en: "A unique visual direction tailored to the brand, audience and content." },
    price: { min: 2000, max: 4500 },
    icon: "sparkles",
    badge: { sv: "Rekommenderad", en: "Recommended" },
  },
  {
    id: "branding",
    title: { sv: "Logotyp och enkel grafisk profil", en: "Logo and basic brand identity" },
    description: { sv: "Grundläggande logotyp, färger, typografi och användningsriktlinjer.", en: "A basic logo, colour palette, typography and usage guidance." },
    price: { min: 1800, max: 4000 },
    icon: "pen",
  },
  {
    id: "copywriting",
    title: { sv: "Text och innehållsstruktur", en: "Copywriting and content structure" },
    description: { sv: "Hjälp att formulera tydliga texter och organisera innehållet för besökaren.", en: "Help writing clear copy and organising content for visitors." },
    price: { min: 1500, max: 4500 },
    icon: "text",
  },
  {
    id: "photography",
    title: { sv: "Foto eller bildproduktion", en: "Photography or image production" },
    description: { sv: "Planering, fotografering eller framtagning av bildmaterial för webbplatsen.", en: "Planning, photography or production of imagery for the website." },
    price: { min: 2000, max: 6000 },
    icon: "camera",
  },
  {
    id: "migration",
    title: { sv: "Flytt av befintligt innehåll", en: "Existing content migration" },
    description: { sv: "Text, bilder och annat material flyttas från en äldre webbplats.", en: "Text, images and other material are moved from an older website." },
    price: { min: 1000, max: 4000 },
    icon: "move",
  },
  {
    id: "animations",
    title: { sv: "Animationer och interaktioner", en: "Animations and interactions" },
    description: { sv: "Rörelse, mikrointeraktioner och specialelement som förstärker upplevelsen.", en: "Motion, micro-interactions and special elements that enhance the experience." },
    price: { min: 1500, max: 4000 },
    icon: "motion",
  },
  {
    id: "multilingual",
    title: { sv: "Flera språk", en: "Multiple languages" },
    description: { sv: "Språkväxlare och separata innehållsversioner. Priset förutsätter att kunden levererar färdiga översättningar.", en: "A language switcher and separate content versions. Pricing assumes the client supplies finished translations." },
    price: { min: 1500, max: 5000 },
    icon: "globe",
  },
];

export const features: Feature[] = [
  {
    id: "contact",
    title: { sv: "Kontaktformulär", en: "Contact form" },
    description: { sv: "Låt besökare skicka meddelanden eller förfrågningar direkt från webbplatsen.", en: "Let visitors send messages or enquiries directly from the website." },
    price: { min: 500, max: 900 },
    icon: "mail",
    category: "communication",
    includes: [
      { sv: "Anpassade fält", en: "Custom fields" },
      { sv: "Bekräftelsemeddelande", en: "Confirmation message" },
      { sv: "Grundläggande spamskydd", en: "Basic spam protection" },
    ],
    preview: "form",
  },
  {
    id: "booking-system",
    title: { sv: "Bokningssystem", en: "Booking system" },
    description: { sv: "Låt kunder boka lediga tider online och få automatiska bekräftelser.", en: "Let customers book available times online and receive automatic confirmations." },
    price: { min: 2000, max: 5500 },
    icon: "calendar",
    category: "booking",
    includes: [
      { sv: "Bokningskalender med lediga tider", en: "Booking calendar with available times" },
      { sv: "Automatiska bekräftelser", en: "Automatic confirmations" },
      { sv: "Påminnelser och avbokning", en: "Reminders and cancellation" },
      { sv: "Kalendersynk när tjänsten stödjer det", en: "Calendar sync where supported" },
    ],
    preview: "booking",
    monthlyThirdParty: { min: 0, max: 400 },
  },
  {
    id: "cms",
    title: { sv: "Redigerbart innehåll", en: "Editable content / CMS" },
    description: { sv: "Uppdatera text, bilder, tjänster eller projekt utan att ändra kod.", en: "Update text, images, services or projects without changing code." },
    price: { min: 2000, max: 4500 },
    icon: "edit",
    category: "content",
    includes: [
      { sv: "Enkel administratörsvy", en: "Simple admin interface" },
      { sv: "Redigering av utvalda innehållstyper", en: "Editing for selected content types" },
      { sv: "Säker inloggning", en: "Secure sign-in" },
    ],
    preview: "cms",
  },
  {
    id: "blog",
    title: { sv: "Blogg eller nyhetssektion", en: "Blog or news section" },
    description: { sv: "Publicera artiklar, guider, nyheter och sökvänligt innehåll.", en: "Publish articles, guides, news and search-friendly content." },
    price: { min: 1500, max: 3000 },
    icon: "article",
    category: "content",
    includes: [
      { sv: "Artikelarkiv", en: "Article archive" },
      { sv: "Kategorier och publiceringsdatum", en: "Categories and publish dates" },
      { sv: "Delnings- och SEO-fält", en: "Sharing and SEO fields" },
    ],
    dependencies: ["cms"],
    preview: "blog",
  },
  {
    id: "accounts",
    title: { sv: "Kundkonton och inloggning", en: "Customer accounts and login" },
    description: { sv: "Låt användare logga in för att se privat eller personligt innehåll.", en: "Let users sign in to access private or personalised content." },
    price: { min: 8000, max: 16000 },
    icon: "user",
    category: "users",
    includes: [
      { sv: "Registrering eller inbjudningar", en: "Registration or invitations" },
      { sv: "Inloggning och lösenordsåterställning", en: "Login and password reset" },
      { sv: "Skyddade sidor och användardata", en: "Protected pages and user data" },
    ],
    consultation: true,
    preview: "login",
  },
  {
    id: "payments",
    title: { sv: "Onlinebetalning", en: "Online payments" },
    description: { sv: "Ta betalt online via en etablerad betalningsleverantör.", en: "Take payments online through an established payment provider." },
    price: { min: 3500, max: 7000 },
    icon: "card",
    category: "commerce",
    includes: [
      { sv: "Säker checkout", en: "Secure checkout" },
      { sv: "Bekräftelseflöde", en: "Confirmation flow" },
      { sv: "Grundläggande betalningsstatus", en: "Basic payment status" },
    ],
    preview: "shop",
    monthlyThirdParty: { min: 0, max: 300 },
  },
  {
    id: "shop",
    title: { sv: "Webbutik", en: "Online store" },
    description: { sv: "Sälj produkter med varukorg, kassa, betalningar och orderhantering.", en: "Sell products with a cart, checkout, payments and order management." },
    price: { min: 6000, max: 14000 },
    icon: "cart",
    category: "commerce",
    includes: [
      { sv: "Produktkatalog", en: "Product catalogue" },
      { sv: "Varukorg och checkout", en: "Cart and checkout" },
      { sv: "Orderöversikt", en: "Order overview" },
      { sv: "Grundläggande lagerfält", en: "Basic inventory fields" },
    ],
    dependencies: ["payments", "cms"],
    preview: "shop",
    monthlyThirdParty: { min: 300, max: 1200 },
  },
  {
    id: "newsletter",
    title: { sv: "Nyhetsbrevsintegration", en: "Newsletter integration" },
    description: { sv: "Koppla formulär till Mailchimp, Brevo eller liknande tjänst.", en: "Connect forms to Mailchimp, Brevo or a similar service." },
    price: { min: 700, max: 1800 },
    icon: "megaphone",
    category: "marketing",
    includes: [
      { sv: "Prenumerationsformulär", en: "Subscription form" },
      { sv: "Samtyckestext", en: "Consent text" },
      { sv: "Anslutning till valt system", en: "Connection to the selected system" },
    ],
    preview: "newsletter",
    monthlyThirdParty: { min: 0, max: 500 },
  },
  {
    id: "reviews",
    title: { sv: "Omdömen och rekommendationer", en: "Reviews and testimonials" },
    description: { sv: "Visa kundomdömen manuellt eller via en extern tjänst.", en: "Show customer reviews manually or through an external service." },
    price: { min: 700, max: 1800 },
    icon: "star",
    category: "marketing",
    includes: [
      { sv: "Omdömeskort", en: "Review cards" },
      { sv: "Betygssammanställning", en: "Rating summary" },
      { sv: "Valfri länk till extern plattform", en: "Optional link to an external platform" },
    ],
    preview: "reviews",
  },
  {
    id: "map",
    title: { sv: "Karta och platsinformation", en: "Map and location information" },
    description: { sv: "Visa adress, serviceområde eller vägbeskrivning på webbplatsen.", en: "Show an address, service area or directions on the website." },
    price: { min: 500, max: 900 },
    icon: "pin",
    category: "other",
    includes: [
      { sv: "Inbäddad karta", en: "Embedded map" },
      { sv: "Adress och vägbeskrivningslänk", en: "Address and directions link" },
    ],
    preview: "map",
  },
  {
    id: "search",
    title: { sv: "Sökfunktion", en: "Search" },
    description: { sv: "Låt besökare söka bland sidor, artiklar, tjänster eller produkter.", en: "Let visitors search pages, articles, services or products." },
    price: { min: 2000, max: 4500 },
    icon: "search",
    category: "other",
    includes: [
      { sv: "Sökfält och resultatsida", en: "Search field and results page" },
      { sv: "Utvalda innehållstyper", en: "Selected content types" },
    ],
    preview: "search",
  },
  {
    id: "filters",
    title: { sv: "Filter och sortering", en: "Filters and sorting" },
    description: { sv: "Filtrera produkter, projekt eller innehåll efter relevanta egenskaper.", en: "Filter products, projects or content by relevant attributes." },
    price: { min: 2000, max: 5500 },
    icon: "filter",
    category: "other",
    includes: [
      { sv: "Filterkontroller", en: "Filter controls" },
      { sv: "Sortering", en: "Sorting" },
      { sv: "Responsiv resultatlista", en: "Responsive result list" },
    ],
    preview: "filters",
  },
  {
    id: "upload",
    title: { sv: "Filuppladdning", en: "File uploads" },
    description: { sv: "Låt användare bifoga dokument eller bilder i ett formulär.", en: "Let users attach documents or images to a form." },
    price: { min: 2000, max: 5500 },
    icon: "upload",
    category: "communication",
    includes: [
      { sv: "Filval och validering", en: "File selection and validation" },
      { sv: "Säker lagring eller vidarebefordran", en: "Secure storage or forwarding" },
    ],
    preview: "upload",
  },
  {
    id: "chat",
    title: { sv: "Livechatt eller meddelandewidget", en: "Live chat or messaging widget" },
    description: { sv: "Ge besökare en snabb väg till chatt eller meddelanden.", en: "Give visitors a quick route to chat or messaging." },
    price: { min: 700, max: 1800 },
    icon: "chat",
    category: "communication",
    includes: [
      { sv: "Installation av widget", en: "Widget installation" },
      { sv: "Grundläggande utseendeanpassning", en: "Basic visual customisation" },
    ],
    preview: "chat",
    monthlyThirdParty: { min: 0, max: 600 },
  },
  {
    id: "analytics",
    title: { sv: "Analys och konverteringsmätning", en: "Analytics and conversion tracking" },
    description: { sv: "Mät besök, viktiga klick och förfrågningar med hänsyn till samtycke.", en: "Measure visits, important clicks and enquiries with consent in mind." },
    price: { min: 1000, max: 2500 },
    icon: "chart",
    category: "marketing",
    includes: [
      { sv: "Grundläggande analysinstallation", en: "Basic analytics setup" },
      { sv: "Utvalda konverteringshändelser", en: "Selected conversion events" },
      { sv: "Test av datainsamling", en: "Data collection test" },
    ],
    preview: "analytics",
  },
  {
    id: "seo",
    title: { sv: "Utökad SEO-grund", en: "Extended SEO foundation" },
    description: { sv: "Teknisk struktur, metadata, internlänkar och genomgång av sökintention.", en: "Technical structure, metadata, internal links and a search-intent review." },
    price: { min: 1800, max: 4000 },
    icon: "target",
    category: "marketing",
    includes: [
      { sv: "Sidtitlar och metabeskrivningar", en: "Page titles and meta descriptions" },
      { sv: "Strukturerad rubrikhierarki", en: "Structured heading hierarchy" },
      { sv: "Grundläggande teknisk kontroll", en: "Basic technical review" },
    ],
    preview: "seo",
  },
];

export const carePlans: CarePlan[] = [
  {
    id: "none",
    title: { sv: "Ingen löpande plan", en: "No ongoing plan" },
    description: { sv: "Webbplatsen lämnas över efter lansering. Externa driftkostnader kan fortfarande tillkomma.", en: "The website is handed over after launch. External hosting costs may still apply." },
    monthly: 0,
    icon: "box",
    included: [
      { sv: "Överlämning och dokumentation", en: "Handover and documentation" },
      { sv: "Separat pris för framtida arbete", en: "Future work priced separately" },
    ],
  },
  {
    id: "start",
    title: { sv: "Birdbrain Care – Start", en: "Birdbrain Care – Start" },
    description: { sv: "Grundläggande drift och teknisk trygghet för mindre webbplatser.", en: "Basic hosting and technical peace of mind for smaller websites." },
    monthly: 290,
    icon: "shield",
    included: [
      { sv: "Drift och SSL", en: "Hosting and SSL" },
      { sv: "Säkerhetsuppdateringar", en: "Security updates" },
      { sv: "Månatlig backupkontroll", en: "Monthly backup check" },
    ],
  },
  {
    id: "standard",
    title: { sv: "Birdbrain Care – Standard", en: "Birdbrain Care – Standard" },
    description: { sv: "Drift, uppdateringar, backup och en mindre innehållsändring per månad.", en: "Hosting, updates, backups and one minor content change per month." },
    monthly: 590,
    icon: "shield-check",
    recommended: true,
    included: [
      { sv: "Allt i Start", en: "Everything in Start" },
      { sv: "Övervakning av tillgänglighet", en: "Uptime monitoring" },
      { sv: "En mindre ändring per månad", en: "One minor change per month" },
      { sv: "Prioriterad e-postsupport", en: "Priority email support" },
    ],
  },
  {
    id: "plus",
    title: { sv: "Birdbrain Care – Plus", en: "Birdbrain Care – Plus" },
    description: { sv: "För verksamheter som vill arbeta löpande med innehåll, förbättringar och rapportering.", en: "For businesses that want ongoing content work, improvements and reporting." },
    monthly: 1090,
    icon: "rocket",
    included: [
      { sv: "Allt i Standard", en: "Everything in Standard" },
      { sv: "Upp till två arbetstimmar per månad", en: "Up to two work hours per month" },
      { sv: "Enkel månadsrapport", en: "Simple monthly report" },
      { sv: "Kvartalsvis förbättringsförslag", en: "Quarterly improvement suggestions" },
    ],
  },
];

export const featureCategories = [
  { id: "all", label: { sv: "Alla", en: "All" } },
  { id: "communication", label: { sv: "Kommunikation", en: "Communication" } },
  { id: "booking", label: { sv: "Bokning", en: "Booking" } },
  { id: "commerce", label: { sv: "E-handel", en: "E-commerce" } },
  { id: "content", label: { sv: "Innehåll", en: "Content" } },
  { id: "users", label: { sv: "Användare", en: "Users" } },
  { id: "marketing", label: { sv: "Marknadsföring", en: "Marketing" } },
  { id: "other", label: { sv: "Övrigt", en: "Other" } },
] as const;

export const formatPrice = (amount: number, locale: Locale) =>
  new Intl.NumberFormat(locale === "sv" ? "sv-SE" : "en-SE", {
    maximumFractionDigits: 0,
  }).format(amount) + " kr";

export const copy = (value: Copy, locale: Locale) => value[locale];
