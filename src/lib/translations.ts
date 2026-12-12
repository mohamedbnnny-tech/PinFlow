export type LocaleCode = 'en' | 'fr' | 'es' | 'ar' | 'pt';

export interface LanguageOption {
  code: LocaleCode;
  short: string;
  label: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', short: 'EN', label: 'English', dir: 'ltr' },
  { code: 'fr', short: 'FR', label: 'Français', dir: 'ltr' },
  { code: 'es', short: 'ES', label: 'Español', dir: 'ltr' },
  { code: 'ar', short: 'AR', label: 'العربية', dir: 'rtl' },
  { code: 'pt', short: 'PT', label: 'Português', dir: 'ltr' },
];

export interface Translations {
  brandBadge: string;
  nav: {
    downloader: string;
    howItWorks: string;
    faq: string;
    guides: string;
    network: string;
    light: string;
    dark: string;
    installApp: string;
    steps: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
  };
  downloader: {
    modeVideo: string;
    modeIdea: string;
    modeShort: string;
    pasteLabel: string;
    freeBadge: string;
    pasteBtn: string;
    downloadBtn: string;
    fetchingBtn: string;
    errorInvalid: string;
    errorOtherPlatform: string;
    errorFailed: string;
    readyTitle: string;
    readySubtitle: string;
    saveVideo: string;
    options: string;
    vipCaption: string;
    vipButton: string;
    disclaimer: string;
  };
  resultSheet: {
    badge: string;
    title: string;
    subtitleVideo: string;
    subtitleImage: string;
    downloadBtn: string;
    openStream: string;
    copyLink: string;
    copied: string;
  };
  features: {
    heading: string;
    subheading: string;
    items: Array<{ title: string; desc: string }>;
  };
  howItWorks: {
    heading: string;
    subheading: string;
    steps: Array<{ title: string; desc: string }>;
  };
  faq: {
    heading: string;
    subheading: string;
    items: Array<{ q: string; a: string }>;
  };
  guides: {
    heading: string;
    subheading: string;
    all: string;
    video: string;
    devices: string;
    tips: string;
    viewAllGuides: string;
    showLessGuides: string;
  };
  monetization: {
    sponsored: string;
    bannerPaused: string;
    nativePaused: string;
    managePrefs: string;
    cookiePrefs: string;
    partnerBadge: string;
    systemeTitle: string;
    systemeDesc: string;
    systemeCta: string;
  };
  network: {
    eyebrow: string;
    heading: string;
    subheading: string;
    currentBadge: string;
    openTool: string;
    tools: {
      tinksnap: string;
      instagrab: string;
      grapgo: string;
      pinflow: string;
      facesnap: string;
    };
  };
  cookie: {
    title: string;
    desc: string;
    acceptAll: string;
    essentialOnly: string;
    managePrefs: string;
    savePrefs: string;
  };
  footer: {
    cookieSettings: string;
    disclaimer: string;
    legalSummary: string;
    siblingLabel: string;
  };
}

