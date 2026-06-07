export type ProjectCategory = "sites" | "video" | "design" | "ia";

export type Project = {
  id: string;
  title: string;
  description: string;
  tag: string;
  category: ProjectCategory;
  icon: string;
  imageTheme: "audio" | "event" | "commerce" | "festival";
  imageUrl: string;
  gallery: string[];
  pdfLinks: { url: string; label: string }[];
  href: string;
  year: number;
  yearLabel: string;
  client: string;
  type: string;
  tasks: string[];
  skills: string[];
  sortOrder: number;
  published: boolean;
};

const baseProjects: Omit<Project, "category" | "imageUrl" | "gallery" | "pdfLinks">[] = [
  {
    id: "iyuno-vtk-jesus-doublage",
    title: "Doublage VTK Jesus - Iyuno",
    description:
      "Premier projet de doublage professionnel de Studio Voix d'Afrique pour un client international, de l'anglais vers le francais et le moore.",
    tag: "Audio / IA",
    icon: "MIC",
    imageTheme: "audio",
    href: "https://iyuno.com/services/dubbing",
    year: 2026,
    yearLabel: "2026",
    client: "Iyuno",
    type: "Doublage professionnel",
    tasks: [
      "Preparation du dossier de doublage avec transcription, timecodes et adaptation",
      "Separation et traitement de la piste M&E",
      "Enregistrement et direction artistique des comediens voix",
      "Mixage final stereo et 5.1 surround"
    ],
    skills: ["Doublage", "Lip-sync", "Direction artistique voix", "Mixage audio", "Localisation audiovisuelle"],
    sortOrder: 1,
    published: true
  },
  {
    id: "afd-africa-forward-demos-voix",
    title: "Enregistrement Demos Voix - Sommet Africa Forward",
    description:
      "Production des demos voix pour le film de communication du Sommet Africa Forward, avec direction de 6 comediens.",
    tag: "Audio",
    icon: "VOICE",
    imageTheme: "audio",
    href: "https://www.afd.fr",
    year: 2026,
    yearLabel: "2026",
    client: "AFD",
    type: "Enregistrement et post-production audio",
    tasks: [
      "Direction artistique de 6 comediens voix",
      "Nettoyage et traitement audio",
      "Plan de montage narratif",
      "Livraison de fichiers WAV traites"
    ],
    skills: ["Direction artistique", "Enregistrement studio", "Post-production audio", "Sound design", "iZotope RX"],
    sortOrder: 2,
    published: true
  },
  {
    id: "livre-audio-pages-voyage",
    title: "Livre Audio - Les Pages d'un Voyage",
    description:
      "Production complete d'un livre audio en francais avec enregistrement, sound design, mixage final et declinaisons courtes.",
    tag: "Audio",
    icon: "BOOK",
    imageTheme: "audio",
    href: "",
    year: 2026,
    yearLabel: "2026",
    client: "Mamadou Diabate",
    type: "Production livre audio",
    tasks: [
      "Enregistrement et direction de seance",
      "Conception de la structure sonore",
      "Creation du sound design",
      "Production de versions Shorts/Reels"
    ],
    skills: ["Livre audio", "Sound design", "Mixage audio", "Montage audio", "Adobe Audition"],
    sortOrder: 3,
    published: true
  },
  {
    id: "formation-doublage-faso-film-fonds",
    title: "Programme de Formation au Doublage - Faso Film Fonds",
    description:
      "Conception d'un programme de formation professionnelle au doublage au Burkina Faso, avec dossier soumis au Faso Film Fonds.",
    tag: "Formation",
    icon: "SVA",
    imageTheme: "festival",
    href: "",
    year: 2025,
    yearLabel: "2025-2026",
    client: "Faso Film Fonds",
    type: "Programme pedagogique et dossier institutionnel",
    tasks: [
      "Redaction du dossier de candidature",
      "Conception du programme pedagogique",
      "Elaboration du calendrier et du financement",
      "Creation de supports pedagogiques"
    ],
    skills: ["Ingenierie pedagogique", "Gestion de projet culturel", "Techniques de doublage", "Planification budgetaire"],
    sortOrder: 4,
    published: true
  },
  {
    id: "coeur-du-7e-art",
    title: "Serie Documentaire - Le Coeur du 7e Art",
    description:
      "Partenariat post-production audio pour une serie documentaire sur les coulisses du cinema burkinabe.",
    tag: "Documentaire",
    icon: "DOC",
    imageTheme: "festival",
    href: "",
    year: 2025,
    yearLabel: "2025-2026",
    client: "Troupe Theatre de l'Espoir",
    type: "Post-production audio documentaire",
    tasks: [
      "Collaboration au dossier de production",
      "Definition du role SVA en post-production",
      "Strategie de financement",
      "Coordination des besoins audio"
    ],
    skills: ["Post-production audio", "Co-production", "Doublage", "Mixage son", "Partenariats culturels"],
    sortOrder: 5,
    published: true
  },
  {
    id: "web-serie-tte",
    title: "Web Serie - Troupe Theatre de l'Espoir",
    description:
      "Projet de web serie en developpement avec intervention SVA sur le doublage, le mixage et les voix off.",
    tag: "Audio",
    icon: "WEB",
    imageTheme: "festival",
    href: "",
    year: 2025,
    yearLabel: "2025-2026",
    client: "Troupe Theatre de l'Espoir",
    type: "Post-production audio web serie",
    tasks: [
      "Consultation sur la conception audio",
      "Definition du workflow de doublage",
      "Coordination artistique",
      "Preparation des ressources techniques"
    ],
    skills: ["Post-production audio", "Doublage fiction", "Voix off", "Mixage son", "Conseil audiovisuel"],
    sortOrder: 6,
    published: true
  },
  {
    id: "une-saison-de-paix",
    title: "Une Saison de Paix - Web Serie IA",
    description:
      "Web serie originale produite avec assistance IA, explorant de nouveaux formats de production audiovisuelle en Afrique de l'Ouest.",
    tag: "IA Video",
    icon: "AI",
    imageTheme: "event",
    href: "",
    year: 2026,
    yearLabel: "2026",
    client: "Projet interne SVA",
    type: "Production audiovisuelle assistee par IA",
    tasks: [
      "Ecriture de deux episodes pilotes",
      "Creation de bibles personnages et lieux",
      "Decoupage technique et storyboard",
      "Prompts IA et dossier teaser"
    ],
    skills: ["Scenario", "Production audiovisuelle IA", "Prompt engineering", "Storytelling", "Direction artistique"],
    sortOrder: 7,
    published: true
  },
  {
    id: "communication-digitale-sva",
    title: "Communication Digitale - Studio Voix d'Afrique",
    description:
      "Conception et execution de la strategie de communication digitale de SVA sur TikTok, Instagram et Facebook.",
    tag: "Contenu",
    icon: "SVA",
    imageTheme: "event",
    href: "",
    year: 2025,
    yearLabel: "2025-2026",
    client: "Studio Voix d'Afrique",
    type: "Strategie et production de contenu digital",
    tasks: [
      "Calendrier editorial",
      "Tournage et montage de videos promotionnelles",
      "Charte graphique SVA",
      "Gestion TikTok, Instagram Reels et Facebook"
    ],
    skills: ["Strategie de contenu", "Montage video", "Identite visuelle", "Community management", "Redaction web"],
    sortOrder: 8,
    published: true
  },
  {
    id: "bonjael-ecommerce",
    title: "Identite Visuelle & Site E-commerce - Bonjael",
    description:
      "Creation de l'identite visuelle et developpement du site e-commerce WordPress/WooCommerce pour Bonjael Inc.",
    tag: "E-commerce",
    icon: "SHOP",
    imageTheme: "commerce",
    href: "https://cafeminceur.bonjael.com",
    year: 2026,
    yearLabel: "2026",
    client: "Bonjael Inc.",
    type: "Identite visuelle et e-commerce WordPress/WooCommerce",
    tasks: [
      "Conception logo et charte graphique",
      "Developpement WordPress + WooCommerce",
      "Integration paiements",
      "Optimisation UX/UI avec Elementor"
    ],
    skills: ["WordPress", "WooCommerce", "UX/UI Design", "Elementor", "Strategie de marque"],
    sortOrder: 9,
    published: true
  },
  {
    id: "festival-voix-faso",
    title: "Festival Les Voix du Faso",
    description:
      "Couverture mediatique complete du Festival Les Voix du Faso a Montreal : photo, video, mixage et contenus YouTube.",
    tag: "Festival",
    icon: "LIVE",
    imageTheme: "festival",
    href: "https://youtube.com/@LesVoixduFaso",
    year: 2025,
    yearLabel: "Juillet 2025",
    client: "Productions Voix / Festival Les Voix du Faso",
    type: "Co-production, photographie, montage video et mixage audio",
    tasks: [
      "Co-production de l'evenement",
      "Photographie de concert",
      "Montage video de performances et interviews",
      "Production de contenus YouTube"
    ],
    skills: ["Photographie evenementielle", "Montage video", "Mixage audio", "Reportage culturel", "Post-production video"],
    sortOrder: 10,
    published: true
  },
  {
    id: "sir-identite-interviews-montage",
    title: "Identite Visuelle, Interviews & Montage - SIR",
    description:
      "Mission complete de creation d'identite visuelle, realisation d'interviews, tournage et post-production video.",
    tag: "Video",
    icon: "VID",
    imageTheme: "event",
    href: "",
    year: 2025,
    yearLabel: "Mai 2025",
    client: "SIR",
    type: "Identite visuelle et production video",
    tasks: [
      "Conception de l'identite visuelle",
      "Preparation et realisation des interviews",
      "Tournage",
      "Montage et post-production"
    ],
    skills: ["Identite visuelle", "Realisation video", "Interviews", "Montage video", "Charte graphique"],
    sortOrder: 11,
    published: true
  },
  {
    id: "expedition-xpress",
    title: "Site E-commerce - Expedition Xpress",
    description: "Conception et developpement du site web professionnel pour Expedition Xpress.",
    tag: "Web",
    icon: "WEB",
    imageTheme: "commerce",
    href: "https://expeditionxpress.com",
    year: 2024,
    yearLabel: "2024-2025",
    client: "Expedition Xpress",
    type: "Conception et developpement de site web",
    tasks: ["Architecture du site", "Developpement WordPress", "Optimisation UX/UI", "SEO et performance"],
    skills: ["Developpement web", "WordPress", "UX/UI Design", "SEO"],
    sortOrder: 12,
    published: true
  },
  {
    id: "ccibc",
    title: "Site Web Institutionnel - CCIBC",
    description: "Developpement du site institutionnel pour la CCIBC avec design professionnel et optimisation SEO.",
    tag: "Web",
    icon: "WEB",
    imageTheme: "commerce",
    href: "https://ccibc.ca",
    year: 2024,
    yearLabel: "2024-2025",
    client: "CCIBC",
    type: "Site web institutionnel",
    tasks: ["Developpement WordPress", "Design institutionnel", "Optimisation SEO", "Mise en ligne"],
    skills: ["WordPress", "Design institutionnel", "UX/UI", "SEO"],
    sortOrder: 13,
    published: true
  },
  {
    id: "g-carriere",
    title: "Plateforme Web - G-Carriere",
    description: "Plateforme web dediee aux carrieres et a l'emploi, developpee en React et deployee sur Netlify.",
    tag: "Web App",
    icon: "APP",
    imageTheme: "commerce",
    href: "https://g-carriere.netlify.app",
    year: 2024,
    yearLabel: "2024-2025",
    client: "G-Carriere",
    type: "Application web",
    tasks: ["Architecture plateforme", "Developpement front-end React", "Deploiement Netlify", "Tests et livraison"],
    skills: ["React", "Netlify", "UX/UI Design", "Conception de plateforme"],
    sortOrder: 14,
    published: true
  },
  {
    id: "cie-canada",
    title: "Site Web - CIE Canada",
    description: "Developpement du site institutionnel de CIE Canada avec contenu, SEO technique et mise en ligne.",
    tag: "Web",
    icon: "WEB",
    imageTheme: "commerce",
    href: "https://cie-canada.com",
    year: 2024,
    yearLabel: "2024-2025",
    client: "CIE Canada",
    type: "Site web institutionnel",
    tasks: ["Conception WordPress", "Design institutionnel", "Contenu et pages", "SEO technique"],
    skills: ["WordPress", "Design institutionnel", "UX/UI", "Strategie digitale"],
    sortOrder: 15,
    published: true
  },
  {
    id: "abdouliatech",
    title: "Site Web - Abdoulia Tech",
    description: "Developpement du site vitrine pour Abdoulia Tech avec identite tech, UX moderne et optimisation SEO.",
    tag: "Web",
    icon: "WEB",
    imageTheme: "commerce",
    href: "https://abdouliatech.com",
    year: 2024,
    yearLabel: "2024-2025",
    client: "Abdoulia Tech",
    type: "Site vitrine WordPress",
    tasks: ["Developpement WordPress", "Identite visuelle tech", "UX/UI moderne", "SEO et performance"],
    skills: ["WordPress", "Identite de marque", "UX/UI Design", "SEO"],
    sortOrder: 16,
    published: true
  },
  {
    id: "react-bank-app",
    title: "Application Web - React Bank App",
    description: "Application web de simulation bancaire developpee en React pour demontrer un front-end moderne.",
    tag: "Web App",
    icon: "APP",
    imageTheme: "commerce",
    href: "https://react-bank-app.netlify.app",
    year: 2024,
    yearLabel: "2024-2025",
    client: "Projet portfolio",
    type: "Application front-end React",
    tasks: ["Developpement React", "Gestion d'etat", "UI responsive", "Deploiement Netlify"],
    skills: ["React.js", "JavaScript", "Netlify", "UI Design"],
    sortOrder: 17,
    published: true
  },
  {
    id: "co-meets",
    title: "Application Web - CO Meets",
    description: "Application web de mise en relation et gestion de rendez-vous developpee par CO Digitale.",
    tag: "Web App",
    icon: "APP",
    imageTheme: "commerce",
    href: "https://co-meets.netlify.app",
    year: 2024,
    yearLabel: "2024-2025",
    client: "CO Digitale",
    type: "Application web",
    tasks: ["Conception de l'application", "Developpement React", "UX/UI design", "Deploiement Netlify"],
    skills: ["React.js", "Developpement front-end", "UX/UI Design", "Netlify"],
    sortOrder: 18,
    published: true
  },
  {
    id: "creation-graphique-artistes-marques",
    title: "Creation Graphique - Artistes & Marques",
    description: "Creation de visuels graphiques pour artistes musicaux et marques : flyers, affiches, portraits et branding.",
    tag: "Design",
    icon: "ART",
    imageTheme: "event",
    href: "https://codigitale.com",
    year: 2024,
    yearLabel: "2024-2025",
    client: "Divers clients",
    type: "Design graphique et identite visuelle",
    tasks: ["Flyers et affiches", "Branding artiste", "Visuels thematiques", "Direction artistique"],
    skills: ["Design graphique", "Identite visuelle", "Photoshop", "Illustrator", "Branding"],
    sortOrder: 19,
    published: true
  },
  {
    id: "fasocovoiturage",
    title: "Application - FasoCovoiturage",
    description: "Application de covoiturage adaptee au contexte burkinabe avec architecture full-stack documentee.",
    tag: "Web App",
    icon: "APP",
    imageTheme: "commerce",
    href: "",
    year: 2026,
    yearLabel: "2026",
    client: "Projet interne / startup",
    type: "Application de covoiturage",
    tasks: ["Architecture full-stack", "API REST backend", "Front-end React", "Schema de base de donnees"],
    skills: ["Full-stack", "API REST", "React", "Node.js", "Documentation technique"],
    sortOrder: 20,
    published: true
  },
  {
    id: "montage-video-co-digitale",
    title: "Montage Video & Production de Contenu - CO Digitale",
    description: "Production et montage de videos pour marques, artistes et campagnes reseaux sociaux.",
    tag: "Video",
    icon: "VID",
    imageTheme: "event",
    href: "",
    year: 2024,
    yearLabel: "2024-2026",
    client: "Divers clients CO Digitale",
    type: "Montage video et production de contenu",
    tasks: ["Montage video", "Production Reels et TikTok", "Motion design", "Strategie reseaux sociaux"],
    skills: ["Montage video", "Production de contenu", "DaVinci Resolve", "Premiere Pro", "Strategie de contenu"],
    sortOrder: 21,
    published: true
  },
  {
    id: "site-studio-voix-afrique",
    title: "Site Web - Studio Voix d'Afrique",
    description:
      "Developpement du site officiel de Studio Voix d'Afrique, studio de doublage professionnel au Burkina Faso.",
    tag: "Web",
    icon: "SVA",
    imageTheme: "commerce",
    href: "",
    year: 2025,
    yearLabel: "2025-2026",
    client: "Studio Voix d'Afrique",
    type: "Site web vitrine",
    tasks: ["Architecture et design", "Developpement React/Vite", "Integration charte SVA", "SEO et performance"],
    skills: ["React.js", "Vite", "HTML/CSS/JS", "Developpement web", "SEO"],
    sortOrder: 22,
    published: true
  },
  {
    id: "reservation-studio-sva",
    title: "Systeme de Reservation Studio - SVA",
    description:
      "Systeme de reservation en ligne avec site client, admin web, Firebase, EmailJS et deploiement Docker.",
    tag: "DevOps",
    icon: "SYS",
    imageTheme: "commerce",
    href: "",
    year: 2025,
    yearLabel: "2025-2026",
    client: "Studio Voix d'Afrique",
    type: "Application full-stack et infrastructure Docker",
    tasks: ["Architecture full-stack", "React/TypeScript", "Firebase et EmailJS", "Docker Compose et nginx"],
    skills: ["React", "TypeScript", "Firebase", "Docker", "nginx", "Deploiement full-stack"],
    sortOrder: 23,
    published: true
  },
  {
    id: "pipeline-audio-ubuntu",
    title: "Pipeline Audio Automatise - Serveur Ubuntu",
    description:
      "Pipeline audio automatise avec rclone, ffmpeg, detection de silences, proxies et livraison SMB Windows.",
    tag: "Automation",
    icon: "AUTO",
    imageTheme: "audio",
    href: "",
    year: 2025,
    yearLabel: "2025-2026",
    client: "Studio Voix d'Afrique",
    type: "Script d'automatisation et administration systeme",
    tasks: ["Script bash pipeline_studio.sh", "Synchronisation Google Drive", "Detection de silences ffmpeg", "Livraison SMB"],
    skills: ["Bash", "ffmpeg", "rclone", "Ubuntu", "Automatisation", "Pipeline audio"],
    sortOrder: 24,
    published: true
  },
  {
    id: "infrastructure-ubuntu-sva",
    title: "Infrastructure Serveur Local Ubuntu - Studio SVA",
    description:
      "Mise en place et administration du serveur Ubuntu local du studio : Docker, PostgreSQL, agents IA, nginx et SMB.",
    tag: "DevOps",
    icon: "OPS",
    imageTheme: "commerce",
    href: "",
    year: 2025,
    yearLabel: "2025-2026",
    client: "Studio Voix d'Afrique",
    type: "Administration systeme et infrastructure DevOps",
    tasks: ["Configuration serveur Ubuntu", "Containers Docker", "PostgreSQL", "nginx reverse proxy", "Maintenance CLI"],
    skills: ["Ubuntu", "Docker", "PostgreSQL", "nginx", "DevOps", "Reseau local", "systemd"],
    sortOrder: 25,
    published: true
  },
  {
    id: "outils-internes-ia-sva",
    title: "Outils Internes IA - Studio SVA",
    description:
      "Developpement et deploiement d'outils IA internes pour automatiser les workflows du studio et assister la production.",
    tag: "Agentic AI",
    icon: "AI",
    imageTheme: "event",
    href: "",
    year: 2025,
    yearLabel: "2025-2026",
    client: "Studio Voix d'Afrique",
    type: "Outils IA internes et agents",
    tasks: ["Configuration d'agents IA", "Directives AGENTS.md", "Integration OpenAI API", "Skills IA personnalises"],
    skills: ["Agentic AI", "OpenAI API", "Claude API", "Prompt engineering", "Automatisation IA", "Deploiement local"],
    sortOrder: 26,
    published: true
  }
];

