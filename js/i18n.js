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
        stat2_val: "60 Masterclasses",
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
        getStarted: "PAY NOW",
        
        t1_name: "Project Ideas & Foundations",
        t1_desc: "19 HD Videos of profitable commercial project ideas, multi-language subtitles & mixing charts.",
        t1_f1: "19 HD Videos: Profitable Project Ideas & Foundations",
        t1_f2: "Multi-Language Subtitles (EN / FR / ES)",
        t1_f3: "Mix & Ratio Conversion Charts (Imperial & Metric)",
        t1_f4: "Lifetime Streaming & Download Access",

        t2_name: "3D Floors HD Design Bank",
        t2_desc: "High-resolution 3D floor image bank (16 categories) plus 19 HD project idea videos.",
        t2_f1: "3D Floors HD Design Bank (16 Categories)",
        t2_f2: "19 HD Videos: Profitable Project Ideas & Foundations",
        t2_f3: "Multi-Language Subtitles (EN / FR / ES)",
        t2_f4: "Lifetime Asset & Video Access",

        t3_name: "Complete Jewelry & River Tables Course",
        t3_desc: "17 HD Masterclass videos on luxury resin jewelry and live-edge river tables, plus 19 HD idea videos.",
        t3_f1: "17 HD Masterclass Videos: Luxury Jewelry & River Tables",
        t3_f2: "19 HD Videos: Profitable Project Ideas & Foundations",
        t3_f3: "Multi-Language Subtitles (EN / FR / ES) on All Videos",
        t3_f4: "River table techniques, deep pour & mirror-gloss finish",
        t3_f5: "Immediate and lifetime access to all included materials",

        t4_name: "Complete 3D Epoxy Floors Course",
        t4_desc: "24 HD Masterclass videos on 3D epoxy floors, 19 HD idea videos, and the 16-category HD Design Bank.",
        t4_f1: "24 HD Masterclass Videos: 3D Epoxy Floors",
        t4_f3: "19 HD Videos: Profitable Project Ideas & Foundations",
        t4_f4: "3D Floors HD Design Bank (16 Categories)",
        t4_f5: "Multi-Language Subtitles (EN / FR / ES)"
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
        stat2_val: "60 Masterclasses",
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
        getStarted: "PAGAR",
        
        t1_name: "Ideas de Proyectos y Fundamentos",
        t1_desc: "19 Videos HD de ideas de proyectos rentables, subtítulos multi-idioma y tablas de mezcla.",
        t1_f1: "19 Videos HD: Ideas de Proyectos Rentables y Fundamentos",
        t1_f2: "Subtítulos Multi-Idioma (EN / FR / ES)",
        t1_f3: "Tablas de Mezclas y Conversiones (Imperial y Métrico)",
        t1_f4: "Acceso de por vida en streaming y descarga",

        t2_name: "Banco de Diseño HD Pisos 3D",
        t2_desc: "Banco de imágenes en alta resolución para pisos 3D (16 categorías) más los 19 videos HD de ideas.",
        t2_f1: "Banco de Imágenes HD para Pisos 3D (16 Categorías)",
        t2_f2: "19 Videos HD: Ideas de Proyectos Rentables y Fundamentos",
        t2_f3: "Subtítulos Multi-Idioma (EN / FR / ES)",
        t2_f4: "Acceso permanente a todos los recursos y videos",

        t3_name: "Curso Completo de Bisutería y Mesas Río",
        t3_desc: "17 Videos HD Masterclass de bisutería de lujo y mesas río, más los 19 videos HD de ideas.",
        t3_f1: "17 Videos HD Masterclass: Bisutería de Lujo y Mesas Río",
        t3_f2: "19 Videos HD: Ideas de Proyectos Rentables y Fundamentos",
        t3_f3: "Subtítulos Multi-Idioma (EN / FR / ES) en Todos los Videos",
        t3_f4: "Técnicas de mesas río, vertido profundo y brillo espejo",
        t3_f5: "Acceso inmediato y permanente a todo el material incluido",

        t4_name: "Curso Completo de Pisos 3D Epóxicos",
        t4_desc: "24 Videos HD Masterclass de pisos 3D epóxicos, 19 videos HD de ideas y el Banco de Imágenes HD (16 categorías).",
        t4_f1: "24 Videos HD Masterclass: Pisos 3D Epóxicos",
        t4_f3: "19 Videos HD: Ideas de Proyectos Rentables y Fundamentos",
        t4_f4: "Banco de Imágenes HD para Pisos 3D (16 Categorías)",
        t4_f5: "Subtítulos Multi-Idioma (EN / FR / ES)"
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
        stat2_val: "60 Masterclasses",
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
        getStarted: "PAYER",
        
        t1_name: "Idées de Projets & Fondamentaux",
        t1_desc: "19 Vidéos HD d'idées de projets rentables, sous-titres multi-langues et tableaux de mélange.",
        t1_f1: "19 Vidéos HD : Idées de Projets Rentables & Fondamentaux",
        t1_f2: "Sous-titres Multi-Langues (EN / FR / ES)",
        t1_f3: "Tableaux de Ratios et Conversions (Impérial & Métrique)",
        t1_f4: "Accès à vie en streaming et téléchargement",

        t2_name: "Banque de Design HD Sols 3D",
        t2_desc: "Banque d'images haute résolution pour sols 3D (16 catégories) plus les 19 vidéos HD d'idées.",
        t2_f1: "Banque d'Images HD pour Sols 3D (16 Catégories)",
        t2_f2: "19 Vidéos HD : Idées de Projets Rentables & Fondamentaux",
        t2_f3: "Sous-titres Multi-Langues (EN / FR / ES)",
        t2_f4: "Accès permanent aux ressources et vidéos",

        t3_name: "Cours Complet Bijoux & Tables Rivière",
        t3_desc: "17 Vidéos HD Masterclass sur les bijoux en résine et tables rivière, plus 19 vidéos HD d'idées.",
        t3_f1: "17 Vidéos HD Masterclass : Bijoux de Luxe & Tables Rivière",
        t3_f2: "19 Vidéos HD : Idées de Projets Rentables & Fondamentaux",
        t3_f3: "Sous-titres Multi-Langues (EN / FR / ES) sur Toutes les Vidéos",
        t3_f4: "Techniques de tables rivières, coulée profonde et finition miroir",
        t3_f5: "Accès immédiat et permanent à l'ensemble du matériel inclus",

        t4_name: "Cours Complet Sols Époxy 3D",
        t4_desc: "24 Vidéos HD Masterclass sur les sols époxy 3D, 19 vidéos HD d'idées et la Banque d'Images HD (16 catégories).",
        t4_f1: "24 Vidéos HD Masterclass : Sols Époxy 3D",
        t4_f3: "19 Vidéos HD : Idées de Projets Rentables & Fondamentaux",
        t4_f4: "Banque d'Images HD pour Sols 3D (16 Catégories)",
        t4_f5: "Sous-titres Multi-Langues (EN / FR / ES)"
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
