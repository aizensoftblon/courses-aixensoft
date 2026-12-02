/**
 * EpoxyCraft Pro Academy - Global Configuration
 * 100% Static / Client-Side Architecture
 */

window.EPX_CONFIG = {
  // Polygon Crypto Configuration
  RECEIVER_WALLET_POLYGON: "0x80bD7c5b58344d869c01D9d9c0AD62e632DCE839", // MASTER_FEE_WALLET (USDC/USDT Polygon)
  BACKUP_FEE_WALLET: "0x0bfC551FaB3080C9BCf33E1C1b2Bf7e6Da00196c", // BACKUP_FEE_WALLET
  POLYGON_RPC_URL: "https://polygon-rpc.com",
  POLYGON_RPC_URLS: [
    "https://polygon-rpc.com",
    "https://polygon-bor-rpc.publicnode.com",
    "https://1rpc.io/matic"
  ],
  POLYGON_CHAIN_ID_HEX: "0x89", // 137 in decimal
  USDC_POLYGON_CONTRACT: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", // Native USDC on Polygon
  USDT_POLYGON_CONTRACT: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F", // PoS USDT on Polygon
  
  // Automatic Card Checkout (PayGate.to TDC / Debit)
  PAYGATE_API_URL: "https://api.paygate.to/control/wallet.php",
  PAYGATE_CHECKOUT_URL: "https://checkout.paygate.to/process-payment.php",

  // Pricing Tiers (USD) - Strict Value Hierarchy
  TIERS: {
    tier1: {
      id: "tier1",
      name: "Project Ideas & Foundations",
      price: 85,
      features: [
        "19 HD Videos: Commercial Project Ideas & Foundations",
        "Multi-Language Subtitles (EN / FR / ES)",
        "Mix & Ratio Conversion Formulas (Imperial & Metric)",
        "Lifetime Streaming & Download Access"
      ]
    },
    tier2: {
      id: "tier2",
      name: "3D Floors HD Design Bank",
      price: 295,
      features: [
        "3D Floors HD Design Bank (16 Categories Clean ZIP)",
        "19 HD Videos: Commercial Project Ideas & Foundations",
        "Multi-Language Subtitles (EN / FR / ES)",
        "Lifetime Commercial Asset Access"
      ]
    },
    tier3: {
      id: "tier3",
      name: "Complete Jewelry & River Tables Course",
      price: 409,
      features: [
        "17 HD Videos: Complete Jewelry & River Tables Course",
        "19 HD Videos: Commercial Project Ideas & Foundations",
        "Multi-Language Subtitles (EN / FR / ES)",
        "Certificate of Specialization"
      ]
    },
    tier4: {
      id: "tier4",
      name: "Complete 3D Epoxy Floors Course + Commercial License",
      price: 510,
      isBestSeller: true,
      features: [
        "24 HD Videos: Complete 3D Epoxy Floors Course",
        "19 HD Videos: Commercial Project Ideas & Foundations",
        "3D Floors HD Design Bank (16 Categories Clean ZIP)",
        "Full Commercial Re-sale & Contractor Client License"
      ]
    }
  },

  // DigitalOcean Spaces Asset Catalog
  CATALOG: {
    ideasVideos: [
    {
        "id": "idea-1",
        "title": "1552147482176",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/1552147482176.mp4"
    },
    {
        "id": "idea-2",
        "title": "1552147545314",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/1552147545314.mp4"
    },
    {
        "id": "idea-3",
        "title": "1552147589943",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/1552147589943.mp4"
    },
    {
        "id": "idea-4",
        "title": "1552147626257",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/1552147626257.mp4"
    },
    {
        "id": "idea-5",
        "title": "1552147869055",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/1552147869055.mp4"
    },
    {
        "id": "idea-6",
        "title": "1552147871374",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/1552147871374.mp4"
    },
    {
        "id": "idea-7",
        "title": "1552147903828",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/1552147903828.mp4"
    },
    {
        "id": "idea-8",
        "title": "1552147929313",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/1552147929313.mp4"
    },
    {
        "id": "idea-9",
        "title": "1552147957986",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/1552147957986.mp4"
    },
    {
        "id": "idea-10",
        "title": "1552147968865",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/1552147968865.mp4"
    },
    {
        "id": "idea-11",
        "title": "1552148011207",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/1552148011207.mp4"
    },
    {
        "id": "idea-12",
        "title": "53926277_647578029012787_5049004162646278144_n",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/53926277_647578029012787_5049004162646278144_n.mp4"
    },
    {
        "id": "idea-13",
        "title": "54452221_2331196217161657_6241980472126078976_n",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-1-ideas/54452221_2331196217161657_6241980472126078976_n.mp4"
    }
],
    jewelryVideos: [
    {
        "id": "jewel-1",
        "title": "Clase 1 Medidas de bioseguridad",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 1 Medidas de bioseguridad.mp4"
    },
    {
        "id": "jewel-2",
        "title": "Clase 10 Peinilla en resina",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 10 Peinilla en resina.mp4"
    },
    {
        "id": "jewel-3",
        "title": "Clase 11 ¡Ahora es tu turno de aplicar lo aprendido!",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 11 ¡Ahora es tu turno de aplicar lo aprendido!.mp4"
    },
    {
        "id": "jewel-4",
        "title": "Clase 12 Funda de teléfono personalizada",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 12 Funda de teléfono personalizada.mp4"
    },
    {
        "id": "jewel-5",
        "title": "Clase 13 Encapsulado de fotografía en resina",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 13 Encapsulado de fotografía en resina.mp4"
    },
    {
        "id": "jewel-6",
        "title": "Clase 14 Bolígrafo personalizado en Resina",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 14 Bolígrafo personalizado en Resina.mp4"
    },
    {
        "id": "jewel-7",
        "title": "Clase 15 Bono Ahorro de Resina_",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 15 Bono Ahorro de Resina_.mp4"
    },
    {
        "id": "jewel-8",
        "title": "Clase 16 ¿Cuál es el tiempo de secado adecuado de la resina",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 16 ¿Cuál es el tiempo de secado adecuado de la resina.mp4"
    },
    {
        "id": "jewel-9",
        "title": "Clase 17 ¿Por qué es recomendable utilizar Resina de 24 horas de secado",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 17 ¿Por qué es recomendable utilizar Resina de 24 horas de secado.mp4"
    },
    {
        "id": "jewel-10",
        "title": "Clase 2 Herramientas y materiales",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 2 Herramientas y materiales.mp4"
    },
    {
        "id": "jewel-11",
        "title": "Clase 3 Preparación de la resina",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 3 Preparación de la resina.mp4"
    },
    {
        "id": "jewel-12",
        "title": "Clase 4 Collares en resina",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 4 Collares en resina.mp4"
    },
    {
        "id": "jewel-13",
        "title": "Clase 5 Aretes de letras y circulares",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 5 Aretes de letras y circulares.mp4"
    },
    {
        "id": "jewel-14",
        "title": "Clase 6 Llaveros de letras en resina",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 6 Llaveros de letras en resina.mp4"
    },
    {
        "id": "jewel-15",
        "title": "Clase 7 Anillos en resina",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 7 Anillos en resina.mp4"
    },
    {
        "id": "jewel-16",
        "title": "Clase 8 Vinchas en resina",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 8 Vinchas en resina.mp4"
    },
    {
        "id": "jewel-17",
        "title": "Clase 9 Placa de identificación para mascota",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Clase 9 Placa de identificación para mascota.mp4"
    },
    {
        "id": "jewel-18",
        "title": "Pisos Tutorial",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Pisos Tutorial.mp4"
    },
    {
        "id": "jewel-19",
        "title": "Recomendaciones",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/Recomendaciones.mp4"
    },
    {
        "id": "jewel-20",
        "title": "¿Por qué iniciar un negocio de Joyería y Accesorios en Resina",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/¿Por qué iniciar un negocio de Joyería y Accesorios en Resina.mp4"
    },
    {
        "id": "jewel-21",
        "title": "¿Qué vas a aprender",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-jewelry/¿Qué vas a aprender.mp4"
    }
],
    floorsVideos: [
    {
        "id": "floor-1",
        "title": "001 Introducción",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/001 Introducción.mp4"
    },
    {
        "id": "floor-2",
        "title": "002 Historia",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/002 Historia.mp4"
    },
    {
        "id": "floor-3",
        "title": "003 Tipos de Resina",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/003 Tipos de Resina.mp4"
    },
    {
        "id": "floor-4",
        "title": "004 Ventajas de la Resina en pisos",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/004 Ventajas de la Resina en pisos.mp4"
    },
    {
        "id": "floor-5",
        "title": "005 Clasificación de Epóxicos",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/005 Clasificación de Epóxicos.mp4"
    },
    {
        "id": "floor-6",
        "title": "006 Herramientas de Aplicación ",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/006 Herramientas de Aplicación .mp4"
    },
    {
        "id": "floor-7",
        "title": "007 Clasificación y Propiedades de los vinilos",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/007 Clasificación y Propiedades de los vinilos.mp4"
    },
    {
        "id": "floor-8",
        "title": "008 Orientación sobre el Mercado",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/008 Orientación sobre el Mercado.mp4"
    },
    {
        "id": "floor-9",
        "title": "009 Tendencias en Pisos",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/009 Tendencias en Pisos.mp4"
    },
    {
        "id": "floor-10",
        "title": "010 Diferencia entre Resina Epóxica y Pintura Epóxica",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/010 Diferencia entre Resina Epóxica y Pintura Epóxica.mp4"
    },
    {
        "id": "floor-11",
        "title": "011 Orden de capas en un piso tipo Sandwich o Multicapas",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/011 Orden de capas en un piso tipo Sandwich o Multicapas.mp4"
    },
    {
        "id": "floor-12",
        "title": "012 Aplicación o mezcla de pigmentos",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/012 Aplicación o mezcla de pigmentos.mp4"
    },
    {
        "id": "floor-13",
        "title": "013 Teoría diseños de pisos 3D",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/013 Teoría diseños de pisos 3D.mp4"
    },
    {
        "id": "floor-14",
        "title": "014 Teoría y práctica pisos 3D",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/014 Teoría y práctica pisos 3D.mp4"
    },
    {
        "id": "floor-15",
        "title": "015 Teoría diseños de pisos unicolor",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/015 Teoría diseños de pisos unicolor.mp4"
    },
    {
        "id": "floor-16",
        "title": "016 Teoría y practica pisos unicolor",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/016 Teoría y practica pisos unicolor.mp4"
    },
    {
        "id": "floor-17",
        "title": "017 Teoría y diseño pisos con ornamento",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/017 Teoría y diseño pisos con ornamento.mp4"
    },
    {
        "id": "floor-18",
        "title": "018 Teoría y práctica de pisos con ornamentos",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/018 Teoría y práctica de pisos con ornamentos.mp4"
    },
    {
        "id": "floor-19",
        "title": "019 Teoría y diseño de pisos veteados",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/019 Teoría y diseño de pisos veteados.mp4"
    },
    {
        "id": "floor-20",
        "title": "020 Teoría y diseño pisos marmoleados",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/020 Teoría y diseño pisos marmoleados.mp4"
    },
    {
        "id": "floor-21",
        "title": "021 Teoría y práctica pisos marmoleados y veteados",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/021 Teoría y práctica pisos marmoleados y veteados.mp4"
    },
    {
        "id": "floor-22",
        "title": "022 Diseño del vinilo en Photoshop",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/022 Diseño del vinilo en Photoshop.mp4"
    },
    {
        "id": "floor-23",
        "title": "023 Proyecto piso de baño 3D",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/023 Proyecto piso de baño 3D.mp4"
    },
    {
        "id": "floor-24",
        "title": "024 Preguntas frecuentes",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/024 Preguntas frecuentes.mp4"
    },
    {
        "id": "floor-25",
        "title": "Mesas Tutorial",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/Mesas Tutorial.mp4"
    },
    {
        "id": "floor-26",
        "title": "Pisos Tutorial",
        "duration": "HD",
        "url": "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-2-floors/Pisos Tutorial.mp4"
    }
],
    imageBank: {
      title: "3D Floors HD Design Bank (Clean Commercial ZIP)",
      filename: "3D-Floors-HD-Design-Bank.zip",
      url: "https://aixensoft-storage.nyc3.digitaloceanspaces.com/epoxycraft/tier-3-hd-bank/3D-Floors-HD-Design-Bank.zip"
    }
  },

  /**
   * Resolve WebVTT subtitle URL (.en.vtt / .fr.vtt) from a video's .mp4 URL
   */
  getSubtitleUrl(video, lang) {
    if (!video || !video.url) return "";
    return video.url.replace(/\.mp4(\?.*)?$/i, `.${lang}.vtt$1`);
  }
};