const categoryById: Record<string, ProjectCategory> = {
  "iyuno-vtk-jesus-doublage": "ia",
  "afd-africa-forward-demos-voix": "video",
  "livre-audio-pages-voyage": "video",
  "formation-doublage-faso-film-fonds": "ia",
  "coeur-du-7e-art": "video",
  "web-serie-tte": "video",
  "une-saison-de-paix": "ia",
  "communication-digitale-sva": "video",
  "bonjael-ecommerce": "sites",
  "festival-voix-faso": "video",
  "sir-identite-interviews-montage": "video",
  "expedition-xpress": "sites",
  ccibc: "sites",
  "g-carriere": "sites",
  "cie-canada": "sites",
  abdouliatech: "sites",
  "react-bank-app": "sites",
  "co-meets": "sites",
  "creation-graphique-artistes-marques": "design",
  fasocovoiturage: "sites",
  "montage-video-co-digitale": "video",
  "site-studio-voix-afrique": "sites",
  "reservation-studio-sva": "ia",
  "pipeline-audio-ubuntu": "ia",
  "infrastructure-ubuntu-sva": "ia",
  "outils-internes-ia-sva": "ia"
};

const imageByCategory: Record<ProjectCategory, string> = {
  sites: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
  video: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=80",
  design: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
  ia: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80"
};

