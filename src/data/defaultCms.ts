import type {
  CmsDensityOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const JGS_GOOGLE_PROFILE_URL = 'https://share.google/FWTGWCkgbspkKQq5i';
export const JGS_FACEBOOK_URL =
  'https://www.facebook.com/profile.php?id=100063609995523';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: '7.0.0',
  updatedAt: '2026-12-30T18:00:00.000Z',
  theme: {
    primaryColor: '#2D9332',
    primaryDarkColor: '#217125',
    accentColor: '#41AD49',
    lightGreenColor: '#7CE07E',
    darkSurfaceColor: '#181918',
    darkCardColor: '#222422',
  },
  business: {
    businessName: 'Jupiter Ground Service LLC',
    shortName: 'Jupiter Ground Service',
    brandMonogram: 'JGS',
    ownerName: 'Stylianos Soteriou',
    assistantName: 'Amanda',
    primaryKeyword: {
      en: 'Forestry Mulching. Land Clearing. Grading Done Right.',
      es: 'Limpieza Forestal. Terrenos y Nivelación Bien Hechos.',
    },
    cityState: '13760 156th St N, Jupiter, FL 33478',
    serviceArea:
      'Jupiter, Palm Beach Gardens, Tequesta, Loxahatchee, Juno Beach, West Palm Beach, Wellington, Stuart, Hobe Sound, Palm Beach County & Martin County, FL',
    serviceCities: [
      'Jupiter',
      'Palm Beach Gardens',
      'Tequesta',
      'Loxahatchee',
      'Juno Beach',
      'North Palm Beach',
      'West Palm Beach',
      'Wellington',
      'Stuart',
      'Hobe Sound',
      'Palm Beach County',
      'Martin County',
    ],
    phone: '(561) 339-9015',
    phoneHref: 'tel:+15613399015',
    email: '',
    operatingHours: {
      en: 'Mon–Sat · 8:00 AM – 6:00 PM',
      es: 'Lun–Sáb · 8:00 AM – 6:00 PM',
    },
    googleRating: 5.0,
    googleReviewCount: 48,
    googleRatingLabel: {
      en: 'Est. 2012 · Licensed & Insured · 5.0★',
      es: 'Est. 2012 · Licenciados y Asegurados · 5.0★',
    },
    logoUrl: '/assets/jgs/logo.png',
    heroImageUrl: '/assets/jgs/hero.jpg',
    assistantAvatarUrl: '/assets/jgs/amanda-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 400,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 de Acre',
        subtitleEn: 'Yard clearing, fence line & brush cleanup',
        subtitleEs: 'Limpieza de patio, cercas y maleza',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Residential lot mulching, invasive vines & leveling',
        subtitleEs: 'Triturado residencial, maleza invasiva y nivelación',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full acreage forestry mulching, grading & site prep',
        subtitleEs: 'Triturado forestal completo, nivelación y preparación',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Jupiter Farms / Acreage tracts, trails & driveway base',
        subtitleEs: 'Fincas en Jupiter Farms / Acreage, caminos y accesos',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres (Bulk)',
        labelEs: '5+ Acres (Descuento)',
        subtitleEn: 'Ranch, pasture & commercial acreage · 12% savings',
        subtitleEs: 'Ranchos, potreros y lotes comerciales · 12% ahorro',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Understory Mulching',
        labelEs: 'Maleza Ligera y Sotobosque',
        descriptionEn: 'Saw palmetto, tall grass, perimeter fence lines & light undergrowth.',
        descriptionEs: 'Palmitos, pasto alto, limpieza de linderos y sotobosque ligero.',
        fixedRates: {
          '0.25': [550, 850],
          '0.50': [900, 1400],
          '1.00': [1450, 2100],
          '2.00': [2650, 3650],
        },
        perAcreRange: [1250, 1750],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Standard Forestry Mulching & Clearing',
        labelEs: 'Triturado Forestal y Despeje Medio',
        descriptionEn: 'Brazilian peppertree, dense brush, saplings & selective clearing.',
        descriptionEs: 'Pimienta brasileña, maleza densa, arbustos y despeje selectivo.',
        fixedRates: {
          '0.25': [900, 1500],
          '0.50': [1450, 2250],
          '1.00': [2250, 3200],
          '2.00': [4100, 5600],
        },
        perAcreRange: [1850, 2550],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Land Clearing, Grading & Site Prep',
        labelEs: 'Despeje Pesado, Nivelación y Obra',
        descriptionEn: 'Overgrown acreage, thick invasives, pad compaction & finish grading.',
        descriptionEs: 'Terrenos cerrados, invasivas gruesas, compactación y nivelación final.',
        fixedRates: {
          '0.25': [1450, 2250],
          '0.50': [2250, 3300],
          '1.00': [3200, 4600],
          '2.00': [5800, 7900],
        },
        perAcreRange: [2600, 3600],
      },
    ],
    addons: [
      {
        id: 'finish-grading',
        icon: 'shovel',
        price: 650,
        labelEn: 'Finish Grading & Pad Leveling',
        labelEs: 'Nivelación Final y Base de Construcción',
        descriptionEn: 'Laser-level yard grading, swale drainage & seed/sod prep.',
        descriptionEs: 'Nivelación fina para drenaje, patios y preparación de grama.',
      },
      {
        id: 'driveway-scrape',
        icon: 'truck',
        price: 550,
        labelEn: 'Driveway Building, Grading & Re-Surfacing',
        labelEs: 'Construcción y Reacondicionamiento de Accesos',
        descriptionEn: 'Scraping, crown leveling & shell-rock or gravel driveway restoration.',
        descriptionEs: 'Raspado, nivelado y restauración de entradas con grava o piedra.',
      },
      {
        id: 'fence-line-clear',
        icon: 'wrench',
        price: 450,
        labelEn: 'Fence Line & Trail Clearing',
        labelEs: 'Limpieza de Linderos y Senderos',
        descriptionEn: 'Clear encroaching trees, vines & brush cleanly along property lines.',
        descriptionEs: 'Despeje de árboles, enredaderas y maleza a lo largo de cercas.',
      },
      {
        id: 'debris-demolition',
        icon: 'disc',
        price: 750,
        labelEn: 'Light Demolition & Vegetative Debris Mulching',
        labelEs: 'Demolición Ligera y Triturado de Escombros',
        descriptionEn: 'Shed/outbuilding tear-down or chipping storm slash without haul fees.',
        descriptionEs: 'Retiro de cobertizos/estructuras o triturado de ramas sin acarreo.',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Est. 2012 · Licensed & Insured · Jupiter & Palm Beach County, FL',
        es: 'Desde 2012 · Licenciados y Asegurados · Jupiter y Palm Beach County, FL',
      },
      licensedLabel: {
        en: 'Land Management · Licensed & Insured · Jupiter, FL',
        es: 'Manejo de Terrenos · Licenciados y Asegurados · Jupiter, FL',
      },
      spanishBadge: {
        en: 'Est. 2012 · Free Quotes',
        es: 'Est. 2012 · Presupuesto Gratis',
      },
      subheadline: {
        en: 'Serving Jupiter, Jupiter Farms, Palm Beach Gardens, Loxahatchee, and the Treasure Coast since 2012. High-performance forestry mulching, land clearing, Brazilian peppertree removal, finish grading, driveway restoration, fence line clearing, demolition, and storm cleanup.',
        es: 'Sirviendo a Jupiter, Jupiter Farms, Palm Beach Gardens, Loxahatchee y Palm Beach County desde 2012. Triturado forestal, limpieza de terrenos, erradicación de especies invasivas, nivelación final, accesos, linderos, demolición ligera y limpieza tras tormentas.',
      },
      ctaEstimate: {
        en: 'Instant Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Now',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Cobertura',
      },
      formTitle: {
        en: 'Request Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Residential acreage & commercial sites. Share your property details with Stylianos & the Jupiter Ground Service crew for prompt, honest pricing.',
        es: 'Lotes residenciales, fincas y comercios. Comparte los datos de tu propiedad con Stylianos y nuestro equipo para recibir un presupuesto rápido y justo.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Transparent Pricing · Always Free Estimates',
        es: 'Estimador Transparente · Presupuesto Gratis',
      },
      title: {
        en: 'Instant Land Clearing & Mulching Estimator',
        es: 'Calcula Tu Proyecto al Instante',
      },
      subtitle: {
        en: 'Enter any property size, pick your vegetation density, and add finish grading, driveway work, fence line clearing, or light demolition. 12% savings apply at 5+ acres.',
        es: 'Ingresa el tamaño de tu terreno, elige la densidad y agrega nivelación final, entradas, limpieza de cercas o demolición ligera. 12% de ahorro desde 5 acres.',
      },
      bulkDiscountBadge: {
        en: '12% Volume Discount Applied (5+ Acres)',
        es: '12% de Descuento por Volumen Aplicado',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures include equipment mobilization. Final pricing is confirmed free on site based on brush thickness, invasive canopy, slope, and access.',
        es: 'Los montos son estimados preliminares e incluyen movilización. El precio final se confirma gratis en sitio según densidad vegetal, invasivas, drenaje y acceso.',
      },
      lockFormTitle: {
        en: 'Lock Estimate & Book Free On-Site Quote',
        es: 'Fija Tu Estimado y Agenda Visita Gratis',
      },
      lockFormSubtitle: {
        en: 'Send your acreage specs directly to Jupiter Ground Service LLC.',
        es: 'Envía las especificaciones de tu terreno a Jupiter Ground Service LLC.',
      },
    },
    calendar: {
      kicker: {
        en: 'Live Walk-Through Calendar · Mon–Sat Availability',
        es: 'Agenda en Vivo · Disponibilidad Lun–Sáb',
      },
      title: {
        en: 'Schedule Your Free On-Site Walk-Through',
        es: 'Agenda Tu Visita Gratuita de Evaluación',
      },
      subtitle: {
        en: 'Pick an open Monday–Saturday window so Stylianos and our crew can inspect your property, discuss selective tree preservation, and give an accurate quote.',
        es: 'Elige una ventana disponible de lunes a sábado para que Stylianos y nuestro equipo evalúen tu propiedad, árboles a conservar y alcances reales.',
      },
    },
    services: {
      kicker: {
        en: 'Modern Skid-Steer & Forestry Mulching Fleet · Est. 2012',
        es: 'Maquinaria Moderna de Triturado Forestal y Nivelación · Est. 2012',
      },
      title: {
        en: 'Comprehensive Land Management Services',
        es: 'Servicios Integrales de Manejo de Terrenos',
      },
      subtitle: {
        en: 'Eco-friendly clearing and precision earthwork tailored for Florida homes, equestrian acreage, HOA perimeters, and commercial lots across Palm Beach & Martin Counties.',
        es: 'Limpieza ecológica y movimiento de tierras de precisión para hogares en Florida, fincas ecuestres, linderos y lotes comerciales en Palm Beach y Martin County.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Field Photography · 12 Verified Projects',
        es: 'Fotografía Real en Campo · 12 Proyectos Verificados',
      },
      title: {
        en: 'Real Results Across Jupiter & Palm Beach County',
        es: 'Trabajos Reales en Jupiter y Palm Beach County',
      },
      subtitle: {
        en: 'Authentic before-and-after jobsite results by Jupiter Ground Service LLC—featuring forestry mulching, brush cutting, building pad prep, driveway resurfacing, fence lines, and storm cleanup.',
        es: 'Resultados reales documentados por Jupiter Ground Service LLC: triturado forestal, corte de maleza pesada, preparación de terrenos, entradas de grava, linderos y limpieza de tormentas.',
      },
    },
    reviews: {
      kicker: {
        en: 'Verified Client Feedback · Est. 2012',
        es: 'Opiniones Verificadas de Clientes · Est. 2012',
      },
      title: {
        en: 'Trusted by Jupiter Homeowners & Builders',
        es: 'Respaldados por Propietarios en Jupiter y Palm Beach',
      },
      subtitle: {
        en: 'Read what local South Florida landowners say about working with Stylianos and Jupiter Ground Service LLC on Google and Facebook.',
        es: 'Conoce la experiencia de clientes reales en Jupiter y el sur de Florida con Stylianos y Jupiter Ground Service LLC en Google y Facebook.',
      },
      leaveReviewNote: {
        en: 'Read More Reviews & Connect on Google and Facebook',
        es: 'Lee Más Reseñas y Conecta en Google y Facebook',
      },
    },
    faq: {
      kicker: {
        en: 'Clear Answers · Free Estimates Always',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Frequently Asked Questions',
        es: 'Dudas Comunes Sobre Nuestro Servicio',
      },
      subtitle: {
        en: 'Practical answers about forestry mulching vs. traditional clearing, Brazilian peppertree control, grading, driveways, hourly vs. fixed quotes, and service coverage.',
        es: 'Respuestas claras sobre triturado forestal, erradicación de especies invasivas, nivelación, entradas, trabajo por hora o proyecto y zonas de atención.',
      },
    },
    footer: {
      tagline: {
        en: 'Eco-friendly forestry mulching, land clearing, Brazilian peppertree removal, site prep, demolition, grading, driveways, fence lines & storm cleanup serving Jupiter & Palm Beach County since 2012.',
        es: 'Triturado forestal ecológico, limpieza de lotes, control de invasivas, preparación de obra, demolición, nivelación, accesos, linderos y limpieza tras tormentas en Jupiter y Palm Beach County desde 2012.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        'Hi! I’m Amanda with Jupiter Ground Service LLC. Ask me about forestry mulching, land clearing, grading, driveways, fence lines, or storm cleanup—or book your free walk-through!',
      welcomeEs:
        '¡Hola! Soy Amanda de Jupiter Ground Service LLC. Pregúntame sobre triturado forestal, limpieza de terrenos, nivelación, accesos, linderos o tormentas—¡o agenda tu visita gratis!',
      extraInstructions:
        'Jupiter Ground Service LLC (JGS) is a full-service land management company established in 2012, licensed and insured, operating under owner/operator Stylianos Soteriou. Base address: 13760 156th St N, Jupiter, FL 33478. Phone: (561) 339-9015. Hours: Monday – Saturday, 8:00 AM – 6:00 PM (closed Sunday). Service Area: Jupiter, Jupiter Farms, Palm Beach Gardens, Tequesta, Loxahatchee, The Acreage, Juno Beach, North Palm Beach, West Palm Beach, Wellington, Stuart, Hobe Sound, Palm Beach County, and Martin County, FL. Core Services: (1) Forestry Mulching & Debris Mulching (turning unwanted brush, palmetto, saplings, and Brazilian peppertree into nutrient-rich topsoil mulch without burn piles or heavy haul-off costs), (2) Land Clearing & Invasive Species Removal (clearing overgrown residential & commercial lots while preserving desired mature hardwoods/pines), (3) Site Preparation & Light Demolition (pad clearing/leveling/compaction for homes, barns, sheds, garages, plus teardown/removal of old sheds, barns, and driveways), (4) Finish Grading & Driveway Services (yard leveling for turf/seed, building, refacing, scraping/re-rocking driveways), (5) Fence Line Clearing & Heavy-Duty Brush Cutting (reclaiming overgrown fence perimeters, pastures, hunting trails, and firebreaks), (6) Storm Cleanup (post-hurricane/storm fallen tree clearing, blocked driveway/road clearing, and vegetative debris mulching). Hourly & per-project options available; free no-obligation estimates. Verified Profiles: Google Business (https://share.google/FWTGWCkgbspkKQq5i) and Facebook (https://www.facebook.com/profile.php?id=100063609995523). CRITICAL: NEVER mention, quote, or link to any old/existing external website domain.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Forestry Mulching & Debris Mulching',
      titleEs: 'Triturado Forestal y Degradación de Maleza',
      summaryEn:
        'Single-machine cutting, grinding, and clearing that converts brush, palmettos, saplings, and storm slash directly into a protective layer of organic mulch—preserving soil structure with zero burn piles or costly haul-away fees.',
      summaryEs:
        'Corte y triturado con maquinaria especializada que convierte maleza, palmitos y restos vegetales en mulch nutritivo sin quemas ni altos costos de acarreo.',
      highlightsEn: [
        'Preserves desired specimen oaks & native pines',
        'Stops erosion & enriches Florida sandy topsoil',
        'Eliminates heavy haul-off & dump tipping fees',
      ],
      highlightsEs: [
        'Conserva robles y pinos seleccionados',
        'Controla erosión y enriquece el suelo de Florida',
        'Evita costos extra de camiones y vertederos',
      ],
    },
    {
      id: 'land-clearing',
      number: '02',
      icon: 'layers',
      titleEn: 'Land Clearing & Invasive Species Removal',
      titleEs: 'Limpieza de Lotes y Control de Invasivas',
      summaryEn:
        'Complete reclamation of overgrown acreage, residential parcels, and commercial lots—targeting aggressive Florida invasives like Brazilian peppertree, melaleuca, and tangled vines while lowering wildfire fuel loads.',
      summaryEs:
        'Recuperación completa de terrenos y fincas cubiertas, erradicando invasivas agresivas como pimienta brasileña, melaleuca y enredaderas para reducir riesgo de incendios.',
      highlightsEn: [
        'Targeted removal of Brazilian peppertree & exotic brush',
        'Selective clearing tailored to homesteads & ranches',
        'Reduces snake, tick & wildfire hazards around homes',
      ],
      highlightsEs: [
        'Retiro efectivo de pimienta brasileña y exóticas',
        'Despeje selectivo para quintas y ranchos',
        'Reduce plagas y peligro de incendios cerca del hogar',
      ],
    },
    {
      id: 'site-preparation',
      number: '03',
      icon: 'shovel',
      titleEn: 'Site Preparation & Light Demolition',
      titleEs: 'Preparación de Obra y Demolición Ligera',
      summaryEn:
        'Clean pad preparation for new homes, barns, detached garages, workshops, and sheds—including vegetation removal, leveling, and compaction—plus efficient tear-down and haul-off of unwanted old structures.',
      summaryEs: [
        'Preparación limpia para casas, establos, garajes y cobertizos con limpieza, nivelación y compactación, además de demolición y retiro de estructuras viejas.',
      ][0],
      highlightsEn: [
        'House, barn, garage & outbuilding pad preparation',
        'Safe teardown of sheds, barns, fences & old concrete',
        'Clean rough & compacted subgrade ready for builders',
      ],
      highlightsEs: [
        'Terrazas listas para vivienda, establo o garaje',
        'Demolición segura de cobertizos y cercas viejas',
        'Subrasante limpia y lista para construcción',
      ],
    },
    {
      id: 'grading-driveways',
      number: '04',
      icon: 'truck',
      titleEn: 'Finish Grading & Driveway Services',
      titleEs: 'Nivelación Final y Construcción de Accesos',
      summaryEn:
        'Precision grading to solve standing water, prepare flat yards for sod or seed, and build, widen, scrape, or resurface shell-rock and gravel driveways across Jupiter Farms and Palm Beach acreage.',
      summaryEs:
        'Nivelación de precisión para corregir encharcamientos, preparar jardines para césped y construir, ampliar o nivelar entradas de grava y piedra.',
      highlightsEn: [
        'Smooth finish grading for sod installation & drainage',
        'New gravel/rock driveway installation & crown shaping',
        'Pothole scraping, rebuffing & fill dirt spreading',
      ],
      highlightsEs: [
        'Acabado fino listo para grama y drenaje pluvial',
        'Entradas nuevas de grava y piedra compactada',
        'Raspado de baches y nivelación de rellenos',
      ],
    },
    {
      id: 'fence-line-clearing',
      number: '05',
      icon: 'wheat',
      titleEn: 'Fence Line Clearing & Brush Cutting',
      titleEs: 'Limpieza de Linderos y Corte Pesado',
      summaryEn:
        'Fast, clean clearing of encroaching trees, shrubs, and vines along property boundaries and existing fences, paired with heavy-duty rotary brush cutting for pastures, trails, and perimeter access.',
      summaryEs:
        'Limpieza precisa de árboles y enredaderas sobre cercas y linderos, junto con corte rotativo de alta resistencia para potreros, caminos y senderos.',
      highlightsEn: [
        'Protects fence posts & wire during boundary clearing',
        'Prepares clean lanes for new wood, vinyl or wire fencing',
        'Opens nature trails, hunting paths & perimeter firebreaks',
      ],
      highlightsEs: [
        'Protege postes y malla durante el despeje del borde',
        'Deja franjas limpias para instalar cercas nuevas',
        'Abre senderos ecuestres, accesos y cortafuegos',
      ],
    },
    {
      id: 'storm-cleanup',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Storm Cleanup & Fallen Limb Recovery',
      titleEs: 'Limpieza de Tormentas y Árboles Caídos',
      summaryEn:
        'Rapid response after Florida storms and hurricanes to cut and clear uprooted trees, reopen blocked private roads and driveways, and mulch tangled vegetative storm debris cleanly on site.',
      summaryEs:
        'Respuesta rápida tras tormentas y huracanes en Florida para retirar árboles caídos, reabrir caminos y entradas bloqueadas y triturar escombros vegetales.',
      highlightsEn: [
        'Fast reopening of blocked driveways & access gates',
        'Downed tree clearing & heavy limb stacking/mulching',
        'Reliable local crew ready across Palm Beach County',
      ],
      highlightsEs: [
        'Reapertura rápida de accesos y portones bloqueados',
        'Despeje de troncos caídos y triturado en sitio',
        'Equipo local confiable en todo Palm Beach County',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'jgs-forestry-mulching-01',
      url: '/assets/jgs/01.jpg',
      titleEn: 'Acreage Forestry Mulching — Selective Pine Preservation',
      titleEs: 'Triturado Forestal — Conservación Selectiva de Pinos',
      locationEn: 'Jupiter Farms, FL',
      locationEs: 'Jupiter Farms, FL',
      captionEn:
        'Overgrown acreage transformed into a clean, park-like Florida homestead while preserving healthy native pines and natural ground cover.',
      captionEs:
        'Lote cubierto de maleza transformado en un espacio limpio y transitable, preservando pinos nativos sanos y cobertura orgánica.',
    },
    {
      id: 'jgs-forestry-mulching-02',
      url: '/assets/jgs/02.jpg',
      titleEn: 'Mulched Lot Perimeter & Gate Opening',
      titleEs: 'Perímetro Triturado y Apertura de Portón',
      locationEn: 'Jupiter, FL',
      locationEs: 'Jupiter, FL',
      captionEn:
        'Uniform forestry mulching right up to the property line and farm gate, turning dense underbrush into neat topsoil mulch.',
      captionEs:
        'Triturado uniforme hasta el lindero y portón de acceso, convirtiendo matorrales densos en suelo limpio y estable.',
    },
    {
      id: 'jgs-land-clearing-03',
      url: '/assets/jgs/03.jpg',
      titleEn: 'Residential Lot Clearing & Invasive Removal',
      titleEs: 'Limpieza de Lote Residencial y Especies Invasivas',
      locationEn: 'Palm Beach Gardens, FL',
      locationEs: 'Palm Beach Gardens, FL',
      captionEn:
        'Heavy tangled brush and invasive Brazilian peppertree cleared cleanly to open full visibility across the parcel.',
      captionEs:
        'Retiro completo de matorral denso y pimienta brasileña invasiva para recuperar todo el frente y fondo del lote.',
    },
    {
      id: 'jgs-site-prep-pad-04',
      url: '/assets/jgs/04.jpg',
      titleEn: 'Cleared & Level Building Pad Site Prep',
      titleEs: 'Preparación de Lote y Terraza Nivelada',
      locationEn: 'Loxahatchee / Acreage, FL',
      locationEs: 'Loxahatchee / Acreage, FL',
      captionEn:
        'Vegetation stripped, roots dressed, and subgrade leveled flat—ready for structural layout, outbuilding, or concrete pad work.',
      captionEs:
        'Vegetación retirada y subrasante nivelada lista para cimentación, cobertizo, establo o proyecto residencial.',
    },
    {
      id: 'jgs-brush-cutter-05',
      url: '/assets/jgs/05.jpg',
      titleEn: 'Heavy-Duty Brush Cutting & Pasture Reclaim',
      titleEs: 'Corte Rotativo Pesado y Recuperación de Potrero',
      locationEn: 'Jupiter, FL',
      locationEs: 'Jupiter, FL',
      captionEn:
        'High-capacity rotary brush cutting restoring tall overgrown pasture and rural acreage cleanly in a single pass.',
      captionEs:
        'Desbroce rotativo de alta potencia devolviendo la amplitud y limpieza a pastizales y lotes rurales invadidos.',
    },
    {
      id: 'jgs-grading-swale-06',
      url: '/assets/jgs/06.jpg',
      titleEn: 'Land Leveling & Drainage Slope Grading',
      titleEs: 'Nivelación del Terreno y Pendiente de Drenaje',
      locationEn: 'Palm Beach County, FL',
      locationEs: 'Palm Beach County, FL',
      captionEn:
        'Precision skid-steer grading smoothing uneven soil, ruts, and low pockets for proper stormwater runoff.',
      captionEs:
        'Nivelación precisa con minicargadora eliminando hundimientos y baches para dirigir correctamente el agua de lluvia.',
    },
    {
      id: 'jgs-finish-grade-07',
      url: '/assets/jgs/07.jpg',
      titleEn: 'Finish Grading Ready for Fresh Florida Sod',
      titleEs: 'Nivelación Fina Lista Para Césped Nuevo',
      locationEn: 'Jupiter, FL',
      locationEs: 'Jupiter, FL',
      captionEn:
        'Clean, fine-raked earth grade smoothed right around structures and driveways in preparation for turf or seed.',
      captionEs:
        'Acabado fino y uniforme alrededor de la vivienda y accesos, preparado para instalar rollos de grama o semilla.',
    },
    {
      id: 'jgs-driveway-resurface-08',
      url: '/assets/jgs/08.jpg',
      titleEn: 'Rock & Gravel Side Driveway Construction',
      titleEs: 'Construcción y Nivelado de Acceso Lateral',
      locationEn: 'Jupiter, FL',
      locationEs: 'Jupiter, FL',
      captionEn:
        'Side yard driveway built and finish-graded with crisp alignment along the residence and cleared fence boundary.',
      captionEs:
        'Acceso vehicular lateral construido y compactado con pendiente limpia junto a la casa y la cerca perimetral.',
    },
    {
      id: 'jgs-fence-line-09',
      url: '/assets/jgs/09.jpg',
      titleEn: 'Fence Line Clearing & Boundary Recovery',
      titleEs: 'Despeje de Cerca Perimetral y Lindero',
      locationEn: 'Tequesta / Jupiter, FL',
      locationEs: 'Tequesta / Jupiter, FL',
      captionEn:
        'Overgrown limbs, vines, and woody scrub cleared flush along the fence line without damaging posts or wire.',
      captionEs:
        'Eliminación limpia de ramas, bejucos y arbustos sobre la línea de cerca sin maltratar postes ni alambrado.',
    },
    {
      id: 'jgs-demolition-10',
      url: '/assets/jgs/10.jpg',
      titleEn: 'Light Demolition & Lot Restoration',
      titleEs: 'Demolición Ligera y Limpieza Total del Área',
      locationEn: 'Palm Beach County, FL',
      locationEs: 'Palm Beach County, FL',
      captionEn:
        'Old dilapidated outbuilding torn down, debris removed cleanly, and site dressed flat ready for new yard use.',
      captionEs:
        'Estructura deteriorada demolida y retirada por completo, dejando el suelo limpio, plano y listo para aprovecharse.',
    },
    {
      id: 'jgs-storm-cleanup-11',
      url: '/assets/jgs/11.jpg',
      titleEn: 'Post-Storm Fallen Tree & Debris Clearing',
      titleEs: 'Limpieza de Árboles Caídos Post-Tormenta',
      locationEn: 'Jupiter, FL',
      locationEs: 'Jupiter, FL',
      captionEn:
        'Rapid storm-response clearing removing downed trees, heavy limbs, and windstorm blockage from residential properties.',
      captionEs:
        'Atención rápida tras vientos fuertes retirando árboles derribados y ramas pesadas para liberar viviendas y caminos.',
    },
    {
      id: 'jgs-debris-mulching-12',
      url: '/assets/jgs/12.jpg',
      titleEn: 'Vegetative Brush & Slash Pile Mulching',
      titleEs: 'Triturado de Pilas de Ramas y Residuos Vegetales',
      locationEn: 'Martin County / Jupiter, FL',
      locationEs: 'Martin County / Jupiter, FL',
      captionEn:
        'Bulky brush stacks processed on site into flat organic mulch—clearing the ground cleanly without burning or haul trucks.',
      captionEs:
        'Pilas voluminosas de ramas procesadas en sitio en mulch parejo y limpio, sin necesidad de quemas ni volquetes.',
    },
  ],
  // 6 verified client reviews published on Jupiter Ground Service LLC's homepage / Google / Facebook (sin fecha)
  reviews: [
    {
      id: 'rev-dan-thayer',
      author: 'Dan Thayer',
      locationEn: 'Jupiter, FL',
      locationEs: 'Jupiter, FL',
      serviceEn: 'Land Clearing & Grading',
      serviceEs: 'Limpieza y Nivelación',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Great job at a fair rate. Showed up on time and stayed till it was perfect. I’d recommend him to anyone. He comes from a long line of Greek builders!',
      textEs:
        'Excelente trabajo a una tarifa justa. Llegó puntual y se quedó hasta dejarlo perfecto. Lo recomendaría a cualquiera. ¡Viene de una gran familia de constructores griegos!',
    },
    {
      id: 'rev-chris-tavormina',
      author: 'Chris Tavormina',
      locationEn: 'Palm Beach County, FL',
      locationEs: 'Palm Beach County, FL',
      serviceEn: 'Site Preparation',
      serviceEs: 'Preparación de Terreno',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Very Professional, Safe, and Experienced Equipment Operator. Jupiter Ground Service consistently exceeds my expectations on all jobs big or small.',
      textEs:
        'Operador de maquinaria muy profesional, seguro y con gran experiencia. Jupiter Ground Service supera mis expectativas en todo trabajo, grande o pequeño.',
    },
    {
      id: 'rev-monique-creative',
      author: 'Monique Creative',
      locationEn: 'Jupiter, FL',
      locationEs: 'Jupiter, FL',
      serviceEn: 'Skid-Steer & Land Clearing',
      serviceEs: 'Maquinaria y Despeje',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'GREAT SERVICE!!! New and fast skid-steer (Bobcat machine). Honest, quick and reliable. A job extremely well done!! I would recommend Jupiter Ground Service to anyone!!',
      textEs:
        '¡¡EXCELENTE SERVICIO!! Minicargadora (Bobcat) nueva y rápida. Honestos, ágiles y confiables. ¡¡Un trabajo sumamente bien hecho!! Recomendaría a Jupiter Ground Service a cualquiera.',
    },
    {
      id: 'rev-monica-kay',
      author: 'Monica Kay',
      locationEn: 'Jupiter, FL',
      locationEs: 'Jupiter, FL',
      serviceEn: 'Land Management',
      serviceEs: 'Manejo de Terrenos',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn: 'Absolutely amazing service! Great work at extremely fair prices.',
      textEs: '¡Un servicio absolutamente increíble! Excelente trabajo a precios sumamente justos.',
    },
    {
      id: 'rev-peter-hauge',
      author: 'Peter Hauge',
      locationEn: 'Jupiter Farms / Acreage, FL',
      locationEs: 'Jupiter Farms / Acreage, FL',
      serviceEn: 'Clearing & Finish Grading',
      serviceEs: 'Despeje y Nivelación',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Really happy with Stylianos at Jupiter Ground Service! Our last bobcat guy left the job before it was complete and Stylianos came to save the day! We had a good portion of our yard cleared, fill dirt brought in and he transformed our yard from a mess to something very presentable! I’m also really happy that he works hourly so we can do a bit at a time as we’re ready. He even took care of garbage and other things on the property left from the prior guys – definitely went above and beyond what we were expecting. Thanks Stylianos!',
      textEs:
        '¡Muy satisfecho con Stylianos en Jupiter Ground Service! Nuestro operador anterior dejó el trabajo sin terminar y Stylianos vino a rescatarnos. Despejó buena parte del patio, trajo tierra de relleno y transformó un desastre en un terreno impecable. Me encantó también que trabaje por hora para ir avanzando por etapas. Incluso recogió basura que dejaron los anteriores—superó por completo nuestras expectativas. ¡Gracias Stylianos!',
    },
    {
      id: 'rev-jupiter-client',
      author: 'Verified Jupiter Homeowner',
      locationEn: 'Jupiter, FL',
      locationEs: 'Jupiter, FL',
      serviceEn: 'Heavy Land Clearing',
      serviceEs: 'Limpieza Pesada',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        '+1 on Jupiter Ground Service. We had another crew at our house and when it got a little tough, they gave up and left. Jupiter Ground Service came in and finished the job (all the hard parts) and then did some extra work to make it look nice. Great work- fast & honest!',
      textEs:
        '+1 para Jupiter Ground Service. Tuvimos otra cuadrilla en casa y cuando el trabajo se puso difícil se rindieron y se fueron. Jupiter Ground Service llegó, terminó toda la parte pesada e hizo trabajo extra para dejar todo impecable. ¡Excelente labor, rápida y honesta!',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      questionEn: 'Why choose forestry mulching instead of traditional bulldozing and hauling?',
      questionEs: '¿Por qué elegir triturado forestal en lugar de empuje y acarreo tradicional?',
      answerEn:
        'Forestry mulching clears brush, palmetto, and small trees with a single specialized machine and leaves behind a natural bed of organic mulch. That protects sandy Florida soil from erosion, suppresses rapid weed regrowth, preserves desired mature oaks/pines, and eliminates expensive dump-truck hauling and burn permits.',
      answerEs:
        'El triturado forestal despeja maleza, palmito y árboles pequeños con una sola máquina dejando una capa natural de mulch orgánico. Esto evita erosión en suelos arenosos de Florida, frena rebrotes rápidos, protege robles o pinos deseados y ahorra costosos camiones de volteo.',
    },
    {
      id: 'faq-2',
      questionEn: 'Can you remove Brazilian peppertree and dense invasive Florida brush?',
      questionEs: '¿Eliminan la pimienta brasileña (Brazilian peppertree) y maleza invasiva?',
      answerEn:
        'Yes. Reclaiming properties choked by Brazilian peppertree (Florida Holly), tangled vines, overgrown shrubs, and wildfire fuel brush is one of our core specialties across Jupiter Farms, Loxahatchee, and Palm Beach County.',
      answerEs:
        'Sí. Recuperar lotes invadidos por pimienta brasileña, enredaderas densas y matorral inflamable es una de nuestras especialidades principales en Jupiter Farms, Loxahatchee y Palm Beach County.',
    },
    {
      id: 'faq-3',
      questionEn: 'Which areas in South Florida do you serve?',
      questionEs: '¿Qué áreas del sur de Florida cubren?',
      answerEn:
        'Based at 13760 156th St N in Jupiter, FL 33478, Jupiter Ground Service LLC serves Jupiter, Jupiter Farms, Palm Beach Gardens, Tequesta, Loxahatchee, The Acreage, Juno Beach, West Palm Beach, Wellington, Stuart, Hobe Sound, and surrounding Palm Beach & Martin Counties.',
      answerEs:
        'Con base en 13760 156th St N, Jupiter, FL 33478, atendemos Jupiter, Jupiter Farms, Palm Beach Gardens, Tequesta, Loxahatchee, The Acreage, Juno Beach, West Palm Beach, Wellington, Stuart, Hobe Sound y todo Palm Beach y Martin County.',
    },
    {
      id: 'faq-4',
      questionEn: 'Do you handle grading, driveways, light demolition, and fence line clearing?',
      questionEs: '¿Realizan nivelación, entradas, demolición ligera y limpieza de cercas?',
      answerEn:
        'Yes—in addition to forestry mulching and lot clearing, we perform finish grading for sod and drainage, build or scrape gravel/shell-rock driveways, clear overgrown fence lines cleanly, tear down old sheds/barns, and respond quickly for storm cleanup.',
      answerEs:
        'Sí. Además de triturado forestal y despeje, realizamos nivelación fina para grama y drenaje, construcción o raspado de accesos de grava, limpieza de linderos sin dañar cercas, demolición de cobertizos y limpieza post-tormenta.',
    },
    {
      id: 'faq-5',
      questionEn: 'What are your hours and how do I get a free estimate?',
      questionEs: '¿Cuál es su horario y cómo obtengo un estimado gratis?',
      answerEn:
        'We operate Monday through Saturday from 8:00 AM to 6:00 PM. Call (561) 339-9015 directly, chat with Amanda our virtual assistant, or pick an open Mon–Sat walk-through slot on our calendar for a free, no-obligation on-site estimate.',
      answerEs:
        'Atendemos de lunes a sábado de 8:00 AM a 6:00 PM. Llámanos al (561) 339-9015, habla con nuestra asistente virtual Amanda o agenda una visita gratuita en el calendario de arriba.',
    },
    {
      id: 'faq-6',
      questionEn: 'Do you offer both project quotes and flexible hourly skid-steer work?',
      questionEs: '¿Ofrecen cotizaciones por proyecto completo y también servicio por hora?',
      answerEn:
        'Yes! Depending on your parcel and budget, Stylianos provides transparent fixed-scope project quotes or straightforward hourly skid-steer/clearing rates so landowners can tackle acreage phases at their own pace.',
      answerEs:
        '¡Sí! Según tu proyecto y presupuesto, Stylianos ofrece presupuestos cerrados por obra completa o tarifa clara por hora para avanzar tu terreno por etapas.',
    },
  ],
};

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    if (!lot.isFivePlus && lot.pricingMode === 'fixed' && density.fixedRates[lot.id]) {
      anchors.push({
        acres: lot.acres,
        range: density.fixedRates[lot.id],
      });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  if (anchors.length === 0) {
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((safeAcres * density.perAcreRange[0]) / 25) * 25
    );
    const max = Math.max(min, Math.round((safeAcres * density.perAcreRange[1]) / 25) * 25);
    return [min, max];
  }

  for (const anchor of anchors) {
    if (Math.abs(safeAcres - anchor.acres) < 0.001) {
      return [anchor.range[0], anchor.range[1]];
    }
  }

  if (safeAcres < anchors[0].acres) {
    const ratio = safeAcres / anchors[0].acres;
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((anchors[0].range[0] * ratio) / 25) * 25
    );
    const max = Math.max(
      min,
      Math.round((anchors[0].range[1] * ratio) / 25) * 25
    );
    return [min, max];
  }

  const lastAnchor = anchors[anchors.length - 1];
  if (safeAcres <= lastAnchor.acres) {
    for (let i = 0; i < anchors.length - 1; i++) {
      const low = anchors[i];
      const high = anchors[i + 1];
      if (safeAcres >= low.acres && safeAcres <= high.acres) {
        const t = (safeAcres - low.acres) / Math.max(0.001, high.acres - low.acres);
        const min = Math.round((low.range[0] + t * (high.range[0] - low.range[0])) / 25) * 25;
        const max = Math.round((low.range[1] + t * (high.range[1] - low.range[1])) / 25) * 25;
        return [Math.max(pricing.minimumMobilizationFee, min), Math.max(min, max)];
      }
    }
  }

  const extraAcres = safeAcres - lastAnchor.acres;
  const minRaw = lastAnchor.range[0] + extraAcres * density.perAcreRange[0];
  const maxRaw = lastAnchor.range[1] + extraAcres * density.perAcreRange[1];
  const minRounded = Math.max(
    pricing.minimumMobilizationFee,
    Math.round(minRaw / 25) * 25
  );
  const maxRounded = Math.max(minRounded, Math.round(maxRaw / 25) * 25);
  return [minRounded, maxRounded];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));
  const density =
    pricing.densities.find((d) => d.id === densityId) ?? pricing.densities[0];

  const [baseMin, baseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const hasBulkDiscount = safeAcres >= 5 - 0.001;

  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = addonIds.reduce((sum, id) => {
    const found = pricing.addons.find((item) => item.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: hasBulkDiscount,
    isPerAcreRate: safeAcres >= 5 - 0.001,
    perAcreRange: density.perAcreRange,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const matchedLot = pricing.lotSizes.find((l) => l.id === lotSizeId);
  return calculateCustomAcreageEstimate(
    pricing,
    matchedLot?.acres ?? 1,
    densityId,
    addonIds
  );
}

export function createStarterTemplateCms(): SiteCmsData {
  const base = structuredClone(defaultSiteCms);
  base.updatedAt = new Date().toISOString();
  base.business.businessName = 'Your Land & Clearing Co.';
  base.business.shortName = 'Your Land Co.';
  base.business.brandMonogram = 'YLC';
  base.business.ownerName = 'Owner Name';
  base.business.assistantName = 'Amanda';
  base.business.cityState = 'Your City, FL';
  base.business.serviceArea = 'Your County & Surrounding Florida';
  base.business.serviceCities = ['Your City', 'Nearby Town', 'County Area'];
  base.business.phone = '(555) 000-0000';
  base.business.phoneHref = 'tel:+15550000000';
  base.business.email = '';
  base.business.logoUrl = '';
  base.business.heroImageUrl = '';
  base.business.assistantAvatarUrl = '';
  return base;
}
