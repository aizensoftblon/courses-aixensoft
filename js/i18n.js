/**
 * EpoxyCraft Pro Academy - Complete Trilingual i18n Dictionary
 * Languages: English (en - Default), Spanish (es), French (fr)
 * Full client-side localization engine without page reload
 */

window.EPX_I18N = {
  currentLang: localStorage.getItem("epx_lang") || "en",

  translations: {
    en: {
      nav: {
        brand: "EpoxyCraft",
        badge: "Pro Academy",
        features: "Curriculum",
        tiers: "Pricing",
        proof: "Breakdown",
        vaultBtn: "Members Vault",
        language: "Language"
      },
      hero: {
        pill: "Professional Master Certification 2026",
        titleStart: "Master High-Ticket",
        titleHighlight: "Epoxy Resin Systems",
        titleEnd: "From Countertops to 3D Floors",
        subtitle: "The definitive hands-on training for contractors, artisans, and high-margin entrepreneurs across North America. Engineered with precise imperial formulations (sq ft, oz, gal) and commercial bidding frameworks.",
        ctaPricing: "Explore Professional Tiers",
        ctaFree: "Download Free Guide ($0)",
        stat1_val: "$120 / sq ft",
        stat1_lbl: "Avg. Commercial Revenue",
        stat2_val: "41 Masterclasses",
        stat2_lbl: "Ultra-HD Video Modules",
        stat3_val: "100% Client-Side",
        stat3_lbl: "Instant Vault Access"
      },
      leadMagnet: {
        tag: "Complimentary Contractor Resource",
        title: "Download \"7 Pro Tips for Epoxy Resin\"",
        desc: "Avoid costly curing failures, catastrophic amine blushing, and micro-bubbles. Master viscosity, pot life, and ambient moisture control before pouring your first square foot.",
        placeholder: "Enter your primary email address...",
        button: "Get Free PDF Instantly",
        guarantee: "Instant direct download. Zero spam. Stored securely on your device.",
        downloadReady: "Download started! Check your downloads or click below if not initiated.",
        downloadLink: "Click here to download PDF"
      },
      features: {
        tag: "Architectural Precision",
        title: "The 3 Pillars of Epoxy Dominance",
        subtitle: "Turn raw resin chemistry into six-figure architectural installations.",
        col1_title: "1. Advanced Chemical Mastery",
        col1_desc: "Eliminate yellowing, soft spots, and exothermic flash cures. Master precise 2:1 and 1:1 mix ratios by weight and volume, ambient humidity margins, and thermal acceleration.",
        col1_point1: "Temperature curves & exothermic control",
        col1_point2: "Moisture mitigation on green concrete",
        col1_point3: "Deep pour river table thermal dissipation",

        col2_title: "2. Artistic & Commercial Finishes",
        col2_desc: "From flawless Italian marble veining to hyper-realistic metallic 3D floor dimensions and zero-bubble crystal jewelry encapsulation.",
        col2_point1: "Metallic pigment dispersion & feathering",
        col2_point2: "Solvent-free UV-resistant topcoats",
        col2_point3: "Precision diamond-edge buffing & polish",

        col3_title: "3. Commercial Estimating & Bidding",
        col3_desc: "Step-by-step imperial cost calculations (gallons per square foot, pigment ounces per batch) and commercial bidding contracts that safeguard your profit margin.",
        col3_point1: "Spreadsheet estimating for 100 to 5,000+ sq ft",
        col3_point2: "Material waste factoring & contingency formulas",
        col3_point3: "Commercial warranty & client sign-off templates"
      },
      pricing: {
        tag: "Transparent Investment",
        title: "Select Your Professional Track",
        subtitle: "Lifetime access, no monthly subscriptions. Instant crypto verification or card checkout with instant vault unlock.",
        popularBadge: "BEST SELLER - 85% ENROLL HERE",
        currency: "$",
        usdSuffix: "USD",
        lifetime: "One-Time Payment / Lifetime Access",
        getStarted: "Enroll Now",
        tier2SelectTitle: "Choose your specialty track:",
        tier2OptionA: "17 Videos: Luxury Jewelry & River Tables",
        tier2OptionB: "24 Videos: Commercial & 3D Floors",
        
        t1_name: "Master Manuals & 24 Blueprints",
        t1_desc: "Foundational chemical manuals, essential tooling guides, and 24 high-yield project blueprints.",
        t1_f1: "Complete HD Video Collection: Commercial Project Ideas (EN / FR / ES)",
        t1_f2: "24 High-Profit Commercial Project Ideas",
        t1_f3: "Mix & Ratio Conversion Charts (Imperial & Metric)",
        t1_f4: "Quick-reference workshop lookup sheets",

        t2_name: "Specialist Certification Track",
        t2_desc: "Targeted specialization for artisans or floor installation contractors.",
        t2_f1: "Full Tier 1 Project Ideas HD Video Base (EN / FR / ES)",
        t2_f2: "17 Jewelry/Table Videos OR 24 3D Floor Videos",
        t2_f3: "Exact mixing times, curing & bubble control",
        t2_f4: "Professional finishes, pigments & 3D textures",

        t3_name: "All-Inclusive Professional Mastery",
        t3_desc: "The complete master curriculum covering every artistic and high-volume commercial discipline.",
        t3_f1: "All 41 HD Video Masterclasses (Both Tracks)",
        t3_f2: "Multi-Language Subtitles (EN / FR / ES) on All Videos",
        t3_f3: "High-Resolution Image Bank for 3D Floors (16 Categories)",
        t3_f4: "River table techniques, deep pour & mirror-gloss finish",
        t3_f5: "Immediate and lifetime access to all included materials",

        t4_name: "Elite Commercial Contractor Suite",
        t4_desc: "Full commercial re-sale authorization and enterprise quoting tools for established companies.",
        t4_f1: "Complete Mega Pack (All HD Videos + EN/FR/ES Subtitles + 3D Floors HD Bank)",
        t4_f2: "Commercial Workshop & Studio Usage License",
        t4_f3: "Master-grade finishing standards & high-end textures",
        t4_f4: "Reference guides in imperial and metric units (sq ft, oz, gal)",
        t4_f5: "Commercial catalog of high-margin designs & projects"
      },
      checkout: {
        modalTitle: "Complete Your Enrollment",
        selectedPlan: "Selected Track",
        secureNote: "100% Client-Side Cryptographic Checkout & SSL Gateways",
        close: "Close",
        tabA_title: "Credit / Debit Card (SSL)",
        tabA_subtitle: "Instant conversion to Polygon USDC",
        tabA_desc: "Pay securely with Visa, MasterCard or Amex via our verified SSL Gateway. Your payment is bridged on-chain automatically.",
        tabA_btn: "Proceed to Secure Card Checkout",
        tabA_confirmLabel: "Already paid? Enter Confirmation Reference:",
        tabA_confirmBtn: "Validate Card Access",

        tabB_title: "Direct Crypto (USDC / USDT)",
        tabB_subtitle: "Polygon Network (Ultra-Low Fees)",
        tabB_desc: "Send exact amount to our Polygon treasury. Our on-chain inspector verifies the receipt via Polygon RPC in real time.",
        tabB_walletLabel: "Polygon Wallet Address (USDC / USDT):",
        tabB_copy: "Copy",
        tabB_copied: "Copied!",
        tabB_txLabel: "Transaction Hash (TxHash):",
        tabB_txPlaceholder: "0x...",
        tabB_verifyBtn: "Verify On-Chain & Generate License",
        tabB_verifying: "Querying Polygon RPC...",

        tabC_title: "Airtm / Facebank (USD)",
        tabC_subtitle: "International Bank Transfer & Wallets",
        tabC_desc: "Send direct payment via Airtm cashier or Facebank USD wire. Instant access key delivered upon receipt confirmation.",
        tabC_airtmLabel: "Airtm Recipient Email:",
        tabC_facebankLabel: "Facebank International Bank Details:",
        tabC_reportBtn: "Submit Payment Proof via WhatsApp / Email",
        tabC_adminPrompt: "Administrator Key Terminal",
        tabC_adminPinPlaceholder: "Enter 4-Digit Admin PIN...",
        tabC_adminBuyerPlaceholder: "Buyer Email...",
        tabC_adminGenBtn: "Generate License Key",

        successTitle: "Payment Verified Successfully!",
        licenseReady: "Your unique Vault License Token has been minted:",
        copyLicense: "Copy Token",
        goToVault: "Access Members Vault Now"
      },
      vault: {
        title: "EpoxyCraft Members Vault",
        subtitle: "High-Security Anti-Cloning Educational Environment",
        loginTag: "Authentication",
        loginTitle: "Unlock Your Curriculum",
        loginDesc: "Enter your registered email and your unique license token (Format: EPX-T[1-4]-...).",
        emailPlaceholder: "Your registered email...",
        keyPlaceholder: "EPX-T3-XXXX-XXXX-XXXX",
        unlockBtn: "Authenticate & Enter Vault",
        logoutBtn: "Log Out",
        activeTierBadge: "Active License",
        licensedTo: "Licensed To",
        tabDocs: "Technical Manuals (PDF)",
        tabVideos: "Masterclass Videos",
        tabBank: "4K Asset Bank",
        tabTools: "Imperial Estimator",
        pdfViewerNotice: "Protected Viewer. Right-click, saving, and printing are strictly disabled with dynamic cryptographic watermarking.",
        selectPdf: "Select a Manual to View:",
        videoViewerNotice: "Stream protected masterclasses. Download restrictions applied.",
        selectVideo: "Select Masterclass Video:",
        lockedModule: "This module is not included in your current tier.",
        upgradeBtn: "Upgrade License",
        downloadBankBtn: "Download 4K Ultra-HD Showcase Library (4.8 GB Zip)",
        downloadToolsBtn: "Download Imperial Estimator Spreadsheets (.xlsx)",
        watermarkWarning: "Licensed Educational Copy • Unauthorized Distribution Prohibited"
      },
      errors: {
        invalidEmail: "Please provide a valid email address.",
        invalidTx: "Invalid Polygon Transaction Hash. Must start with 0x and be 66 characters long.",
        txNotFound: "Transaction not found on Polygon yet. Please wait a few seconds for block confirmation.",
        txFailed: "Transaction was reverted on Polygon blockchain.",
        wrongReceiver: "Transaction recipient does not match academy treasury wallet.",
        invalidAmount: "Transaction value does not match the selected tier price.",
        invalidKey: "Invalid License Token. Please check your purchase confirmation.",
        wrongPin: "Incorrect Administrator PIN."
      }
    },

    es: {
      nav: {
        brand: "EpoxyCraft",
        badge: "Pro Academy",
        features: "Plan de Estudio",
        tiers: "Precios",
        proof: "Desglose",
        vaultBtn: "Bóveda Miembros",
        language: "Idioma"
      },
      hero: {
        pill: "Certificación Profesional Master 2026",
        titleStart: "Domina el Negocio de",
        titleHighlight: "Resina Epóxica",
        titleEnd: "Desde Cubiertas hasta Pisos 3D",
        subtitle: "El entrenamiento definitivo y práctico para contratistas, artesanos y emprendedores en Norteamérica y Latinoamérica. Formulado con medidas imperiales (sq ft, oz, gal) y métricas comerciales.",
        ctaPricing: "Ver Niveles Profesionales",
        ctaFree: "Descargar Guía Gratis ($0)",
        stat1_val: "$120 / sq ft",
        stat1_lbl: "Ingreso Promedio Comercial",
        stat2_val: "41 Masterclasses",
        stat2_lbl: "Módulos de Video Ultra-HD",
        stat3_val: "100% en Navegador",
        stat3_lbl: "Acceso Instantáneo a Bóveda"
      },
      leadMagnet: {
        tag: "Recurso Exclusivo para Contratistas",
        title: "Descarga \"7 Pro Tips for Epoxy Resin\"",
        desc: "Evita errores costosos de secado, blushing por humedad y micro-burbujas. Domina viscosidad, tiempo de trabajo y control ambiental antes de vaciar tu primer pie cuadrado.",
        placeholder: "Ingresa tu correo electrónico principal...",
        button: "Obtener PDF Gratis al Instante",
        guarantee: "Descarga directa inmediata. Cero spam. Guardado seguro en tu dispositivo.",
        downloadReady: "¡Descarga iniciada! Revisa tus descargas o haz clic abajo si no comenzó.",
        downloadLink: "Clic aquí para descargar PDF"
      },
      features: {
        tag: "Precisión Arquitectónica",
        title: "Los 3 Pilares del Dominio del Epoxi",
        subtitle: "Convierte química de resina en instalaciones arquitectónicas de alto margen.",
        col1_title: "1. Química Avanzada de Polímeros",
        col1_desc: "Elimina amarillamiento, zonas blandas y reacciones exotérmicas descontroladas. Domina mezclas 2:1 y 1:1 por peso y volumen, tolerancias de humedad y aceleración térmica.",
        col1_point1: "Curvas térmicas y control exotérmico",
        col1_point2: "Mitigación de humedad en concreto fresco",
        col1_point3: "Disipación de calor en mesas de río profundas",

        col2_title: "2. Acabados Artísticos y Comerciales",
        col2_desc: "Desde veteados tipo mármol italiano hasta dimensiones metálicas hiperrealistas en pisos 3D y encapsulado de joyería de cristal sin burbujas.",
        col2_point1: "Dispersión de pigmentos metálicos y difuminado",
        col2_point2: "Capas de sellado UV libres de solventes",
        col2_point3: "Pulido y abrillantado grado diamante",

        col3_title: "3. Presupuestos y Cotizaciones Comerciales",
        col3_desc: "Cálculos paso a paso en unidades imperiales (galones por pie cuadrado, onzas de pigmento por lote) y contratos comerciales que blindan tu margen de ganancia.",
        col3_point1: "Hojas de cálculo para obras de 100 a 5,000+ sq ft",
        col3_point2: "Factores de merma y fórmulas de contingencia",
        col3_point3: "Garantías comerciales y actas de entrega"
      },
      pricing: {
        tag: "Inversión Transparente",
        title: "Selecciona tu Nivel Profesional",
        subtitle: "Acceso de por vida, sin suscripciones mensuales. Verificación cripto al instante o tarjeta con apertura inmediata de bóveda.",
        popularBadge: "MÁS VENDIDO - 85% ELIGE ESTE",
        currency: "$",
        usdSuffix: "USD",
        lifetime: "Pago Único / Acceso de por Vida",
        getStarted: "Inscribirme Ahora",
        tier2SelectTitle: "Selecciona tu especialidad:",
        tier2OptionA: "17 Videos: Joyería de Lujo y Mesas de Río",
        tier2OptionB: "24 Videos: Pisos Comerciales e Industriales 3D",
        
        t1_name: "Manuales Maestros + 24 Ideas de Trabajo",
        t1_desc: "Manuales químicos fundamentales, guías de herramientas y 24 proyectos comerciales de alta rentabilidad.",
        t1_f1: "Colección Completa de Videos HD: Ideas de Proyectos (Subtítulos EN / FR / ES)",
        t1_f2: "24 Ideas de Proyectos Comerciales Rentables",
        t1_f3: "Tablas de Mezclas y Conversiones (Imperial y Métrico)",
        t1_f4: "Hojas de referencia rápida para consulta en taller",

        t2_name: "Especialización Certificada",
        t2_desc: "Especialización enfocada para artesanos o contratistas de pisos continuos.",
        t2_f1: "Base completa Tier 1 de Videos HD de Ideas (EN / FR / ES)",
        t2_f2: "17 Videos Joyería/Mesas O 24 Videos Pisos 3D",
        t2_f3: "Tiempos exactos de mezcla, curado y control de burbujas",
        t2_f4: "Acabados profesionales, pigmentación y texturas 3D",

        t3_name: "Maestría Profesional Total (Todo Incluido)",
        t3_desc: "El plan maestro integral que cubre todas las ramas artísticas y comerciales de alto volumen.",
        t3_f1: "Todos los 41 Videos Masterclass HD (Ambas ramas)",
        t3_f2: "Subtítulos Multi-Idioma (EN / FR / ES) en Todos los Videos",
        t3_f3: "Banco de Imágenes en Alta Resolución para Pisos 3D (16 Categorías)",
        t3_f4: "Técnicas de mesas río, vertido profundo y brillo espejo",
        t3_f5: "Acceso inmediato y permanente a todo el material incluido",

        t4_name: "Suite Elite para Contratistas Comerciales",
        t4_desc: "Autorización comercial de reventa de servicios y herramientas empresariales de licitación.",
        t4_f1: "Mega Pack Completo (Todos los Videos HD + Subtítulos EN/FR/ES + Banco Pisos 3D HD)",
        t4_f2: "Licencia Comercial de Uso en Talleres y Estudios",
        t4_f3: "Estándares de acabado profesional y texturas de alto nivel",
        t4_f4: "Guías de referencia en unidades imperiales y métricas (sq ft, oz, gal)",
        t4_f5: "Catálogo comercial de diseños y proyectos de alto margen"
      },
      checkout: {
        modalTitle: "Finaliza tu Inscripción",
        selectedPlan: "Plan Seleccionado",
        secureNote: "Checkout 100% en el Navegador con Pasarelas SSL y Cripto",
        close: "Cerrar",
        tabA_title: "Tarjeta Débito / Crédito (SSL)",
        tabA_subtitle: "Conversión automática a Polygon USDC",
        tabA_desc: "Paga seguro con Visa, MasterCard o Amex mediante nuestra pasarela SSL verificada.",
        tabA_btn: "Ir a Pasarela Segura de Tarjeta",
        tabA_confirmLabel: "¿Ya pagaste? Ingresa Referencia de Pago:",
        tabA_confirmBtn: "Validar Acceso de Tarjeta",

        tabB_title: "Cripto Directo (USDC / USDT)",
        tabB_subtitle: "Red Polygon (Comisiones Mínimas < $0.02)",
        tabB_desc: "Envía el monto exacto a nuestra tesorería en Polygon. Nuestro verificador inspecciona la transacción on-chain en tiempo real.",
        tabB_walletLabel: "Dirección de Billetera Polygon (USDC / USDT):",
        tabB_copy: "Copiar",
        tabB_copied: "¡Copiado!",
        tabB_txLabel: "Hash de Transacción (TxHash):",
        tabB_txPlaceholder: "0x...",
        tabB_verifyBtn: "Verificar en Blockchain y Generar Llave",
        tabB_verifying: "Consultando Polygon RPC...",

        tabC_title: "Airtm / Facebank (USD)",
        tabC_subtitle: "Transferencia Bancaria Internacional y Billeteras",
        tabC_desc: "Envía pago directo vía Airtm o transferencia Facebank USD. Acceso emitido de inmediato tras confirmación.",
        tabC_airtmLabel: "Correo Receptor Airtm:",
        tabC_facebankLabel: "Datos Bancarios Facebank International:",
        tabC_reportBtn: "Enviar Comprobante por WhatsApp / Correo",
        tabC_adminPrompt: "Terminal de Administrador (Emisión de Llaves)",
        tabC_adminPinPlaceholder: "PIN de Administrador...",
        tabC_adminBuyerPlaceholder: "Correo del Comprador...",
        tabC_adminGenBtn: "Emitir Token de Licencia",

        successTitle: "¡Pago Verificado con Éxito!",
        licenseReady: "Tu Token de Licencia para la Bóveda ha sido generado:",
        copyLicense: "Copiar Token",
        goToVault: "Entrar a la Bóveda de Miembros"
      },
      vault: {
        title: "Bóveda de Miembros EpoxyCraft",
        subtitle: "Entorno Educativo de Alta Seguridad Anti-Clonación",
        loginTag: "Autenticación",
        loginTitle: "Desbloquea tu Currículum",
        loginDesc: "Ingresa tu correo registrado y tu token de licencia (Formato: EPX-T[1-4]-...).",
        emailPlaceholder: "Tu correo electrónico registrado...",
        keyPlaceholder: "EPX-T3-XXXX-XXXX-XXXX",
        unlockBtn: "Autenticar y Entrar a Bóveda",
        logoutBtn: "Cerrar Sesión",
        activeTierBadge: "Licencia Activa",
        licensedTo: "Asignado a",
        tabDocs: "Manuales Técnicos (PDF)",
        tabVideos: "Videos Masterclass",
        tabBank: "Banco de Contenido 4K",
        tabTools: "Calculadora Imperial",
        pdfViewerNotice: "Visor Protegido. Clic derecho, guardado e impresión desactivados con marca de agua dinámica en pantalla.",
        selectPdf: "Selecciona un Manual para Leer:",
        videoViewerNotice: "Reproducción protegida sin opción de descarga directa.",
        selectVideo: "Selecciona Video Masterclass:",
        lockedModule: "Este módulo no está incluido en tu nivel actual.",
        upgradeBtn: "Mejorar Licencia",
        downloadBankBtn: "Descargar Banco de Imágenes 4K (Zip 4.8 GB)",
        downloadToolsBtn: "Descargar Hojas de Presupuesto en Unidades Imperiales (.xlsx)",
        watermarkWarning: "Copia Educativa Licenciada • Prohibida su Distribución Comercial no Autorizada"
      },
      errors: {
        invalidEmail: "Por favor ingresa un correo electrónico válido.",
        invalidTx: "Hash de transacción inválido. Debe iniciar con 0x y tener 66 caracteres.",
        txNotFound: "Transacción no encontrada aún en Polygon. Espera unos segundos a la confirmación de bloque.",
        txFailed: "La transacción falló o fue revertida en la blockchain de Polygon.",
        wrongReceiver: "El destinatario de la transacción no coincide con la tesorería de la academia.",
        invalidAmount: "El monto transferido no coincide con el precio del nivel seleccionado.",
        invalidKey: "Token de Licencia inválido. Verifica tu código de confirmación.",
        wrongPin: "PIN de Administrador incorrecto."
      }
    },

    fr: {
      nav: {
        brand: "EpoxyCraft",
        badge: "Pro Academy",
        features: "Programme",
        tiers: "Tarifs",
        proof: "Structure",
        vaultBtn: "Espace Membres",
        language: "Langue"
      },
      hero: {
        pill: "Certification Professionnelle Master 2026",
        titleStart: "Maîtrisez les Systèmes",
        titleHighlight: "Résine Époxy Haut de Gamme",
        titleEnd: "Des Comptoirs aux Planchers 3D",
        subtitle: "La formation pratique de référence pour les entrepreneurs, artisans et installateurs en Amérique du Nord. Conçue avec des formulations impériales précises (pi², oz, gal) et des modèles de devis commerciaux.",
        ctaPricing: "Découvrir les Niveaux",
        ctaFree: "Télécharger Guide Gratuit (0 $)",
        stat1_val: "120 $ / pi²",
        stat1_lbl: "Revenu Commercial Moyen",
        stat2_val: "41 Masterclasses",
        stat2_lbl: "Modules Vidéo Ultra-HD",
        stat3_val: "100% Navigateur",
        stat3_lbl: "Accès Instantané au Vault"
      },
      leadMagnet: {
        tag: "Ressource Exclusive Entrepreneurs",
        title: "Téléchargez \"7 Pro Tips for Epoxy Resin\"",
        desc: "Évitez les défaillances de durcissement, le voile aminé et les microbulles. Maîtrisez la viscosité, le temps de manipulation et l'humidité avant de couler votre premier pied carré.",
        placeholder: "Entrez votre adresse courriel principale...",
        button: "Obtenir le PDF Immédiatement",
        guarantee: "Téléchargement direct instantané. Zéro pourriel. Stocké en toute sécurité sur votre appareil.",
        downloadReady: "Téléchargement lancé! Vérifiez vos téléchargements ou cliquez ci-dessous.",
        downloadLink: "Cliquez ici pour télécharger le PDF"
      },
      features: {
        tag: "Précision Architecturale",
        title: "Les 3 Piliers de la Maîtrise de l'Époxy",
        subtitle: "Transformez la chimie des polymères en réalisations architecturales à forte rentabilité.",
        col1_title: "1. Chimie Avancée des Polymères",
        col1_desc: "Éliminez le jaunissement, les zones molles et l'emballement thermique. Maîtrisez les ratios 2:1 et 1:1 au poids et au volume, les tolérances d'humidité et l'accélération thermique.",
        col1_point1: "Courbes thermiques et contrôle exothermique",
        col1_point2: "Atténuation de l'humidité sur béton neuf",
        col1_point3: "Dissipation thermique sur tables rivières profondes",

        col2_title: "2. Finitions Artistiques et Commerciales",
        col2_desc: "Du veinage marbre italien aux planchers 3D métalliques hyperréalistes et à l'encapsulation de bijoux sans bulles.",
        col2_point1: "Dispersion de pigments métalliques et dégradés",
        col2_point2: "Couches de finition résistantes aux UV sans solvant",
        col2_point3: "Polissage de précision au diamant",

        col3_title: "3. Estimation et Devis Commerciaux",
        col3_desc: "Calculs pas à pas en unités impériales (gallons par pied carré, onces de pigment) et contrats protégeant votre marge nette.",
        col3_point1: "Feuilles de calcul pour chantiers de 100 à 5 000+ pi²",
        col3_point2: "Facteurs de perte et formules de contingence",
        col3_point3: "Garanties commerciales et formulaires de réception"
      },
      pricing: {
        tag: "Investissement Transparent",
        title: "Choisissez Votre Niveau Professionnel",
        subtitle: "Accès à vie, aucun abonnement mensuel. Vérification crypto instantanée ou carte avec déverrouillage immédiat.",
        popularBadge: "MEILLEURE VENTE - 85% CHOISISSENT CECI",
        currency: "$",
        usdSuffix: "USD",
        lifetime: "Paiement Unique / Accès à Vie",
        getStarted: "S'inscrire Maintenant",
        tier2SelectTitle: "Sélectionnez votre spécialité:",
        tier2OptionA: "17 Vidéos: Bijoux de Luxe & Tables Rivière",
        tier2OptionB: "24 Vidéos: Planchers 3D & Industriels",
        
        t1_name: "Manuels Maîtres + 24 Projets Clés en Main",
        t1_desc: "Manuels chimiques fondamentaux, guides d'outillage et 24 plans de projets à fort rendement.",
        t1_f1: "Collection Complète de Vidéos HD : Idées de Projets (Sous-titres EN / FR / ES)",
        t1_f2: "24 Idées de Projets Commerciaux Rentables",
        t1_f3: "Tableaux de Ratios et Conversions (Impérial & Métrique)",
        t1_f4: "Fiches de référence rapide pour l'atelier",

        t2_name: "Spécialisation Certifiée",
        t2_desc: "Spécialisation ciblée pour artisans ou poseurs de planchers.",
        t2_f1: "Base complète Tier 1 Vidéos HD d'Idées (EN / FR / ES)",
        t2_f2: "17 Vidéos Bijoux/Tables OU 24 Vidéos Planchers 3D",
        t2_f3: "Temps exacts de mélange, durcissement et contrôle des bulles",
        t2_f4: "Finitions professionnelles, pigments et textures 3D",

        t3_name: "Maîtrise Professionnelle Complète (Tout Inclus)",
        t3_desc: "Le programme complet couvrant toutes les applications artistiques et commerciales à haut volume.",
        t3_f1: "Toutes les 41 Vidéos Masterclass HD (Les deux filières)",
        t3_f2: "Sous-titres Multi-Langues (EN / FR / ES) sur Toutes les Vidéos",
        t3_f3: "Banque d'Images Haute Résolution pour Planchers 3D (16 Catégories)",
        t3_f4: "Techniques de tables rivières, coulée profonde et finition miroir",
        t3_f5: "Accès immédiat et permanent à l'ensemble du matériel inclus",

        t4_name: "Suite Élite pour Entrepreneurs Commerciaux",
        t4_desc: "Autorisation commerciale de revente et outils de soumission d'entreprise pour professionnels établis.",
        t4_f1: "Méga Pack Complet (Toutes les Vidéos HD + Sous-titres EN/FR/ES + Banque Sols 3D HD)",
        t4_f2: "Licence Commerciale d'Utilisation en Ateliers et Studios",
        t4_f3: "Normes de finition professionnelle et textures haut de gamme",
        t4_f4: "Guides de référence en unités impériales et métriques (pi², oz, gal)",
        t4_f5: "Catalogue commercial de designs et projets à forte rentabilité"
      },
      checkout: {
        modalTitle: "Finalisez Votre Inscription",
        selectedPlan: "Niveau Choisi",
        secureNote: "Checkout 100% Côté Client avec Passerelles Sécurisées SSL et Crypto",
        close: "Fermer",
        tabA_title: "Carte de Crédit / Débit (SSL)",
        tabA_subtitle: "Conversion instantanée en USDC Polygon",
        tabA_desc: "Payez en toute sécurité par Visa, MasterCard ou Amex via notre passerelle SSL vérifiée.",
        tabA_btn: "Accéder au Paiement Carte Sécurisé",
        tabA_confirmLabel: "Paiement effectué? Entrez la Référence:",
        tabA_confirmBtn: "Valider l'Accès Carte",

        tabB_title: "Crypto Direct (USDC / USDT)",
        tabB_subtitle: "Réseau Polygon (Frais ultra-faibles < 0,02 $)",
        tabB_desc: "Envoyez le montant exact à notre trésorerie Polygon. Notre inspecteur vérifie la transaction on-chain en temps réel.",
        tabB_walletLabel: "Adresse de portefeuille Polygon (USDC / USDT):",
        tabB_copy: "Copier",
        tabB_copied: "Copié!",
        tabB_txLabel: "Hash de Transaction (TxHash):",
        tabB_txPlaceholder: "0x...",
        tabB_verifyBtn: "Vérifier sur la Blockchain & Obtenir la Clé",
        tabB_verifying: "Interrogation de Polygon RPC...",

        tabC_title: "Airtm / Facebank (USD)",
        tabC_subtitle: "Virement Bancaire International et Portefeuilles",
        tabC_desc: "Envoyez votre paiement direct via Airtm ou virement bancaire USD Facebank. Accès émis sur confirmation.",
        tabC_airtmLabel: "Courriel Destinataire Airtm:",
        tabC_facebankLabel: "Coordonnées Bancaires Facebank International:",
        tabC_reportBtn: "Soumettre Preuve de Paiement (WhatsApp / Courriel)",
        tabC_adminPrompt: "Terminal Administrateur (Génération de Clés)",
        tabC_adminPinPlaceholder: "NIP Administrateur...",
        tabC_adminBuyerPlaceholder: "Courriel de l'Acheteur...",
        tabC_adminGenBtn: "Émettre Token de Licence",

        successTitle: "Paiement Validé avec Succès!",
        licenseReady: "Votre Clé de Licence Membre a été générée:",
        copyLicense: "Copier la Clé",
        goToVault: "Accéder à l'Espace Membres"
      },
      vault: {
        title: "Espace Membres EpoxyCraft",
        subtitle: "Environnement d'Apprentissage Sécurisé Anti-Copie",
        loginTag: "Authentification",
        loginTitle: "Déverrouillez Votre Formation",
        loginDesc: "Entrez votre courriel enregistré et votre clé de licence (Format: EPX-T[1-4]-...).",
        emailPlaceholder: "Votre courriel d'inscription...",
        keyPlaceholder: "EPX-T3-XXXX-XXXX-XXXX",
        unlockBtn: "S'authentifier et Accéder au Vault",
        logoutBtn: "Déconnexion",
        activeTierBadge: "Licence Active",
        licensedTo: "Attribué à",
        tabDocs: "Manuels Techniques (PDF)",
        tabVideos: "Vidéos Masterclass",
        tabBank: "Banque d'Actifs 4K",
        tabTools: "Calculateur Impérial",
        pdfViewerNotice: "Lecteur Protégé. Clic droit, enregistrement et impression désactivés avec filigrane dynamique personnalisé.",
        selectPdf: "Sélectionnez un Manuel à Consulter:",
        videoViewerNotice: "Diffusion sécurisée des masterclasses sans téléchargement direct.",
        selectVideo: "Sélectionnez une Vidéo:",
        lockedModule: "Ce module n'est pas inclus dans votre niveau actuel.",
        upgradeBtn: "Améliorer ma Licence",
        downloadBankBtn: "Télécharger la Banque de Photos 4K (Zip 4,8 Go)",
        downloadToolsBtn: "Télécharger les Feuilles de Devis Impériales (.xlsx)",
        watermarkWarning: "Copie Éducative Sous Licence • Distribution Non Autorisée Interdite"
      },
      errors: {
        invalidEmail: "Veuillez fournir une adresse courriel valide.",
        invalidTx: "Hash de transaction Polygon invalide. Doit commencer par 0x et comporter 66 caractères.",
        txNotFound: "Transaction introuvable sur Polygon. Veuillez attendre la confirmation du bloc.",
        txFailed: "La transaction a échoué ou a été annulée sur Polygon.",
        wrongReceiver: "Le destinataire ne correspond pas à l'adresse de l'académie.",
        invalidAmount: "Le montant ne correspond pas au prix du niveau sélectionné.",
        invalidKey: "Clé de Licence invalide. Veuillez vérifier votre code d'accès.",
        wrongPin: "NIP Administrateur incorrect."
      }
    }
  },

  get(path) {
    const lang = this.currentLang;
    const keys = path.split(".");
    let val = this.translations[lang];
    for (const key of keys) {
      if (!val || val[key] === undefined) {
        // Fallback to English
        let fallbackVal = this.translations.en;
        for (const fbKey of keys) {
          if (!fallbackVal || fallbackVal[fbKey] === undefined) return path;
          fallbackVal = fallbackVal[fbKey];
        }
        return fallbackVal;
      }
      val = val[key];
    }
    return val;
  },

  setLanguage(lang) {
    if (!["en", "es", "fr"].includes(lang)) return;
    this.currentLang = lang;
    localStorage.setItem("epx_lang", lang);
    this.apply();
    // Dispatch event so dynamic elements update
    window.dispatchEvent(new CustomEvent("epx:languageChanged", { detail: { lang } }));
  },

  apply() {
    document.documentElement.lang = this.currentLang;
    
    // Replace text in elements with data-i18n
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(el => {
      const key = el.getAttribute("data-i18n");
      const text = this.get(key);
      if (text) {
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          el.placeholder = text;
        } else {
          el.innerHTML = text;
        }
      }
    });

    // Replace placeholders with data-i18n-placeholder
    const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    placeholders.forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      const text = this.get(key);
      if (text) {
        el.placeholder = text;
      }
    });

    // Update active state in language selectors
    document.querySelectorAll(".epx-lang-btn").forEach(btn => {
      const btnLang = btn.getAttribute("data-lang");
      if (btnLang === this.currentLang) {
        btn.classList.add("text-amber-400", "font-bold", "border-amber-400/50", "bg-amber-400/10");
        btn.classList.remove("text-slate-400", "border-transparent");
      } else {
        btn.classList.remove("text-amber-400", "font-bold", "border-amber-400/50", "bg-amber-400/10");
        btn.classList.add("text-slate-400", "border-transparent");
      }
    });
  }
};

// Auto-run on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  window.EPX_I18N.apply();
  
  // Attach click listener to any language selector button
  document.querySelectorAll(".epx-lang-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const lang = btn.getAttribute("data-lang");
      window.EPX_I18N.setLanguage(lang);
    });
  });
});