const imageById: Record<string, string> = {
  "bonjael-ecommerce": "/assets/brand-identity/bonjael-p1-page-1.jpg",
  ccibc: "/assets/brand-identity/ccibc-option-2-page-1.jpg"
};

const galleryById: Record<string, string[]> = {
  "bonjael-ecommerce": [
    "/assets/brand-identity/bonjael-p1-page-1.jpg",
    "/assets/brand-identity/bonjael-p1-page-2.jpg",
    "/assets/brand-identity/bonjael-p1-page-3.jpg",
    "/assets/brand-identity/bonjael-p1-page-4.jpg",
    "/assets/brand-identity/bonjael-p2-page-1.jpg",
    "/assets/brand-identity/bonjael-p2-page-2.jpg",
    "/assets/brand-identity/bonjael-p2-page-3.jpg",
    "/assets/brand-identity/bonjael-p2-page-4.jpg"
  ],
  ccibc: [
    "/assets/brand-identity/ccibc-option-2-page-1.jpg",
    "/assets/brand-identity/ccibc-option-2-page-2.jpg",
    "/assets/brand-identity/ccibc-option-2-page-3.jpg",
    "/assets/brand-identity/ccibc-option-2-page-4.jpg"
  ]
};

const pdfLinksById: Record<string, { url: string; label: string }[]> = {
  "bonjael-ecommerce": [
    {
      url: "/assets/brand-identity/bonjael-charte-proposition-1.pdf",
      label: "Charte graphique Bonjael - proposition 1"
    },
    {
      url: "/assets/brand-identity/bonjael-charte-proposition-2.pdf",
      label: "Charte graphique Bonjael - proposition 2"
    }
  ],
  ccibc: [
    {
      url: "/assets/brand-identity/ccibc-option-2.pdf",
      label: "Option identite visuelle CCIBC"
    }
  ]
};

function screenshotUrl(href: string): string {
  return `https://image.thum.io/get/width/1200/crop/800/${href}`;
}

export const projects: Project[] = baseProjects.map((project) => {
  const category = categoryById[project.id] ?? "sites";
  const hasWebsitePreview = category === "sites" && project.href.startsWith("https://");
  return {
    ...project,
    category,
    imageUrl: imageById[project.id] ?? (hasWebsitePreview ? screenshotUrl(project.href) : imageByCategory[category]),
    gallery: galleryById[project.id] ?? [],
    pdfLinks: pdfLinksById[project.id] ?? []
  };
});