export const TRANSLATIONS: Record<LocaleCode, Translations> = {
  en: {
    brandBadge: 'SAVE ALL · ONE NETWORK',
    nav: {
      downloader: 'Downloader',
      howItWorks: 'How It Works',
      faq: 'FAQ',
      guides: 'Guides',
      network: 'Tools',
      light: 'Light',
      dark: 'Dark',
      installApp: 'Install App',
      steps: 'Steps',
      languageLabel: 'Select language',
    },
    hero: {
      eyebrow: 'Pinterest Video Downloader · 100% Free Forever',
      titlePrefix: 'Download Pinterest videos in',
      titleAccent: 'pure HD & 4K',
      subtitle:
        'Paste any public Pinterest video or Idea Pin link below to save clean, watermark-free MP4 files directly to your device.',
    },
    downloader: {
      modeVideo: 'Video Pin',
      modeIdea: 'Idea Pin',
      modeShort: 'pin.it Link',
      pasteLabel: 'Paste Pinterest video link',
      freeBadge: '100% Free Forever',
      pasteBtn: 'Paste',
      downloadBtn: 'Download',
      fetchingBtn: 'Fetching...',
      errorInvalid:
        'Please enter a valid public Pinterest URL (pinterest.com/pin/... or pin.it/...).',
      errorOtherPlatform:
        'That link belongs to another social platform. Use the matching SaveAll Network tool below, or paste a public Pinterest URL.',
      errorFailed:
        'Could not fetch that Pinterest video. Verify the pin is public and try again.',
      readyTitle: 'Ready: Pinterest video extracted',
      readySubtitle: 'Original HD / 4K MP4 · Watermark-free',
      saveVideo: 'Save Video',
      options: 'Options',
      vipCaption: 'Optional partner offer · External 4K unlock link',
      vipButton: 'Gold VIP 4K · Original Quality Unlock',
      disclaimer:
        'This tool is an independent utility operated by SaveAll Network and is not affiliated with, endorsed, or sponsored by any social media platform. Users may only download public content they own or have explicit permission to save.',
    },
    resultSheet: {
      badge: 'Ready to Save',
      title: 'Pinterest Video Ready',
      subtitleVideo: 'Original HD / 4K MP4 · No watermark',
      subtitleImage: 'Original quality media · No watermark',
      downloadBtn: 'Download Pinterest Video',
      openStream: 'Open Stream',
      copyLink: 'Copy Link',
      copied: 'Copied',
    },
    features: {
      heading: 'Built for clean Pinterest video saves',
      subheading:
        'Minimal workflow, maximum fidelity—every public Pinterest video resolves directly in original quality.',
      items: [
        {
          title: 'Original HD & 4K MP4',
          desc: 'PinFlow extracts the native Pinterest video stream directly so motion, audio, and frame rates stay crisp.',
        },
        {
          title: 'Zero Watermarks',
          desc: 'Save clean Pinterest videos and Idea Pins ready for offline viewing, moodboards, or studio reference.',
        },
        {
          title: 'iPhone, Android & Desktop',
          desc: 'Works smoothly inside Safari, Chrome, and Edge with no app store installs or browser extensions.',
        },
        {
          title: 'Private & Stateless',
          desc: 'No accounts, no video storage on our servers, and no hidden fees. Paste any public Pinterest link and save.',
        },
      ],
    },
    howItWorks: {
      heading: 'How PinFlow works',
      subheading: 'Three fast steps from any public Pinterest pin to an offline MP4 video.',
      steps: [
        {
          title: 'Copy Pinterest video link',
          desc: 'Open any public Pinterest video or Idea Pin, tap Share, and choose Copy Link.',
        },
        {
          title: 'Paste into PinFlow',
          desc: 'Tap Paste in the input bar above and let PinFlow resolve the HD MP4 stream.',
        },
        {
          title: 'Save directly to device',
          desc: 'Tap Download Pinterest Video in the glass sheet to keep the file offline.',
        },
      ],
    },
    faq: {
      heading: 'Frequently asked questions',
      subheading: 'Quick answers about Pinterest video formats, iOS Safari, and link support.',
      items: [
        {
          q: 'Is PinFlow free for downloading Pinterest videos?',
          a: 'Yes. PinFlow is 100% Free Forever for downloading public Pinterest videos, with zero watermarks and no account required.',
        },
        {
          q: 'Does PinFlow store user videos on its servers?',
          a: 'No. PinFlow processes public URLs statelessly and never stores downloaded user videos on our servers.',
        },
        {
          q: 'How do I download Pinterest videos on iPhone?',
          a: 'Copy the pin link from Pinterest, paste it into PinFlow in Safari, tap Download, and save the MP4 into your Files app or Photos.',
        },
        {
          q: 'Are Idea Pins and pin.it short links supported?',
          a: 'Yes. Standard pinterest.com/pin/ links, Idea Pins, and mobile pin.it short URLs all resolve automatically.',
        },
      ],
    },
    guides: {
      heading: 'Popular Guides & Tutorials',
      subheading:
        'Step-by-step walkthroughs for downloading Pinterest videos on iPhone, Android, Mac, and Windows.',
      all: 'All',
      video: 'Video',
      devices: 'Devices',
      tips: 'Tips',
      viewAllGuides: 'View All Guides (+)',
      showLessGuides: 'Show Less',
    },
    monetization: {
      sponsored: 'SPONSORED',
      bannerPaused: 'Sponsored 728 × 90 banner paused until advertising consent is enabled.',
      nativePaused: 'Native sponsored recommendations are paused under your cookie settings.',
      managePrefs: 'Manage Preferences',
      cookiePrefs: 'Cookie Preferences',
      partnerBadge: 'Partner Platform · Free Starter Plan',
      systemeTitle: 'Launch Your Own Automated Website & Funnel for Free',
      systemeDesc:
        'Build standard landing pages, email workflows, and digital checkout pages on Systeme.io with a free starter tier.',
      systemeCta: 'Visit Systeme.io',
    },
    network: {
      eyebrow: 'SAVE ALL · ONE NETWORK',
      heading: 'Explore SaveAll Network Tools',
      subheading: 'Five fast, free media utilities operated by SaveAll Network—choose the right tool for your link.',
      currentBadge: 'Active Tool',
      openTool: 'Open Tool',
      tools: {
        tinksnap: 'Download TikTok videos & MP3 audio without watermark in HD/4K.',
        instagrab: 'Save Instagram Reels, Videos, Photos & Carousels instantly.',
        grapgo: 'Download X (Twitter) videos and high-speed GIFs in one click.',
        pinflow: 'Save Pinterest videos, Idea Pins & HD images effortlessly.',
        facesnap: 'Download public Facebook videos, Reels & Watch clips in 1080p/4K.',
      },
    },
    cookie: {
      title: 'Your privacy & cookie choices',
      desc: 'PinFlow uses essential storage for settings, plus optional 30-day referral tracking (saveall_ref_code) and Adsterra sponsored slots. We never sell personal data.',
      acceptAll: 'Accept All',
      essentialOnly: 'Essential Only',
      managePrefs: 'Manage Preferences',
      savePrefs: 'Save Preferences',
    },
    footer: {
      cookieSettings: 'Cookie Settings',
      disclaimer:
        'This tool is an independent utility operated by SaveAll Network and is not affiliated with, endorsed, or sponsored by any social media platform. Users may only download public content they own or have explicit permission to save.',
      legalSummary: '100% Free Forever · 13+ Service / 18+ Payouts · Zero server video storage',
      siblingLabel: 'SaveAll Network Tools',
    },
  },
  fr: {
    brandBadge: 'SAVE ALL · ONE NETWORK',
    nav: {
      downloader: 'Téléchargeur',
      howItWorks: 'Comment ça marche',
      faq: 'FAQ',
      guides: 'Guides',
      network: 'Outils',
      light: 'Clair',
      dark: 'Sombre',
      installApp: "Installer l'app",
      steps: 'Étapes',
      languageLabel: 'Choisir la langue',
    },
    hero: {
      eyebrow: 'Téléchargeur Vidéo Pinterest · 100% Gratuit à vie',
      titlePrefix: 'Téléchargez les vidéos Pinterest en',
      titleAccent: 'HD & 4K pur',
      subtitle:
        'Collez un lien vidéo ou Épingle Idée Pinterest public ci-dessous pour enregistrer un fichier MP4 propre et sans filigrane.',
    },
    downloader: {
      modeVideo: 'Épingle Vidéo',
      modeIdea: 'Épingle Idée',
      modeShort: 'Lien pin.it',
      pasteLabel: 'Collez le lien vidéo Pinterest',
      freeBadge: '100% Gratuit à vie',
      pasteBtn: 'Coller',
      downloadBtn: 'Télécharger',
      fetchingBtn: 'Chargement...',
      errorInvalid:
        'Veuillez saisir une URL Pinterest publique valide (pinterest.com/pin/... ou pin.it/...).',
      errorOtherPlatform:
        'Ce lien appartient à une autre plateforme. Utilisez l’outil SaveAll Network correspondant ci-dessous.',
      errorFailed:
        'Impossible de récupérer cette vidéo Pinterest. Vérifiez que l’épingle est publique et réessayez.',
      readyTitle: 'Prêt : vidéo Pinterest extraite',
      readySubtitle: 'MP4 HD / 4K original · Sans filigrane',
      saveVideo: 'Enregistrer',
      options: 'Options',
      vipCaption: 'Offre partenaire facultative · Lien externe de déblocage 4K',
      vipButton: 'Gold VIP 4K · Déblocage Qualité Originale',
      disclaimer:
        "Cet outil est un utilitaire indépendant exploité par SaveAll Network et n'est affilié à aucune plateforme de médias sociaux. Vous ne pouvez télécharger que du contenu public dont vous êtes propriétaire ou autorisé à enregistrer.",
    },
    resultSheet: {
      badge: 'Prêt à enregistrer',
      title: 'Vidéo Pinterest prête',
      subtitleVideo: 'MP4 HD / 4K original · Sans filigrane',
      subtitleImage: 'Média qualité originale · Sans filigrane',
      downloadBtn: 'Télécharger la vidéo Pinterest',
      openStream: 'Ouvrir le flux',
      copyLink: 'Copier le lien',
      copied: 'Copié',
    },
    features: {
      heading: 'Conçu pour des sauvegardes Pinterest nettes',
      subheading:
        'Flux minimal, fidélité maximale : chaque vidéo publique est extraite dans sa qualité d’origine.',
      items: [
        {
          title: 'MP4 HD & 4K Original',
          desc: 'PinFlow extrait directement le flux vidéo natif pour préserver fluidité, audio et netteté.',
        },
        {
          title: 'Zéro Filigrane',
          desc: 'Enregistrez des vidéos et Épingles Idées propres pour votre visionnage hors ligne.',
        },
        {
          title: 'iPhone, Android & PC',
          desc: 'Fonctionne sur Safari, Chrome et Edge sans aucune extension requise.',
        },
        {
          title: 'Privé & Sans Stockage',
          desc: 'Aucun compte requis et aucune vidéo utilisateur stockée sur nos serveurs.',
        },
      ],
    },
    howItWorks: {
      heading: 'Comment fonctionne PinFlow',
      subheading: 'Trois étapes simples vers un fichier MP4 hors ligne.',
      steps: [
        {
          title: 'Copiez le lien Pinterest',
          desc: 'Ouvrez une vidéo publique, touchez Partager puis Copier le lien.',
        },
        {
          title: 'Collez dans PinFlow',
          desc: 'Touchez Coller ci-dessus pour résoudre le flux MP4 HD.',
        },
        {
          title: 'Enregistrez sur votre appareil',
          desc: 'Touchez Télécharger la vidéo Pinterest pour garder le fichier hors ligne.',
        },
      ],
    },
    faq: {
      heading: 'Questions fréquentes',
      subheading: 'Réponses rapides sur les formats, iOS Safari et liens compatibles.',
      items: [
        {
          q: 'PinFlow est-il gratuit pour télécharger des vidéos Pinterest ?',
          a: 'Oui. PinFlow est 100% gratuit à vie sans filigrane et sans inscription.',
        },
        {
          q: 'PinFlow conserve-t-il les vidéos sur ses serveurs ?',
          a: 'Non. Toutes les requêtes sont traitées sans stockage de fichiers vidéo sur nos serveurs.',
        },
        {
          q: 'Comment enregistrer une vidéo Pinterest sur iPhone ?',
          a: 'Copiez le lien dans Pinterest, collez-le dans PinFlow sous Safari puis enregistrez dans Fichiers ou Photos.',
        },
        {
          q: 'Les Épingles Idées et liens courts pin.it sont-ils pris en charge ?',
          a: 'Oui, les URL standard pinterest.com/pin/, Épingles Idées et liens courts pin.it fonctionnent automatiquement.',
        },
      ],
    },
    guides: {
      heading: 'Guides & Tutoriels Populaires',
      subheading: 'Tutoriels étape par étape sur iPhone, Android, Mac et Windows.',
      all: 'Tous',
      video: 'Vidéo',
      devices: 'Appareils',
      tips: 'Astuces',
      viewAllGuides: 'Voir tous les guides (+)',
      showLessGuides: 'Afficher moins',
    },
    monetization: {
      sponsored: 'SPONSORISÉ',
      bannerPaused: 'Bannière 728 × 90 en pause selon vos préférences cookies.',
      nativePaused: 'Recommandations sponsorisées en pause selon vos réglages.',
      managePrefs: 'Gérer les préférences',
      cookiePrefs: 'Préférences Cookies',
      partnerBadge: 'Partenaire · Offre Gratuite',
      systemeTitle: 'Lancez votre site web et tunnel automatisé gratuitement',
      systemeDesc:
        'Créez vos pages, séquences e-mail et paiements numériques sur Systeme.io avec un forfait gratuit.',
      systemeCta: 'Visiter Systeme.io',
    },
    network: {
      eyebrow: 'SAVE ALL · ONE NETWORK',
      heading: 'Découvrez les outils SaveAll Network',
      subheading: 'Cinq utilitaires gratuits exploités par SaveAll Network.',
      currentBadge: 'Outil Actif',
      openTool: 'Ouvrir',
      tools: {
        tinksnap: 'Téléchargez vidéos TikTok & audio MP3 sans filigrane en HD/4K.',
        instagrab: 'Enregistrez Reels, Vidéos, Photos et Carrousels Instagram.',
        grapgo: 'Téléchargez vidéos X (Twitter) et GIFs haute vitesse en un clic.',
        pinflow: 'Enregistrez vidéos Pinterest, Épingles Idées et images HD facilement.',
        facesnap: 'Téléchargez vidéos publiques Facebook, Reels & Watch en 1080p/4K.',
      },
    },
    cookie: {
      title: 'Vos choix de confidentialité',
      desc: 'PinFlow utilise le stockage essentiel, un suivi de parrainage sur 30 jours (saveall_ref_code) et Adsterra. Aucune donnée personnelle vendue.',
      acceptAll: 'Tout accepter',
      essentialOnly: 'Essentiel uniquement',
      managePrefs: 'Préférences',
      savePrefs: 'Enregistrer',
    },
    footer: {
      cookieSettings: 'Paramètres Cookies',
      disclaimer:
        "Cet outil est un utilitaire indépendant exploité par SaveAll Network et n'est affilié à aucune plateforme de médias sociaux. Téléchargez uniquement les contenus publics autorisés.",
      legalSummary: '100% Gratuit · 13+ Service / 18+ Paiements · Zéro stockage vidéo',
      siblingLabel: 'Outils SaveAll Network',
    },
  },
  es: {
    brandBadge: 'SAVE ALL · ONE NETWORK',
    nav: {
      downloader: 'Descargador',
      howItWorks: 'Cómo funciona',
      faq: 'Preguntas',
      guides: 'Guías',
      network: 'Herramientas',
      light: 'Claro',
      dark: 'Oscuro',
      installApp: 'Instalar App',
      steps: 'Pasos',
      languageLabel: 'Seleccionar idioma',
    },
    hero: {
      eyebrow: 'Descargador de Videos de Pinterest · 100% Gratis Siempre',
      titlePrefix: 'Descarga videos de Pinterest en',
      titleAccent: 'HD y 4K puro',
      subtitle:
        'Pega cualquier enlace público de video o Idea Pin de Pinterest abajo para guardar MP4 sin marcas de agua directamente en tu dispositivo.',
    },
    downloader: {
      modeVideo: 'Pin de Video',
      modeIdea: 'Idea Pin',
      modeShort: 'Enlace pin.it',
      pasteLabel: 'Pega el enlace del video de Pinterest',
      freeBadge: '100% Gratis Siempre',
      pasteBtn: 'Pegar',
      downloadBtn: 'Descargar',
      fetchingBtn: 'Obteniendo...',
      errorInvalid:
        'Por favor ingresa un enlace público válido de Pinterest (pinterest.com/pin/... o pin.it/...).',
      errorOtherPlatform:
        'Ese enlace pertenece a otra red social. Usa la herramienta SaveAll Network correspondiente abajo.',
      errorFailed:
        'No se pudo obtener el video. Verifica que el pin sea público e inténtalo de nuevo.',
      readyTitle: 'Listo: video de Pinterest extraído',
      readySubtitle: 'MP4 HD / 4K original · Sin marca de agua',
      saveVideo: 'Guardar Video',
      options: 'Opciones',
      vipCaption: 'Oferta opcional de socio · Enlace externo 4K',
      vipButton: 'Gold VIP 4K · Desbloquear Calidad Original',
      disclaimer:
        'Esta herramienta es una utilidad independiente operada por SaveAll Network y no está afiliada ni patrocinada por ninguna plataforma social. Solo descarga contenido público propio o con permiso.',
    },
    resultSheet: {
      badge: 'Listo para Guardar',
      title: 'Video de Pinterest Listo',
      subtitleVideo: 'MP4 HD / 4K original · Sin marca de agua',
      subtitleImage: 'Multimedia calidad original · Sin marca de agua',
      downloadBtn: 'Descargar Video de Pinterest',
      openStream: 'Abrir Flujo',
      copyLink: 'Copiar Enlace',
      copied: 'Copiado',
    },
    features: {
      heading: 'Diseñado para descargas limpias de Pinterest',
      subheading:
        'Flujo mínimo y máxima fidelidad: cada video público se descarga en calidad original.',
      items: [
        {
          title: 'MP4 HD y 4K Original',
          desc: 'PinFlow extrae el flujo nativo de Pinterest conservando audio y cuadros originales.',
        },
        {
          title: 'Sin Marcas de Agua',
          desc: 'Guarda videos e Idea Pins limpios listos para ver sin conexión.',
        },
        {
          title: 'iPhone, Android y PC',
          desc: 'Funciona en Safari, Chrome y Edge sin extensiones ni registros.',
        },
        {
          title: 'Privado y Sin Almacenamiento',
          desc: 'Sin cuentas ni almacenamiento de videos de usuarios en nuestros servidores.',
        },
      ],
    },
    howItWorks: {
      heading: 'Cómo funciona PinFlow',
      subheading: 'Tres pasos rápidos hacia un video MP4 sin conexión.',
      steps: [
        {
          title: 'Copia el enlace de Pinterest',
          desc: 'Abre cualquier pin público, toca Compartir y elige Copiar enlace.',
        },
        {
          title: 'Pega en PinFlow',
          desc: 'Toca Pegar arriba y deja que PinFlow resuelva el video HD MP4.',
        },
        {
          title: 'Guarda en tu dispositivo',
          desc: 'Toca Descargar Video de Pinterest para conservar el archivo offline.',
        },
      ],
    },
    faq: {
      heading: 'Preguntas frecuentes',
      subheading: 'Respuestas rápidas sobre formatos de video, iOS Safari y enlaces.',
      items: [
        {
          q: '¿PinFlow es gratis para descargar videos de Pinterest?',
          a: 'Sí. PinFlow es 100% gratis siempre, sin marcas de agua y sin registro.',
        },
        {
          q: '¿PinFlow guarda videos en sus servidores?',
          a: 'No. Los enlaces públicos se procesan al vuelo sin almacenar videos en nuestros servidores.',
        },
        {
          q: '¿Cómo descargar videos de Pinterest en iPhone?',
          a: 'Copia el enlace, pégalo en PinFlow en Safari, toca Descargar y guárdalo en Archivos o Fotos.',
        },
        {
          q: '¿Admite Idea Pins y enlaces cortos pin.it?',
          a: 'Sí, tanto enlaces estándar pinterest.com/pin/ como Idea Pins y enlaces pin.it funcionan.',
        },
      ],
    },
    guides: {
      heading: 'Guías y Tutoriales Populares',
      subheading: 'Guías paso a paso para iPhone, Android, Mac y Windows.',
      all: 'Todos',
      video: 'Video',
      devices: 'Dispositivos',
      tips: 'Consejos',
      viewAllGuides: 'Ver todas las guías (+)',
      showLessGuides: 'Mostrar menos',
    },
    monetization: {
      sponsored: 'PATROCINADO',
      bannerPaused: 'Banner 728 × 90 pausado según tus preferencias de cookies.',
      nativePaused: 'Recomendaciones patrocinadas pausadas según tus preferencias.',
      managePrefs: 'Gestionar Preferencias',
      cookiePrefs: 'Preferencias de Cookies',
      partnerBadge: 'Plataforma Socia · Plan Gratuito',
      systemeTitle: 'Lanza tu propio sitio web y embudo automatizado gratis',
      systemeDesc:
        'Crea páginas, secuencias de correo y cobros digitales en Systeme.io con plan inicial gratis.',
      systemeCta: 'Visitar Systeme.io',
    },
    network: {
      eyebrow: 'SAVE ALL · ONE NETWORK',
      heading: 'Explora herramientas de SaveAll Network',
      subheading: 'Cinco utilidades gratuitas operadas por SaveAll Network.',
      currentBadge: 'Herramienta Activa',
      openTool: 'Abrir',
      tools: {
        tinksnap: 'Descarga videos de TikTok y audio MP3 sin marca de agua en HD/4K.',
        instagrab: 'Guarda Reels, Videos, Fotos y Carruseles de Instagram al instante.',
        grapgo: 'Descarga videos de X (Twitter) y GIFs de alta velocidad en un clic.',
        pinflow: 'Guarda videos de Pinterest, Idea Pins e imágenes HD fácilmente.',
        facesnap: 'Descarga videos públicos de Facebook, Reels y Watch en 1080p/4K.',
      },
    },
    cookie: {
      title: 'Tu privacidad y cookies',
      desc: 'PinFlow usa almacenamiento esencial, atribución de referidos por 30 días (saveall_ref_code) y anuncios Adsterra. Nunca vendemos datos personales.',
      acceptAll: 'Aceptar Todo',
      essentialOnly: 'Solo Esenciales',
      managePrefs: 'Preferencias',
      savePrefs: 'Guardar Preferencias',
    },
    footer: {
      cookieSettings: 'Configurar Cookies',
      disclaimer:
        'Esta herramienta es una utilidad independiente operada por SaveAll Network y no está afiliada ni patrocinada por ninguna plataforma social. Descarga solo contenido público autorizado.',
      legalSummary: '100% Gratis Siempre · 13+ Servicio / 18+ Pagos · Cero almacenamiento',
      siblingLabel: 'Herramientas SaveAll Network',
    },
  },
  ar: {
    brandBadge: 'SAVE ALL · ONE NETWORK',
    nav: {
      downloader: 'التحميل',
      howItWorks: 'كيف يعمل',
      faq: 'الأسئلة',
      guides: 'الشروحات',
      network: 'الأدوات',
      light: 'فاتح',
      dark: 'داكن',
      installApp: 'تثبيت التطبيق',
      steps: 'الخطوات',
      languageLabel: 'اختر اللغة',
    },
    hero: {
      eyebrow: 'محمل فيديوهات بنترست · مجاني 100% للأبد',
      titlePrefix: 'حمّل فيديوهات بنترست بجودة',
      titleAccent: 'HD و 4K أصلية',
      subtitle:
        'الصق أي رابط فيديو عام أو Idea Pin من بنترست أدناه لحفظ ملفات MP4 عالية الجودة بدون علامة مائية مباشرة على جهازك.',
    },
    downloader: {
      modeVideo: 'فيديو بن',
      modeIdea: 'Idea Pin',
      modeShort: 'رابط pin.it',
      pasteLabel: 'الصق رابط فيديو بنترست',
      freeBadge: 'مجاني 100% للأبد',
      pasteBtn: 'لصق',
      downloadBtn: 'تحميل',
      fetchingBtn: 'جاري الجلب...',
      errorInvalid:
        'يرجى إدخال رابط بنترست عام صالح (pinterest.com/pin/... أو pin.it/...).',
      errorOtherPlatform:
        'هذا الرابط تابع لمنصة أخرى. استخدم الأداة المناسبة من شبكة SaveAll أدناه أو الصق رابط بنترست عام.',
      errorFailed:
        'تعذر جلب الفيديو. تأكد من أن المنشور عام وحاول مرة أخرى.',
      readyTitle: 'جاهز: تم استخراج فيديو بنترست',
      readySubtitle: 'MP4 HD / 4K أصلي · بدون علامة مائية',
      saveVideo: 'حفظ الفيديو',
      options: 'خيارات',
      vipCaption: 'عرض شريك اختياري · رابط خارجي لفتح جودة 4K',
      vipButton: 'Gold VIP 4K · فتح الجودة الأصلية',
      disclaimer:
        'هذه الأداة خدمة مستقلة تديرها شبكة SaveAll Network وليست تابعة لأي منصة تواصل اجتماعي أو مدعومة منها. يُسمح فقط بتحميل المحتوى العام الذي تملكه أو تملك إذنًا صريحًا بحفظه.',
    },
    resultSheet: {
      badge: 'جاهز للحفظ',
      title: 'فيديو بنترست جاهز',
      subtitleVideo: 'MP4 HD / 4K أصلي · بدون علامة مائية',
      subtitleImage: 'ملف بجودة أصلية · بدون علامة مائية',
      downloadBtn: 'تحميل فيديو بنترست',
      openStream: 'فتح الرابط',
      copyLink: 'نسخ الرابط',
      copied: 'تم النسخ',
    },
    features: {
      heading: 'مصمم لحفظ فيديوهات بنترست بوضوح تام',
      subheading: 'خطوات بسيطة وجودة أصلية كاملة بدون أي تعديل أو علامة مائية.',
      items: [
        {
          title: 'MP4 بجودة HD و 4K الأصلية',
          desc: 'يستخرج PinFlow بث الفيديو الأصلي من بنترست مباشرة مع الصوت والدقة الكاملة.',
        },
        {
          title: 'بدون علامات مائية',
          desc: 'احفظ فيديوهات نظيفة جاهزة للمشاهدة بدون إنترنت أو لمشاريعك الإبداعية.',
        },
        {
          title: 'آيفون وأندرويد والكمبيوتر',
          desc: 'يعمل بسلاسة في سفاري وكروم وإيدج دون إضافات أو تطبيقات متجر.',
        },
        {
          title: 'خصوصية بدون تخزين',
          desc: 'بدون حسابات وبدون تخزين أي فيديوهات للمستخدمين على خوادمنا.',
        },
      ],
    },
    howItWorks: {
      heading: 'كيف يعمل PinFlow',
      subheading: 'ثلاث خطوات سريعة لتحويل أي رابط بنترست إلى فيديو MP4.',
      steps: [
        {
          title: 'انسخ رابط فيديو بنترست',
          desc: 'افتح أي فيديو عام في بنترست واضغط مشاركة ثم نسخ الرابط.',
        },
        {
          title: 'الصق الرابط في PinFlow',
          desc: 'اضغط لصق في الأعلى ليقوم PinFlow باستخراج رابط MP4 عالي الدقة.',
        },
        {
          title: 'احفظه على جهازك',
          desc: 'اضغط تحميل فيديو بنترست لحفظ الملف مباشرة على هاتفك أو حاسوبك.',
        },
      ],
    },
    faq: {
      heading: 'الأسئلة الشائعة',
      subheading: 'إجابات سريعة حول الصيغ ودعم سفاري وروابط بنترست.',
      items: [
        {
          q: 'هل PinFlow مجاني لتحميل فيديوهات بنترست؟',
          a: 'نعم، PinFlow مجاني 100% للأبد بدون علامات مائية وبدون تسجيل.',
        },
        {
          q: 'هل يخزن الموقع الفيديوهات على الخادم؟',
          a: 'لا، تتم معالجة الروابط العامة مباشرة دون تخزين أي ملفات فيديو على خوادمنا.',
        },
        {
          q: 'كيف أحمّل فيديوهات بنترست على آيفون؟',
          a: 'انسخ الرابط من تطبيق بنترست والصقه في PinFlow عبر سفاري ثم احفظ الملف في الملفات أو الصور.',
        },
        {
          q: 'هل يدعم روابط pin.it المختصرة و Idea Pins؟',
          a: 'نعم، جميع روابط pinterest.com و Idea Pins وروابط pin.it المختصرة مدعومة تلقائيًا.',
        },
      ],
    },
    guides: {
      heading: 'أدلة وشروحات شائعة',
      subheading: 'شروحات خطوة بخطوة للتحميل على آيفون وأندرويد وماك وويندوز.',
      all: 'الكل',
      video: 'فيديو',
      devices: 'الأجهزة',
      tips: 'نصائح',
      viewAllGuides: 'عرض كل الشروحات (+)',
      showLessGuides: 'عرض أقل',
    },
    monetization: {
      sponsored: 'إعلان ممول',
      bannerPaused: 'تم إيقاف بانر 728 × 90 مؤقتًا حسب إعدادات الخصوصية.',
      nativePaused: 'تم إيقاف التوصيات الإعلانية مؤقتًا حسب إعداداتك.',
      managePrefs: 'إدارة التفضيلات',
      cookiePrefs: 'تفضيلات ملفات الارتباط',
      partnerBadge: 'منصة شريكة · خطة مجانية',
      systemeTitle: 'أنشئ موقعك ومسار مبيعاتك الآلي مجانًا',
      systemeDesc: 'صمم صفحات الهبوط والحملات البريدية والمنتجات الرقمية عبر Systeme.io بخطة مجانية.',
      systemeCta: 'زيارة Systeme.io',
    },
    network: {
      eyebrow: 'SAVE ALL · ONE NETWORK',
      heading: 'استكشف أدوات شبكة SaveAll',
      subheading: 'خمس أدوات مجانية وسريعة تديرها شبكة SaveAll Network.',
      currentBadge: 'الأداة الحالية',
      openTool: 'فتح الأداة',
      tools: {
        tinksnap: 'حمّل فيديوهات تيك توك وصوت MP3 بدون علامة مائية بجودة HD/4K.',
        instagrab: 'احفظ ريلز وفيديوهات وصور إنستغرام فورًا.',
        grapgo: 'حمّل فيديوهات منصة X (تويتر) وصور GIF بنقرة واحدة.',
        pinflow: 'احفظ فيديوهات بنترست و Idea Pins والصور عالية الدقة بسهولة.',
        facesnap: 'حمّل فيديوهات فيسبوك العامة والريلز بجودة 1080p/4K.',
      },
    },
    cookie: {
      title: 'خيارات الخصوصية وملفات الارتباط',
      desc: 'يستخدم PinFlow التخزين الأساسي، وتتبع الإحالة لمدة 30 يومًا (saveall_ref_code) وإعلانات Adsterra عند موافقتك. لا نبيع أي بيانات شخصية.',
      acceptAll: 'قبول الكل',
      essentialOnly: 'الضروري فقط',
      managePrefs: 'إدارة التفضيلات',
      savePrefs: 'حفظ التفضيلات',
    },
    footer: {
      cookieSettings: 'إعدادات الخصوصية',
      disclaimer:
        'هذه الأداة خدمة مستقلة تديرها شبكة SaveAll Network وليست تابعة لأي منصة تواصل اجتماعي. يُسمح فقط بتحميل المحتوى العام المصرح به.',
      legalSummary: 'مجاني 100% للأبد · +13 للاستخدام / +18 للعوائد · بدون تخزين فيديو',
      siblingLabel: 'أدوات شبكة SaveAll',
    },
  },
  pt: {
    brandBadge: 'SAVE ALL · ONE NETWORK',
    nav: {
      downloader: 'Baixar',
      howItWorks: 'Como Funciona',
      faq: 'Dúvidas',
      guides: 'Guias',
      network: 'Ferramentas',
      light: 'Claro',
      dark: 'Escuro',
      installApp: 'Instalar App',
      steps: 'Passos',
      languageLabel: 'Selecionar idioma',
    },
    hero: {
      eyebrow: 'Downloader de Vídeos do Pinterest · 100% Grátis para Sempre',
      titlePrefix: 'Baixe vídeos do Pinterest em',
      titleAccent: 'HD e 4K puro',
      subtitle:
        'Cole qualquer link público de vídeo ou Idea Pin do Pinterest abaixo para salvar arquivos MP4 limpos e sem marca d’água.',
    },
    downloader: {
      modeVideo: 'Pin de Vídeo',
      modeIdea: 'Idea Pin',
      modeShort: 'Link pin.it',
      pasteLabel: 'Cole o link do vídeo do Pinterest',
      freeBadge: '100% Grátis para Sempre',
      pasteBtn: 'Colar',
      downloadBtn: 'Baixar',
      fetchingBtn: 'Buscando...',
      errorInvalid:
        'Insira um link público válido do Pinterest (pinterest.com/pin/... ou pin.it/...).',
      errorOtherPlatform:
        'Esse link pertence a outra plataforma. Use a ferramenta SaveAll Network correspondente abaixo.',
      errorFailed:
        'Não foi possível obter esse vídeo. Verifique se o pin é público e tente novamente.',
      readyTitle: 'Pronto: vídeo do Pinterest extraído',
      readySubtitle: 'MP4 HD / 4K original · Sem marca d’água',
      saveVideo: 'Salvar Vídeo',
      options: 'Opções',
      vipCaption: 'Oferta opcional de parceiro · Link externo 4K',
      vipButton: 'Gold VIP 4K · Desbloquear Qualidade Original',
      disclaimer:
        'Esta ferramenta é um utilitário independente operado pela SaveAll Network e não é afiliada ou patrocinada por nenhuma rede social. Baixe apenas conteúdo público próprio ou com permissão.',
    },
    resultSheet: {
      badge: 'Pronto para Salvar',
      title: 'Vídeo do Pinterest Pronto',
      subtitleVideo: 'MP4 HD / 4K original · Sem marca d’água',
      subtitleImage: 'Mídia em qualidade original · Sem marca d’água',
      downloadBtn: 'Baixar Vídeo do Pinterest',
      openStream: 'Abrir Fluxo',
      copyLink: 'Copiar Link',
      copied: 'Copiado',
    },
    features: {
      heading: 'Feito para downloads limpos do Pinterest',
      subheading:
        'Fluxo simples e fidelidade máxima: cada vídeo público é entregue na qualidade original.',
      items: [
        {
          title: 'MP4 HD e 4K Original',
          desc: 'O PinFlow extrai o fluxo nativo do Pinterest mantendo áudio e taxa de quadros originais.',
        },
        {
          title: 'Zero Marcas d’Água',
          desc: 'Salve vídeos e Idea Pins limpos para ver offline quando quiser.',
        },
        {
          title: 'iPhone, Android e PC',
          desc: 'Funciona no Safari, Chrome e Edge sem extensões ou cadastros.',
        },
        {
          title: 'Privado e Sem Armazenamento',
          desc: 'Sem contas e sem armazenar vídeos dos usuários em nossos servidores.',
        },
      ],
    },
    howItWorks: {
      heading: 'Como o PinFlow funciona',
      subheading: 'Três passos rápidos de qualquer pin público para um MP4 offline.',
      steps: [
        {
          title: 'Copie o link do Pinterest',
          desc: 'Abra qualquer pin público, toque em Compartilhar e escolha Copiar link.',
        },
        {
          title: 'Cole no PinFlow',
          desc: 'Toque em Colar acima para resolver o fluxo MP4 HD.',
        },
        {
          title: 'Salve no dispositivo',
          desc: 'Toque em Baixar Vídeo do Pinterest para salvar o arquivo offline.',
        },
      ],
    },
    faq: {
      heading: 'Perguntas frequentes',
      subheading: 'Respostas rápidas sobre formatos de vídeo, iOS Safari e links.',
      items: [
        {
          q: 'O PinFlow é gratuito para baixar vídeos do Pinterest?',
          a: 'Sim. O PinFlow é 100% grátis para sempre, sem marca d’água e sem cadastro.',
        },
        {
          q: 'O PinFlow armazena vídeos nos servidores?',
          a: 'Não. Os links públicos são processados na hora sem armazenar vídeos de usuários.',
        },
        {
          q: 'Como baixar vídeos do Pinterest no iPhone?',
          a: 'Copie o link, cole no PinFlow pelo Safari, toque em Baixar e salve em Arquivos ou Fotos.',
        },
        {
          q: 'Idea Pins e links curtos pin.it funcionam?',
          a: 'Sim, links padrão pinterest.com/pin/, Idea Pins e URLs curtas pin.it funcionam automaticamente.',
        },
      ],
    },
    guides: {
      heading: 'Guias e Tutoriais Populares',
      subheading: 'Passo a passo no iPhone, Android, Mac e Windows.',
      all: 'Todos',
      video: 'Vídeo',
      devices: 'Dispositivos',
      tips: 'Dicas',
      viewAllGuides: 'Ver todos os guias (+)',
      showLessGuides: 'Mostrar menos',
    },
    monetization: {
      sponsored: 'PATROCINADO',
      bannerPaused: 'Banner 728 × 90 pausado conforme suas preferências de cookies.',
      nativePaused: 'Recomendações patrocinadas pausadas conforme suas preferências.',
      managePrefs: 'Gerenciar Preferências',
      cookiePrefs: 'Preferências de Cookies',
      partnerBadge: 'Plataforma Parceira · Plano Gratuito',
      systemeTitle: 'Crie seu próprio site e funil automatizado grátis',
      systemeDesc:
        'Monte páginas de captura, e-mails e vendas digitais na Systeme.io no plano inicial gratuito.',
      systemeCta: 'Visitar Systeme.io',
    },
    network: {
      eyebrow: 'SAVE ALL · ONE NETWORK',
      heading: 'Explore as ferramentas SaveAll Network',
      subheading: 'Cinco utilitários gratuitos operados pela SaveAll Network.',
      currentBadge: 'Ferramenta Atual',
      openTool: 'Abrir',
      tools: {
        tinksnap: 'Baixe vídeos do TikTok e áudio MP3 sem marca d’água em HD/4K.',
        instagrab: 'Salve Reels, Vídeos, Fotos e Carrosséis do Instagram na hora.',
        grapgo: 'Baixe vídeos do X (Twitter) e GIFs rápidos em um clique.',
        pinflow: 'Salve vídeos do Pinterest, Idea Pins e imagens HD facilmente.',
        facesnap: 'Baixe vídeos públicos do Facebook, Reels e Watch em 1080p/4K.',
      },
    },
    cookie: {
      title: 'Sua privacidade e cookies',
      desc: 'O PinFlow usa armazenamento essencial, atribuição de indicação por 30 dias (saveall_ref_code) e anúncios Adsterra. Nunca vendemos dados pessoais.',
      acceptAll: 'Aceitar Tudo',
      essentialOnly: 'Apenas Essenciais',
      managePrefs: 'Preferências',
      savePrefs: 'Salvar Preferências',
    },
    footer: {
      cookieSettings: 'Configurar Cookies',
      disclaimer:
        'Esta ferramenta é um utilitário independente operado pela SaveAll Network e não é afiliada a nenhuma plataforma social. Baixe apenas conteúdo público permitido.',
      legalSummary: '100% Grátis · 13+ Serviço / 18+ Pagamentos · Zero armazenamento',
      siblingLabel: 'Ferramentas SaveAll Network',
    },
  },
};
