/* ==========================================================
   SpeddyProp — Landing page script (vanilla JS + GSAP)
   ========================================================== */
(function () {
  "use strict";

  /* ---------- CONFIG: put your real store links here ---------- */
  const APP_STORE_URL = "";   // e.g. "https://apps.apple.com/app/idXXXXXXXXX"
  const PLAY_STORE_URL = "";  // e.g. "https://play.google.com/store/apps/details?id=com.example.speddyprop"
  const SLIDER_AUTOPLAY_MS = 7000;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let hasGsap = typeof window.gsap !== "undefined";
  let hasScrollTrigger = hasGsap && typeof window.ScrollTrigger !== "undefined";
  if (hasScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------- MULTILINGUAL SYSTEM (EN / ES) ---------- */
  const TRANSLATIONS = {
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.features": "Features",
      "nav.how": "How It Works",
      "nav.blog": "Blog",
      "nav.contact": "Contact",
      "nav.download": "Download",
      "nav.menu_open": "Open navigation menu",
      "nav.menu_close": "Close navigation menu",
      "hero.slide1_eyebrow": "AI-POWERED REAL STATE METASEARCH ENGINE",
      "hero.slide1_title": "Find Your <em>Place</em> in the World",
      "hero.slide1_desc": "Discover a smarter way to explore real estate with SpeddyProp. Your next property search starts here.",
      "hero.slide2_eyebrow": "Match",
      "hero.slide2_title": "Properties That <em>Match</em> Your Life",
      "hero.slide2_desc": "Browse homes and compare what matters to you, right from your phone.",
      "hero.slide3_eyebrow": "Move",
      "hero.slide3_title": "Ready to <em>Move</em>? We Are Too",
      "hero.slide3_desc": "From the first search to the next step, SpeddyProp keeps your property journey simple.",
      "hero.tagline": "FIND <b>|</b> MATCH <b>|</b> MOVE",
      "store.download_on": "Download on the",
      "store.get_it_on": "Get it on",
      "store.toast_coming_soon": "Store link coming soon.",
      "about.eyebrow": "About SpeddyProp",
      "about.title": "A smarter, faster way to explore property.",
      "about.lead": "SpeddyProp is a real estate mobile app designed to make finding your next home simple, quick and convenient.",
      "about.check1": "Built for mobile, so you can search anywhere",
      "about.check2": "Clear, easy-to-scan property information",
      "about.check3": "A simple journey from search to move",
      "about.cta": "Get the App",
      "features.eyebrow": "Key Features",
      "features.title": "Everything you need to find your place.",
      "features.lead": "Simple tools that keep your property search clear and organised.",
      "features.card1_title": "Discover Properties",
      "features.card1_desc": "Browse available properties in a clean, easy-to-use app.",
      "features.card2_title": "Property Details",
      "features.card2_desc": "View the key details of each property in one place.",
      "features.card3_title": "Search Your Way",
      "features.card3_desc": "Narrow down options based on your preferences.",
      "features.card4_title": "Always With You",
      "features.card4_desc": "Access property information anytime on your phone.",
      "preview.eyebrow": "App Preview",
      "preview.title": "A look at the SpeddyProp app.",
      "preview.lead": "Browse, compare and move forward, all from one polished mobile app.",
      "preview.card1_title": "Clean, easy-to-use design",
      "preview.card1_desc": "A simple layout that keeps your property search clear.",
      "preview.card2_title": "Made for your phone",
      "preview.card2_desc": "Search and browse comfortably, wherever you are.",
      "preview.card3_title": "Smart property search",
      "preview.card3_desc": "Look up locations and property types in a few taps.",
      "preview.card4_title": "Property information in one place",
      "preview.card4_desc": "Key details for each property, together in the app.",
      "preview.card5_title": "Save your favourites",
      "preview.card5_desc": "Keep the homes you like close at hand.",
      "preview.card6_title": "Simple next steps",
      "preview.card6_desc": "Move forward with the next step supported by the app.",
      "preview.phone_welcome": "Welcome",
      "preview.phone_find": "Find your place",
      "preview.phone_search_text": "Search location or property",
      "preview.chip_all": "All",
      "preview.chip_houses": "Houses",
      "preview.chip_apartments": "Apartments",
      "preview.featured": "Featured",
      "preview.listing1_title": "Luxury Pool Residence",
      "preview.listing1_pool": "Pool",
      "preview.listing2_title": "Modern Family Home",
      "preview.listing2_meta": "3 bed &middot; 2 bath",
      "preview.note": "Illustrative placeholders, not actual app screens.",
      "hiw.eyebrow": "How It Works",
      "hiw.title": "Three simple steps.",
      "hiw.step1_label": "Step 01",
      "hiw.step1_title": "Download the App",
      "hiw.step1_desc": "Get SpeddyProp from the App Store or Google Play.",
      "hiw.step2_label": "Step 02",
      "hiw.step2_title": "Explore Properties",
      "hiw.step2_desc": "Browse available property information in the app.",
      "hiw.step3_label": "Step 03",
      "hiw.step3_title": "Take the Next Step",
      "hiw.step3_desc": "Continue with the next step supported by the app.",
      "cta.eyebrow": "Download SpeddyProp",
      "cta.title": "Your Next Property Search <em>Starts Here.</em>",
      "cta.lead": "Get the SpeddyProp app and start exploring today.",
      "cta.item1_title": "Discover Properties",
      "cta.item1_desc": "Browse available properties in a clean, easy-to-use app.",
      "cta.item2_title": "Explore Details",
      "cta.item2_desc": "View the key information for each property in one place.",
      "cta.item3_title": "Take the Next Step",
      "cta.item3_desc": "Continue with the next step supported by the app.",
      "blog.eyebrow": "From the Blog",
      "blog.title": "Ideas for your <em>next move.</em>",
      "blog.view_all": "View all articles",
      "blog.feat_tag": "Home Search",
      "blog.feat_title": "How to compare properties and choose the one that fits your life",
      "blog.feat_date": "12 Oct 2026",
      "blog.feat_time": "6 min read",
      "blog.item1_tag": "Moving Tips",
      "blog.item1_title": "A simple checklist for moving into a new home",
      "blog.item1_date": "04 Oct 2026",
      "blog.item1_time": "5 min read",
      "blog.item2_tag": "Guides",
      "blog.item2_title": "What to look for when viewing a property",
      "blog.item2_date": "28 Sep 2026",
      "blog.item2_time": "4 min read",
      "blog.item3_tag": "Renting",
      "blog.item3_title": "Questions to ask before you sign a rental agreement",
      "blog.item3_date": "19 Sep 2026",
      "blog.item3_time": "5 min read",
      "footer.desc": "SpeddyProp is a real estate mobile app that helps you find, match and move into your next property.",
      "footer.explore": "Explore",
      "footer.support": "Support",
      "footer.help": "Help Centre",
      "footer.contact_us": "Contact Us",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Service",
      "footer.get_in_touch": "Get in touch",
      "footer.location": "Santo Domingo, Dominican Republic",
      "footer.rights": "All rights reserved.",
      "meta.title": "AI-POWERED REAL STATE METASEARCH ENGINE",
      "meta.description": "SpeddyProp is a real estate mobile app that helps you find, match and move into your next property. Download it on the App Store or Google Play.",
      "ui.back_to_top": "Back to top",
      "ui.social_media": "Social media",
      "hero.thumb_1": "Show slide 1",
      "hero.thumb_2": "Show slide 2",
      "hero.thumb_3": "Show slide 3",
      "hiw_page.hero_title": "Your property journey <em>made simple.</em>",
      "hiw_page.hero_lead": "From your first search to your next move, SpeddyProp keeps every step clear, fast, and organized on mobile.",
      "hiw_page.process_eyebrow": "Step-By-Step Process",
      "hiw_page.process_title": "Five simple steps from download to move.",
      "hiw_page.process_lead": "Follow a straightforward mobile workflow built to eliminate guesswork and keep your favourite properties in one place.",
      "hiw_page.step3_title": "Discover Property Details",
      "hiw_page.step3_desc": "View photos, room counts, and key features for each listing together in one clean screen.",
      "hiw_page.step4_title": "Compare Your Options",
      "hiw_page.step4_desc": "Save your favourite homes and apartments so you can weigh what matters most side by side.",
      "hiw_page.effortless_eyebrow": "Why It Feels Effortless",
      "hiw_page.effortless_title": "How SpeddyProp simplifies property discovery.",
      "hiw_page.card1_title": "Consistent Layout",
      "hiw_page.card1_desc": "Every listing follows a uniform structure so you never waste time hunting for basic details.",
      "hiw_page.card2_title": "Fast Filtering",
      "hiw_page.card2_desc": "Switch between All, Houses, and Apartments or search a location in seconds.",
      "hiw_page.card3_title": "Always Organized",
      "hiw_page.card3_desc": "Keep your saved shortlist ready whenever you visit neighbourhoods or compare options.",
      "hiw_page.app_eyebrow": "App Interface",
      "hiw_page.app_title": "Explore the SpeddyProp mobile experience.",
      "hiw_page.app_lead": "Built from the ground up for comfortable one-handed browsing on your phone.",
      "hiw_page.app_check1": "Instant search bar for location or property",
      "hiw_page.app_check2": "Quick category chips and featured property cards",
      "hiw_page.app_check3": "Clean bottom navigation for Home, Search, Favourites, and Profile",
      "hiw_page.journey_eyebrow": "Your Search Journey",
      "hiw_page.journey_lead": "From your first search to your front door — three seamless stages designed around how you actually look for a home.",
      "hiw_page.j1_pill": "01 &middot; Find",
      "hiw_page.j1_title": "Discover Options",
      "hiw_page.j1_desc": "Explore available homes and apartments in your target neighbourhood with instant clarity.",
      "hiw_page.j1_meta": "Neighbourhood Search",
      "hiw_page.j2_pill": "02 &middot; Match",
      "hiw_page.j2_title": "Compare &amp; Save",
      "hiw_page.j2_desc": "Review details side by side and save the listings that fit your lifestyle and budget.",
      "hiw_page.j2_meta": "Side-by-Side Shortlist",
      "hiw_page.j3_pill": "03 &middot; Move",
      "hiw_page.j3_title": "Move Forward",
      "hiw_page.j3_desc": "Take the next step supported by the app with clarity, speed, and total confidence.",
      "hiw_page.j3_meta": "Ready to Act",
      "hiw_page.faq_eyebrow": "Common Questions",
      "hiw_page.faq_title": "Everything about getting started.",
      "hiw_page.faq_lead": "Need more answers? Visit our Help Centre or reach out to our team directly.",
      "hiw_page.faq_cta": "Visit Help Centre",
      "hiw_page.faq1_q": "Which devices support SpeddyProp?",
      "hiw_page.faq1_a": "SpeddyProp is designed for both iOS (App Store) and Android (Google Play) smartphones.",
      "hiw_page.faq2_q": "Can I save properties to compare later?",
      "hiw_page.faq2_a": "Yes. You can favourite properties while browsing so your top options stay easy to revisit.",
      "hiw_page.faq3_q": "How do I switch between English and Spanish?",
      "hiw_page.faq3_a": "Use the EN / ES toggle in the top navigation bar on any page to switch language preferences.",
      "help_page.hero_title": "How can we <em>help you?</em>",
      "help_page.hero_lead": "Search frequently asked questions about using SpeddyProp or reach out to our support team.",
      "help_page.search_label": "Search help topics",
      "help_page.search_placeholder": "Search questions (e.g., download, favourites, language)...",
      "help_page.faq1_q": "How do I download the SpeddyProp mobile app?",
      "help_page.faq1_a": "You can download SpeddyProp from the Apple App Store or Google Play using the download buttons on our homepage and footer.",
      "help_page.faq2_q": "How do I search and filter properties?",
      "help_page.faq2_a": "Use the search bar inside the app to enter a location or property type, then apply filters to narrow down homes or apartments that match your criteria.",
      "help_page.faq3_q": "How can I save my favourite properties?",
      "help_page.faq3_a": "Tap the heart icon on any property card to save it to your favourites list so you can compare your top picks anytime.",
      "help_page.faq4_q": "Is SpeddyProp available in English and Spanish?",
      "help_page.faq4_a": "Yes. You can switch between English (EN) and Spanish (ES) at any time using the language switcher in the top header.",
      "help_page.faq5_q": "How do I contact SpeddyProp support?",
      "help_page.faq5_a_prefix": "Visit our",
      "help_page.faq5_a_mid": "page or email us directly at",
      "help_page.empty_prefix": "No matching questions found. Try another keyword or",
      "help_page.empty_link": "contact our team",
      "privacy_page.eyebrow": "Legal",
      "privacy_page.hero_title": "Privacy <em>Policy</em>",
      "privacy_page.hero_lead": "How SpeddyProp handles website preferences, enquiries, and user privacy.",
      "privacy_page.h1": "1. Information We Collect",
      "privacy_page.p1": "When you visit our website or contact us, we only collect information you voluntarily provide—such as your name, email address, and enquiry message—along with basic browser preferences like your selected display language (<code>speddy_lang</code> stored locally in your browser).",
      "privacy_page.h2": "2. How We Use Information",
      "privacy_page.li1": "To respond to support requests, feedback, or business enquiries.",
      "privacy_page.li2": "To remember your chosen language preference (English or Spanish) across pages.",
      "privacy_page.li3": "To maintain and improve the SpeddyProp website and mobile application experience.",
      "privacy_page.h3": "3. Data Sharing &amp; Security",
      "privacy_page.p3": "We do not sell your personal information. Access to enquiry details is limited to team members handling your request.",
      "privacy_page.h4": "4. Contact",
      "privacy_page.p4_prefix": "For privacy-related questions, please contact us at",
      "terms_page.hero_title": "Terms of <em>Service</em>",
      "terms_page.hero_lead": "Terms governing your access to the SpeddyProp website and mobile application.",
      "terms_page.h1": "1. Acceptance of Terms",
      "terms_page.p1": "By accessing the SpeddyProp website or mobile application, you agree to comply with these Terms of Service and all applicable laws.",
      "terms_page.h2": "2. Use of the Service",
      "terms_page.p2": "SpeddyProp provides a real estate metasearch experience designed to help users discover and compare property information. Property details and availability are subject to change.",
      "terms_page.h3": "3. Intellectual Property",
      "terms_page.p3": "All SpeddyProp branding, logos, interface designs, and written content on this website belong to SpeddyProp and may not be reproduced without permission.",
      "terms_page.h4": "4. Contact",
      "terms_page.p4_prefix": "If you have questions about these terms, reach out to"
    },
    es: {
      "nav.home": "Inicio",
      "nav.about": "Nosotros",
      "nav.features": "Características",
      "nav.how": "Cómo Funciona",
      "nav.blog": "Blog",
      "nav.contact": "Contacto",
      "nav.download": "Descargar",
      "nav.menu_open": "Abrir menú de navegación",
      "nav.menu_close": "Cerrar menú de navegación",
      "hero.slide1_eyebrow": "MOTOR DE METABÚSQUEDA INMOBILIARIA CON IA",
      "hero.slide1_title": "Encuentra Tu <em>Lugar</em> en el Mundo",
      "hero.slide1_desc": "Descubre una forma más inteligente de explorar bienes raíces con SpeddyProp. Tu próxima búsqueda de propiedad comienza aquí.",
      "hero.slide2_eyebrow": "Conecta",
      "hero.slide2_title": "Propiedades Que Se <em>Adaptan</em> a Tu Vida",
      "hero.slide2_desc": "Explora viviendas y compara lo que más te importa, directamente desde tu teléfono.",
      "hero.slide3_eyebrow": "Múdate",
      "hero.slide3_title": "¿Listo para <em>Mudarte</em>? Nosotros También",
      "hero.slide3_desc": "Desde la primera búsqueda hasta el siguiente paso, SpeddyProp simplifica tu camino inmobiliario.",
      "hero.tagline": "BUSCA <b>|</b> CONECTA <b>|</b> MÚDATE",
      "store.download_on": "Descárgalo en",
      "store.get_it_on": "Disponible en",
      "store.toast_coming_soon": "Enlace de descarga disponible próximamente.",
      "about.eyebrow": "Sobre SpeddyProp",
      "about.title": "Una forma más inteligente y rápida de explorar propiedades.",
      "about.lead": "SpeddyProp es una aplicación móvil inmobiliaria diseñada para hacer que encontrar tu próximo hogar sea simple, rápido y cómodo.",
      "about.check1": "Diseñada para móviles, busca desde cualquier lugar",
      "about.check2": "Información clara y fácil de consultar sobre las propiedades",
      "about.check3": "Un proceso sencillo desde la búsqueda hasta la mudanza",
      "about.cta": "Obtén la App",
      "features.eyebrow": "Características Clave",
      "features.title": "Todo lo que necesitas para encontrar tu lugar.",
      "features.lead": "Herramientas sencillas que mantienen tu búsqueda clara y organizada.",
      "features.card1_title": "Descubre Propiedades",
      "features.card1_desc": "Explora propiedades disponibles en una app limpia y fácil de usar.",
      "features.card2_title": "Detalles de la Propiedad",
      "features.card2_desc": "Consulta los detalles clave de cada propiedad en un solo lugar.",
      "features.card3_title": "Busca a Tu Manera",
      "features.card3_desc": "Filtra opciones según tus preferencias y necesidades.",
      "features.card4_title": "Siempre Contigo",
      "features.card4_desc": "Accede a la información de inmuebles en cualquier momento en tu teléfono.",
      "preview.eyebrow": "Vista Previa de la App",
      "preview.title": "Una mirada a la app SpeddyProp.",
      "preview.lead": "Explora, compara y da el siguiente paso, todo desde una app móvil cuidada.",
      "preview.card1_title": "Diseño limpio y fácil de usar",
      "preview.card1_desc": "Un diseño sencillo que mantiene tu búsqueda organizada y clara.",
      "preview.card2_title": "Hecho para tu teléfono",
      "preview.card2_desc": "Busca y explora cómodamente desde cualquier lugar.",
      "preview.card3_title": "Búsqueda inteligente",
      "preview.card3_desc": "Encuentra ubicaciones y tipos de propiedades en pocos toques.",
      "preview.card4_title": "Información en un solo lugar",
      "preview.card4_desc": "Los datos clave de cada inmueble reunidos en la app.",
      "preview.card5_title": "Guarda tus favoritos",
      "preview.card5_desc": "Mantén a mano las casas y departamentos que más te gustan.",
      "preview.card6_title": "Siguientes pasos sencillos",
      "preview.card6_desc": "Avanza con el siguiente paso respaldado por la app.",
      "preview.phone_welcome": "Bienvenido",
      "preview.phone_find": "Encuentra tu lugar",
      "preview.phone_search_text": "Buscar ubicación o propiedad",
      "preview.chip_all": "Todos",
      "preview.chip_houses": "Casas",
      "preview.chip_apartments": "Departamentos",
      "preview.featured": "Destacado",
      "preview.listing1_title": "Residencia con Alberca",
      "preview.listing1_pool": "Alberca",
      "preview.listing2_title": "Casa Familiar Moderna",
      "preview.listing2_meta": "3 hab &middot; 2 baños",
      "preview.note": "Vistas ilustrativas, no son pantallas reales de la app.",
      "hiw.eyebrow": "Cómo Funciona",
      "hiw.title": "Tres simples pasos.",
      "hiw.step1_label": "Paso 01",
      "hiw.step1_title": "Descarga la App",
      "hiw.step1_desc": "Obtén SpeddyProp en App Store o Google Play.",
      "hiw.step2_label": "Paso 02",
      "hiw.step2_title": "Explora Propiedades",
      "hiw.step2_desc": "Explora la información de propiedades disponibles en la app.",
      "hiw.step3_label": "Paso 03",
      "hiw.step3_title": "Da el Siguiente Paso",
      "hiw.step3_desc": "Continúa con el siguiente paso respaldado por la app.",
      "cta.eyebrow": "Descarga SpeddyProp",
      "cta.title": "Tu Próxima Búsqueda <em>Comienza Aquí.</em>",
      "cta.lead": "Descarga la app SpeddyProp y empieza a explorar hoy mismo.",
      "cta.item1_title": "Descubre Propiedades",
      "cta.item1_desc": "Explora propiedades disponibles en una app limpia y fácil de usar.",
      "cta.item2_title": "Explora Detalles",
      "cta.item2_desc": "Consulta la información clave de cada propiedad en un solo lugar.",
      "cta.item3_title": "Da el Siguiente Paso",
      "cta.item3_desc": "Continúa con el siguiente paso respaldado por la app.",
      "blog.eyebrow": "Del Blog",
      "blog.title": "Ideas para tu <em>próxima mudanza.</em>",
      "blog.view_all": "Ver todos los artículos",
      "blog.feat_tag": "Búsqueda de Hogar",
      "blog.feat_title": "Cómo comparar propiedades y elegir la que mejor se adapte a tu vida",
      "blog.feat_date": "12 Oct 2026",
      "blog.feat_time": "6 min de lectura",
      "blog.item1_tag": "Consejos de Mudanza",
      "blog.item1_title": "Una lista sencilla para mudarte a un nuevo hogar",
      "blog.item1_date": "04 Oct 2026",
      "blog.item1_time": "5 min de lectura",
      "blog.item2_tag": "Guías",
      "blog.item2_title": "Qué revisar al visitar una propiedad",
      "blog.item2_date": "28 Sep 2026",
      "blog.item2_time": "4 min de lectura",
      "blog.item3_tag": "Alquiler",
      "blog.item3_title": "Preguntas clave antes de firmar un contrato de arrendamiento",
      "blog.item3_date": "19 Sep 2026",
      "blog.item3_time": "5 min de lectura",
      "footer.desc": "SpeddyProp es una aplicación móvil inmobiliaria que te ayuda a buscar, conectar y mudarte a tu próxima propiedad.",
      "footer.explore": "Explorar",
      "footer.support": "Soporte",
      "footer.help": "Centro de Ayuda",
      "footer.contact_us": "Contáctanos",
      "footer.privacy": "Política de Privacidad",
      "footer.terms": "Términos del Servicio",
      "footer.get_in_touch": "Ponte en Contacto",
      "footer.location": "Santo Domingo, República Dominicana",
      "footer.rights": "Todos los derechos reservados.",
      "meta.title": "MOTOR DE METABÚSQUEDA INMOBILIARIA CON IA",
      "meta.description": "SpeddyProp es una aplicación móvil inmobiliaria que te ayuda a buscar, conectar y mudarte a tu próxima propiedad. Descárgala en App Store o Google Play.",
      "ui.back_to_top": "Volver arriba",
      "ui.social_media": "Redes sociales",
      "hero.thumb_1": "Mostrar diapositiva 1",
      "hero.thumb_2": "Mostrar diapositiva 2",
      "hero.thumb_3": "Mostrar diapositiva 3",
      "hiw_page.hero_title": "Tu camino inmobiliario <em>simplificado.</em>",
      "hiw_page.hero_lead": "Desde tu primera búsqueda hasta tu próxima mudanza, SpeddyProp mantiene cada paso claro, rápido y organizado en tu móvil.",
      "hiw_page.process_eyebrow": "Proceso Paso a Paso",
      "hiw_page.process_title": "Cinco pasos sencillos desde la descarga hasta la mudanza.",
      "hiw_page.process_lead": "Sigue un flujo móvil directo diseñado para eliminar dudas y mantener tus propiedades favoritas en un solo lugar.",
      "hiw_page.step3_title": "Descubre Detalles de la Propiedad",
      "hiw_page.step3_desc": "Consulta fotos, número de habitaciones y características clave de cada anuncio en una sola pantalla limpia.",
      "hiw_page.step4_title": "Compara Tus Opciones",
      "hiw_page.step4_desc": "Guarda tus casas y departamentos favoritos para evaluar lo que más importa lado a lado.",
      "hiw_page.effortless_eyebrow": "Por Qué Se Siente Sin Esfuerzo",
      "hiw_page.effortless_title": "Cómo SpeddyProp simplifica la búsqueda de propiedades.",
      "hiw_page.card1_title": "Diseño Consistente",
      "hiw_page.card1_desc": "Cada propiedad sigue una estructura uniforme para que nunca pierdas tiempo buscando datos básicos.",
      "hiw_page.card2_title": "Filtrado Rápido",
      "hiw_page.card2_desc": "Cambia entre Todos, Casas y Departamentos o busca una ubicación en segundos.",
      "hiw_page.card3_title": "Siempre Organizado",
      "hiw_page.card3_desc": "Ten tu lista de favoritos lista cada vez que visites vecindarios o compares opciones.",
      "hiw_page.app_eyebrow": "Interfaz de la App",
      "hiw_page.app_title": "Explora la experiencia móvil de SpeddyProp.",
      "hiw_page.app_lead": "Creada desde cero para navegar cómodamente con una sola mano en tu teléfono.",
      "hiw_page.app_check1": "Barra de búsqueda instantánea por ubicación o propiedad",
      "hiw_page.app_check2": "Filtros rápidos por categoría y tarjetas de propiedades destacadas",
      "hiw_page.app_check3": "Navegación inferior limpia para Inicio, Buscar, Favoritos y Perfil",
      "hiw_page.journey_eyebrow": "Tu Camino de Búsqueda",
      "hiw_page.journey_lead": "Desde tu primera búsqueda hasta la puerta de tu hogar: tres etapas fluidas diseñadas en torno a cómo buscas vivienda.",
      "hiw_page.j1_pill": "01 &middot; Busca",
      "hiw_page.j1_title": "Descubre Opciones",
      "hiw_page.j1_desc": "Explora casas y departamentos disponibles en tu vecindario objetivo con claridad instantánea.",
      "hiw_page.j1_meta": "Búsqueda por Vecindario",
      "hiw_page.j2_pill": "02 &middot; Conecta",
      "hiw_page.j2_title": "Compara y Guarda",
      "hiw_page.j2_desc": "Revisa detalles lado a lado y guarda los anuncios que se adapten a tu estilo de vida y presupuesto.",
      "hiw_page.j2_meta": "Lista Comparativa",
      "hiw_page.j3_pill": "03 &middot; Múdate",
      "hiw_page.j3_title": "Avanza con Confianza",
      "hiw_page.j3_desc": "Da el siguiente paso respaldado por la app con claridad, rapidez y total confianza.",
      "hiw_page.j3_meta": "Listo para Actuar",
      "hiw_page.faq_eyebrow": "Preguntas Frecuentes",
      "hiw_page.faq_title": "Todo sobre cómo empezar.",
      "hiw_page.faq_lead": "¿Necesitas más respuestas? Visita nuestro Centro de Ayuda o comunícate directamente con nuestro equipo.",
      "hiw_page.faq_cta": "Visitar Centro de Ayuda",
      "hiw_page.faq1_q": "¿Qué dispositivos son compatibles con SpeddyProp?",
      "hiw_page.faq1_a": "SpeddyProp está diseñada para teléfonos inteligentes iOS (App Store) y Android (Google Play).",
      "hiw_page.faq2_q": "¿Puedo guardar propiedades para compararlas después?",
      "hiw_page.faq2_a": "Sí. Puedes marcar propiedades como favoritas mientras navegas para volver fácilmente a tus mejores opciones.",
      "hiw_page.faq3_q": "¿Cómo cambio entre inglés y español?",
      "hiw_page.faq3_a": "Usa el selector EN / ES en la barra de navegación superior en cualquier página para cambiar tu preferencia de idioma.",
      "help_page.hero_title": "¿Cómo podemos <em>ayudarte?</em>",
      "help_page.hero_lead": "Busca preguntas frecuentes sobre el uso de SpeddyProp o comunícate con nuestro equipo de soporte.",
      "help_page.search_label": "Buscar temas de ayuda",
      "help_page.search_placeholder": "Buscar preguntas (ej. descargar, favoritos, idioma)...",
      "help_page.faq1_q": "¿Cómo descargo la aplicación móvil de SpeddyProp?",
      "help_page.faq1_a": "Puedes descargar SpeddyProp desde Apple App Store o Google Play usando los botones de descarga en nuestra página de inicio y pie de página.",
      "help_page.faq2_q": "¿Cómo busco y filtro propiedades?",
      "help_page.faq2_a": "Usa la barra de búsqueda dentro de la app para ingresar una ubicación o tipo de propiedad, y aplica filtros para encontrar casas o departamentos que coincidan con tus criterios.",
      "help_page.faq3_q": "¿Cómo puedo guardar mis propiedades favoritas?",
      "help_page.faq3_a": "Toca el ícono de corazón en cualquier tarjeta de propiedad para guardarla en tu lista de favoritos y comparar tus mejores opciones en cualquier momento.",
      "help_page.faq4_q": "¿SpeddyProp está disponible en inglés y español?",
      "help_page.faq4_a": "Sí. Puedes cambiar entre inglés (EN) y español (ES) en cualquier momento usando el selector de idioma en el encabezado superior.",
      "help_page.faq5_q": "¿Cómo contacto al soporte de SpeddyProp?",
      "help_page.faq5_a_prefix": "Visita nuestra página de",
      "help_page.faq5_a_mid": "o escríbenos directamente a",
      "help_page.empty_prefix": "No se encontraron preguntas coincidentes. Prueba otra palabra clave o",
      "help_page.empty_link": "contacta a nuestro equipo",
      "privacy_page.eyebrow": "Legal",
      "privacy_page.hero_title": "Política de <em>Privacidad</em>",
      "privacy_page.hero_lead": "Cómo SpeddyProp maneja las preferencias del sitio web, consultas y privacidad del usuario.",
      "privacy_page.h1": "1. Información que Recopilamos",
      "privacy_page.p1": "Cuando visitas nuestro sitio web o nos contactas, solo recopilamos la información que proporcionas voluntariamente —como tu nombre, correo electrónico y mensaje de consulta— junto con preferencias básicas del navegador como el idioma seleccionado (<code>speddy_lang</code> guardado localmente en tu navegador).",
      "privacy_page.h2": "2. Cómo Usamos la Información",
      "privacy_page.li1": "Para responder a solicitudes de soporte, comentarios o consultas comerciales.",
      "privacy_page.li2": "Para recordar tu preferencia de idioma elegida (inglés o español) en todas las páginas.",
      "privacy_page.li3": "Para mantener y mejorar la experiencia del sitio web y la aplicación móvil de SpeddyProp.",
      "privacy_page.h3": "3. Uso Compartido y Seguridad de Datos",
      "privacy_page.p3": "No vendemos tu información personal. El acceso a los detalles de tu consulta se limita a los miembros del equipo que atienden tu solicitud.",
      "privacy_page.h4": "4. Contacto",
      "privacy_page.p4_prefix": "Si tienes preguntas sobre privacidad, contáctanos en",
      "terms_page.hero_title": "Términos del <em>Servicio</em>",
      "terms_page.hero_lead": "Términos que rigen tu acceso al sitio web y la aplicación móvil de SpeddyProp.",
      "terms_page.h1": "1. Aceptación de los Términos",
      "terms_page.p1": "Al acceder al sitio web o la aplicación móvil de SpeddyProp, aceptas cumplir con estos Términos del Servicio y todas las leyes aplicables.",
      "terms_page.h2": "2. Uso del Servicio",
      "terms_page.p2": "SpeddyProp ofrece una experiencia de metabúsqueda inmobiliaria diseñada para ayudar a los usuarios a descubrir y comparar información de propiedades. Los detalles y la disponibilidad están sujetos a cambios.",
      "terms_page.h3": "3. Propiedad Intelectual",
      "terms_page.p3": "Toda la marca, logotipos, diseños de interfaz y contenido escrito de SpeddyProp en este sitio web pertenecen a SpeddyProp y no pueden reproducirse sin permiso.",
      "terms_page.h4": "4. Contacto",
      "terms_page.p4_prefix": "Si tienes preguntas sobre estos términos, comunícate a"
    }
  };

  let currentLang = "en"; // Default in English

  function setLanguage(lang, persist = true) {
    if (!TRANSLATIONS[lang]) lang = "en";
    currentLang = lang;
    document.documentElement.setAttribute("lang", lang);

    if (persist) {
      try {
        localStorage.setItem("speddy_lang", lang);
      } catch (e) {
        /* ignore localStorage quota/privacy errors */
      }
    }

    // Update switcher buttons
    const langBtns = $$(".lang-btn");
    langBtns.forEach((btn) => {
      const isSelected = btn.dataset.lang === lang;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
    });

    // Visual feedback for content transition
    document.body.classList.add("is-lang-switching");
    setTimeout(() => {
      document.body.classList.remove("is-lang-switching");
    }, 280);

    const dict = TRANSLATIONS[lang];

    // Text replacement for [data-i18n]
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // HTML replacement for [data-i18n-html]
    $$("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // Placeholder replacement for [data-i18n-placeholder]
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    // Update meta title and description (only on homepage so inner pages keep their own SEO metadata)
    const isHome = !document.body.dataset.page;
    if (isHome && dict["meta.title"]) document.title = dict["meta.title"];
    const metaDesc = $('meta[name="description"]');
    if (isHome && metaDesc && dict["meta.description"]) {
      metaDesc.setAttribute("content", dict["meta.description"]);
    }

    // Update back to top aria-label
    const backToTop = $("#backToTop");
    if (backToTop && dict["ui.back_to_top"]) {
      backToTop.setAttribute("aria-label", dict["ui.back_to_top"]);
    }

    // Update footer social aria-label
    const footerSocial = $(".footer-social");
    if (footerSocial && dict["ui.social_media"]) {
      footerSocial.setAttribute("aria-label", dict["ui.social_media"]);
    }

    // Update hero thumbnail aria-labels
    const thumbs = $$(".hero-thumb");
    thumbs.forEach((th, i) => {
      const thumbKey = `hero.thumb_${i + 1}`;
      if (dict[thumbKey]) th.setAttribute("aria-label", dict[thumbKey]);
    });

    // Update toggler aria-label if menu is present
    const menu = $("#mainMenu");
    const toggler = $(".navbar-toggler");
    if (toggler && menu) {
      const isOpen = menu.classList.contains("show");
      toggler.setAttribute(
        "aria-label",
        isOpen ? (dict["nav.menu_close"] || "Close navigation menu") : (dict["nav.menu_open"] || "Open navigation menu")
      );
    }

    // Refresh ScrollTrigger positions if layout changed
    if (hasScrollTrigger) {
      ScrollTrigger.refresh();
    }
  }

  function initLanguageSwitcher() {
    let initialLang = "en";
    try {
      const stored = localStorage.getItem("speddy_lang");
      if (stored === "en" || stored === "es") {
        initialLang = stored;
      }
    } catch (e) {
      initialLang = "en";
    }

    // Default in English (or stored preference)
    setLanguage(initialLang, false);
  }

  window.setSpeddyLanguage = setLanguage;

  /* ---------- Store buttons ---------- */
  function initStoreLinks() {
    const urls = { ios: APP_STORE_URL, android: PLAY_STORE_URL };
    const toast = $("#toastNote");
    let toastTimer;

    $$("[data-store]").forEach((link) => {
      const url = urls[link.dataset.store];
      if (url) {
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.setAttribute("aria-disabled", "true");
        link.addEventListener("click", (e) => {
          e.preventDefault();
          if (!toast) return;
          const msg = TRANSLATIONS[currentLang]["store.toast_coming_soon"] || "Store link coming soon.";
          toast.textContent = msg;
          toast.classList.add("is-visible");
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
        });
      }
    });
  }

  /* ---------- Navigation ---------- */
  function initNavigation() {
    const header = $("#siteHeader");
    if (!header) return;
    const menu = $("#mainMenu");
    const closeBtn = $("#menuClose");
    const toggler = $(".navbar-toggler");
    const links = $$(".site-header .nav-link");

    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Mobile menu: use Bootstrap Collapse, close via × button and after choosing a link
    if (menu && window.bootstrap) {
      const collapse = new bootstrap.Collapse(menu, { toggle: false });
      const hide = () => { if (menu.classList.contains("show")) collapse.hide(); };
      if (closeBtn) closeBtn.addEventListener("click", () => { hide(); if (toggler) toggler.focus(); });
      $$("a", menu).forEach((a) => a.addEventListener("click", hide));
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
      // Keep the toggler label in sync with menu state
      menu.addEventListener("shown.bs.collapse", () => {
        if (toggler) toggler.setAttribute("aria-label", TRANSLATIONS[currentLang]["nav.menu_close"] || "Close navigation menu");
      });
      menu.addEventListener("hidden.bs.collapse", () => {
        if (toggler) toggler.setAttribute("aria-label", TRANSLATIONS[currentLang]["nav.menu_open"] || "Open navigation menu");
      });
    }

    // Active link follows the section in view
    if ("IntersectionObserver" in window) {
      const map = new Map();
      links.forEach((a) => {
        const id = a.getAttribute("href");
        if (id && id.startsWith("#") && id.length > 1) {
          const sec = $(id);
          if (sec) map.set(sec, a);
        }
      });
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove("active"));
            const link = map.get(entry.target);
            if (link) link.classList.add("active");
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      map.forEach((_, sec) => io.observe(sec));
    }
  }

  /* ---------- Hero slider ---------- */
  function initHeroSlider() {
    const slides = $$(".hero-slide");
    const controls = $("#heroControls");
    const hero = $("#home");
    if (slides.length < 2 || !controls) return;

    controls.hidden = false;
    let current = 0;
    let busy = false;
    let timer = null;

    const dots = $$(".hero-thumb");
    dots.forEach((b, i) => b.addEventListener("click", () => { goTo(i); restartAutoplay(); }));

    const itemsOf = (slide) => $$('[data-hero="item"], [data-hero="phone"]', slide);

    function animateIn(slide) {
      if (!hasGsap || reduceMotion) return;
      const bgImg = $(".hero-media img", slide);
      gsap.fromTo(bgImg, { scale: 1.12 }, { scale: 1, duration: 6, ease: "power1.out", overwrite: true });
      gsap.fromTo(itemsOf(slide), { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.12, overwrite: true, clearProps: "transform" });
    }

    function goTo(next) {
      if (busy || next === current) return;
      next = (next + slides.length) % slides.length;
      const out = slides[current];
      const inn = slides[next];
      busy = true;

      const swap = () => {
        out.classList.remove("is-active");
        out.setAttribute("aria-hidden", "true");
        inn.classList.add("is-active");
        inn.removeAttribute("aria-hidden");
        dots[current].classList.remove("is-active");
        dots[next].classList.add("is-active");
        current = next;
      };

      if (!hasGsap || reduceMotion) {
        swap();
        busy = false;
        return;
      }

      // Outgoing content fades first, then the incoming slide takes over (no overlap)
      gsap.to(itemsOf(out), {
        y: -24, opacity: 0, duration: 0.4, ease: "power2.in", stagger: 0.04,
        onComplete: () => {
          swap();
          gsap.set(itemsOf(inn), { opacity: 0 });
          gsap.fromTo(inn, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.out", clearProps: "opacity" });
          animateIn(inn);
          // Reset outgoing items so they are ready next time round
          gsap.set(itemsOf(out), { clearProps: "all" });
          setTimeout(() => { busy = false; }, 700);
        }
      });
    }

    function startAutoplay() {
      if (reduceMotion) return;
      stopAutoplay();
      timer = setInterval(() => goTo(current + 1), SLIDER_AUTOPLAY_MS);
    }
    function stopAutoplay() { clearInterval(timer); timer = null; }
    function restartAutoplay() { startAutoplay(); }

    // Pause while the user interacts, or when the tab is hidden
    hero.addEventListener("mouseenter", stopAutoplay);
    hero.addEventListener("mouseleave", startAutoplay);
    hero.addEventListener("focusin", stopAutoplay);
    hero.addEventListener("focusout", startAutoplay);
    document.addEventListener("visibilitychange", () => (document.hidden ? stopAutoplay() : startAutoplay()));

    slides.forEach((s, i) => { if (i !== 0) s.setAttribute("aria-hidden", "true"); });
    animateIn(slides[0]);
    startAutoplay();
  }

  /* ---------- Scroll animations ---------- */
  function initScrollAnimations() {
    if (!hasScrollTrigger || reduceMotion) return;

    // Generic fade-up / fade-side reveals
    $$("[data-reveal]").forEach((el) => {
      const dir = el.dataset.reveal;
      const from = { opacity: 0, y: 36 };
      if (dir === "left") { from.x = -48; from.y = 0; }
      if (dir === "right") { from.x = 48; from.y = 0; }
      gsap.from(el, {
        ...from, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 85%", once: true }
      });
    });

    // Staggered feature cards
    const cards = $$("[data-feature]");
    if (cards.length) {
      gsap.from(cards, {
        opacity: 0, y: 44, duration: 0.8, ease: "power3.out", stagger: 0.12, clearProps: "transform,opacity",
        scrollTrigger: { trigger: cards[0], start: "top 85%", once: true }
      });
    }

    // Phone mockups
    const phones = $$("[data-phone]");
    if (phones.length) {
      gsap.from(phones, {
        opacity: 0, y: 70, duration: 1, ease: "power3.out", stagger: 0.15, clearProps: "opacity",
        scrollTrigger: { trigger: ".preview-phones", start: "top 85%", once: true }
      });
    }

    // Steps
    const steps = $$("[data-step]");
    if (steps.length) {
      gsap.from(steps, {
        opacity: 0, y: 40, duration: 0.8, ease: "power3.out", stagger: 0.15, clearProps: "transform,opacity",
        scrollTrigger: { trigger: steps[0], start: "top 85%", once: true }
      });
    }

    // About image: clip-path reveal
    const aboutImg = $(".about-media .main-img");
    if (aboutImg) {
      gsap.fromTo(aboutImg, { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power3.inOut", clearProps: "clipPath",
          scrollTrigger: { trigger: aboutImg, start: "top 85%", once: true }
        });
    }

    window.addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* ---------- Back to top ---------- */
  function initBackToTop() {
    const btn = $("#backToTop");
    if (!btn) return;
    const toggle = () => btn.classList.toggle("is-visible", window.scrollY > 600);
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Inner pages: Blog category filter ---------- */
  function initBlogFilters() {
    const pills = $$("[data-blog-filter]");
    const cards = $$("[data-blog-cat]");
    if (!pills.length || !cards.length) return;

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const cat = pill.dataset.blogFilter;
        pills.forEach((p) => p.classList.toggle("is-active", p === pill));
        cards.forEach((card) => {
          const match = cat === "all" || card.dataset.blogCat === cat;
          card.style.display = match ? "" : "none";
        });
        if (hasScrollTrigger) ScrollTrigger.refresh();
      });
    });
  }

  /* ---------- Inner pages: Help Centre search ---------- */
  function initHelpSearch() {
    const input = $("#helpSearch");
    const items = $$("[data-faq-item]");
    const emptyMsg = $("#helpEmpty");
    if (!input || !items.length) return;

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      let visibleCount = 0;
      items.forEach((item) => {
        const text = item.textContent.toLowerCase();
        const show = !q || text.includes(q);
        item.style.display = show ? "" : "none";
        if (show) visibleCount += 1;
      });
      if (emptyMsg) emptyMsg.hidden = visibleCount > 0;
    });
  }

  /* ---------- Inner pages: Contact form ---------- */
  function initContactForm() {
    const form = $("#contactForm");
    const toast = $("#toastNote");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }
      form.classList.remove("was-validated");
      form.reset();
      if (toast) {
        toast.textContent = currentLang === "es"
          ? "Gracias por tu mensaje. Te responderemos pronto."
          : "Thank you for your message. We will get back to you soon.";
        toast.classList.add("is-visible");
        setTimeout(() => toast.classList.remove("is-visible"), 3200);
      }
    });
  }

  /* ---------- Inner pages: Newsletter form ---------- */
  function initNewsletterForm() {
    const form = $("#newsletterForm");
    const toast = $("#toastNote");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }
      form.classList.remove("was-validated");
      form.reset();
      if (toast) {
        toast.textContent = currentLang === "es"
          ? "¡Suscripción confirmada! Revisa tu bandeja pronto."
          : "Subscribed! Look out for our next property guide.";
        toast.classList.add("is-visible");
        setTimeout(() => toast.classList.remove("is-visible"), 3000);
      }
    });
  }

  /* ---------- Inner pages: Blog pagination & share ---------- */
  function initBlogExtras() {
    const pageBtns = $$("[data-blog-page]");
    if (pageBtns.length) {
      pageBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          pageBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
          const target = $("#blogGridSection");
          if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        });
      });
    }

    const copyBtn = $("#copyArticleLink");
    const toast = $("#toastNote");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).catch(() => {});
        }
        if (toast) {
          toast.textContent = currentLang === "es" ? "Enlace copiado." : "Article link copied.";
          toast.classList.add("is-visible");
          setTimeout(() => toast.classList.remove("is-visible"), 2400);
        }
      });
    }
  }

  /* ---------- Misc ---------- */
  function initYear() {
    const y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  function runInit() {
    hasGsap = typeof window.gsap !== "undefined";
    hasScrollTrigger = hasGsap && typeof window.ScrollTrigger !== "undefined";
    if (hasScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);

    // Run global listeners (navbar, language switcher, year) only once after header is mounted
    if (document.body.dataset.spGlobalInit !== "1" && $("#siteHeader")) {
      document.body.dataset.spGlobalInit = "1";
      initLanguageSwitcher();
      initYear();
      initNavigation();
    } else if (typeof setLanguage === "function") {
      setLanguage(currentLang, false);
    }

    const mainEl = document.querySelector("main");
    const marker = (mainEl && mainEl.firstElementChild) || document.getElementById("home") || document.body;
    if (!marker || marker.dataset.spInit === "1") return;
    marker.dataset.spInit = "1";

    if (hasScrollTrigger) {
      window.ScrollTrigger.getAll().forEach((t) => t.kill());
    }

    initStoreLinks();
    initHeroSlider();
    initScrollAnimations();
    initBlogFilters();
    initHelpSearch();
    initNewsletterForm();
    initBlogExtras();
  }

  window.initSpeddyProp = runInit;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runInit);
  }
})();
