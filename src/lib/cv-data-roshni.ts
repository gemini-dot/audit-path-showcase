import type { Language } from '@/lib/cv-data';

// Resume content of Roshni CHINASAMY, taken from her 2024 CV.
export const roshniEmail = 'roshni@chinasamy.com';
export const roshniPhone = '06.58.35.25.99';
export const roshniPhoneHref = 'tel:+33658352599';

const frenchExperiences = [
  {
    id: 'responsable-interventions', period: '2023 — Aujourd’hui', dates: 'Janvier 2023 — Aujourd’hui · CDI', company: 'SUEZ', companyDetail: 'Brétigny-sur-Orge', role: 'Responsable d’interventions', current: true,
    summary: 'Gérer un parc de 180 engins de travaux publics et en piloter la maintenance.',
    details: ['Gestion d’un parc de 180 engins TP.', 'Pilotage de la maintenance, du préventif et du réglementaire.'],
    tags: ['Parc de 180 engins TP', 'Maintenance préventive', 'Réglementaire'],
  },
  {
    id: 'assistante-technique', period: '2018 — 2022', dates: 'Février 2018 — Décembre 2022 · CDI', company: 'SUEZ', companyDetail: 'Brétigny-sur-Orge', role: 'Assistante technique', current: false,
    summary: 'Près de cinq années d’appui technique, avant la prise de responsabilité des interventions.',
    details: [], tags: ['Support technique', 'Gestion administrative'],
  },
  {
    id: 'assistante-commerciale', period: '2010 — 2018', dates: 'Août 2010 — Janvier 2018 · CDI', company: 'ENGIE', companyDetail: 'Brétigny-sur-Orge', role: 'Assistante commerciale', current: false,
    summary: 'Plus de sept années au service de l’activité commerciale.',
    details: [], tags: ['Appui commercial', 'Service clients'],
  },
  {
    id: 'responsable-projets', period: '2008 — 2010', dates: 'Octobre 2008 — Juillet 2010 · CDI', company: 'MEGAMARK', companyDetail: 'Montreuil', role: 'Responsable de projets', current: false,
    summary: 'Conduite de projets de bout en bout.',
    details: [], tags: ['Gestion de projets'],
  },
  {
    id: 'assistante-adv', period: '2006 — 2008', dates: 'Octobre 2006 — Octobre 2008 · CDI', company: 'HUSQVARNA', companyDetail: 'Courbevoie', role: 'Assistante ADV', current: false,
    summary: 'Administration des ventes.',
    details: [], tags: ['Administration des ventes'],
  },
  {
    id: 'chargee-clientele', period: '2004 — 2006', dates: 'Septembre 2004 — Octobre 2006 · CDI', company: 'GL EVENTS', companyDetail: 'Mitry-Mory', role: 'Chargée de clientèle événementiel', current: false,
    summary: 'Premier poste, au contact direct des clients dans l’événementiel.',
    details: [], tags: ['Événementiel', 'Relation client'],
  },
];

const englishExperiences: typeof frenchExperiences = [
  {
    id: 'responsable-interventions', period: '2023 — Present', dates: 'January 2023 — Present · Permanent contract', company: 'SUEZ', companyDetail: 'Brétigny-sur-Orge', role: 'Field Operations Manager', current: true,
    summary: 'Manage a fleet of 180 construction machines and oversee its maintenance.',
    details: ['Management of a fleet of 180 construction machines.', 'Oversight of maintenance, preventive servicing and regulatory inspections.'],
    tags: ['Fleet of 180 machines', 'Preventive maintenance', 'Regulatory compliance'],
  },
  {
    id: 'assistante-technique', period: '2018 — 2022', dates: 'February 2018 — December 2022 · Permanent contract', company: 'SUEZ', companyDetail: 'Brétigny-sur-Orge', role: 'Technical Assistant', current: false,
    summary: 'Nearly five years of technical support, before taking charge of field operations.',
    details: [], tags: ['Technical support', 'Administration'],
  },
  {
    id: 'assistante-commerciale', period: '2010 — 2018', dates: 'August 2010 — January 2018 · Permanent contract', company: 'ENGIE', companyDetail: 'Brétigny-sur-Orge', role: 'Sales Assistant', current: false,
    summary: 'More than seven years supporting sales activity.',
    details: [], tags: ['Sales support', 'Customer service'],
  },
  {
    id: 'responsable-projets', period: '2008 — 2010', dates: 'October 2008 — July 2010 · Permanent contract', company: 'MEGAMARK', companyDetail: 'Montreuil', role: 'Project Manager', current: false,
    summary: 'End-to-end project management.',
    details: [], tags: ['Project management'],
  },
  {
    id: 'assistante-adv', period: '2006 — 2008', dates: 'October 2006 — October 2008 · Permanent contract', company: 'HUSQVARNA', companyDetail: 'Courbevoie', role: 'Sales Administration Assistant', current: false,
    summary: 'Sales administration.',
    details: [], tags: ['Sales administration'],
  },
  {
    id: 'chargee-clientele', period: '2004 — 2006', dates: 'September 2004 — October 2006 · Permanent contract', company: 'GL EVENTS', companyDetail: 'Mitry-Mory', role: 'Events Account Officer', current: false,
    summary: 'First role, working directly with clients in the events industry.',
    details: [], tags: ['Events', 'Client relations'],
  },
];

export function getRoshniExperiences(language: Language) { return language === 'en' ? englishExperiences : frenchExperiences; }

export const roshniCategories = ['Toutes', 'Pilotage', 'Gestion', 'Relationnel'] as const;
export type RoshniCategory = typeof roshniCategories[number];
export const roshniCategoryLabels: Record<RoshniCategory, string> = { 'Toutes': 'All', 'Pilotage': 'Operations', 'Gestion': 'Administration', 'Relationnel': 'People skills' };

const skills: { name: string; english: string; category: RoshniCategory }[] = [
  { name: 'Pilotage d’activité', english: 'Operations management', category: 'Pilotage' },
  { name: 'Gestion de parc d’engins TP', english: 'Construction fleet management', category: 'Pilotage' },
  { name: 'Maintenance & préventif', english: 'Maintenance & preventive servicing', category: 'Pilotage' },
  { name: 'Suivi réglementaire', english: 'Regulatory follow-up', category: 'Pilotage' },
  { name: 'Prise de décision', english: 'Decision-making', category: 'Pilotage' },
  { name: 'Sens de l’organisation', english: 'Organisational skills', category: 'Pilotage' },
  { name: 'Gestion administrative', english: 'Administrative management', category: 'Gestion' },
  { name: 'Pack Office', english: 'Microsoft Office', category: 'Gestion' },
  { name: 'Capacité d’analyse', english: 'Analytical skills', category: 'Gestion' },
  { name: 'Respect des règles', english: 'Compliance with rules', category: 'Gestion' },
  { name: 'Service clients', english: 'Customer service', category: 'Relationnel' },
  { name: 'Aisance relationnelle', english: 'Interpersonal skills', category: 'Relationnel' },
  { name: 'Communication écrite et orale', english: 'Written & verbal communication', category: 'Relationnel' },
  { name: 'Sens de l’adaptation', english: 'Adaptability', category: 'Relationnel' },
  { name: 'Esprit d’initiative', english: 'Initiative', category: 'Relationnel' },
];

export function getRoshniSkills(category: RoshniCategory, language: Language) {
  return skills
    .filter(skill => category === 'Toutes' || skill.category === category)
    .map(skill => ({ name: language === 'en' ? skill.english : skill.name, category: skill.category }));
}

export function getRoshniEducation(language: Language) {
  return language === 'en'
    ? [
      { years: '2023 — Ongoing', title: 'MBA in Business Negotiation & Strategic Sales', school: 'Studi' },
      { years: '2003 — 2004', title: 'Bachelor’s degree in Business Management', school: 'CEFIRE · Paris X' },
      { years: '2002 — 2003', title: 'BTS in Sales (French two-year higher education diploma)', school: 'Lycée Honoré de Balzac · Mitry-Mory' },
      { years: '2000 — 2001', title: 'Baccalaureate in Economics & Social Sciences', school: 'Lycée Charles de Gaulle · Longperrier' },
    ]
    : [
      { years: '2023 — En cours', title: 'MBA Business Négociation et ventes stratégiques', school: 'Studi' },
      { years: '2003 — 2004', title: 'Licence Management et Gestion des Entreprises', school: 'CEFIRE · Paris X' },
      { years: '2002 — 2003', title: 'BTS Force de vente', school: 'Lycée Honoré de Balzac · Mitry-Mory' },
      { years: '2000 — 2001', title: 'Baccalauréat Économique et social', school: 'Lycée Charles de Gaulle · Longperrier' },
    ];
}

export const roshniCopy = {
  fr: {
    title: 'Roshni CHINASAMY — Responsable d’interventions',
    description: 'Le parcours de Roshni CHINASAMY : pilotage d’activité, gestion d’un parc de 180 engins TP, gestion administrative et service clients.',
    nav: ['Profil', 'Parcours', 'Expertises', 'Formation'], home: 'Roshni Chinasamy, accueil', contact: 'Prenons contact', closeMenu: 'Fermer le menu', openMenu: 'Ouvrir le menu', mainNav: 'Navigation principale', mobileNav: 'Navigation mobile',
    eyebrow: 'PILOTAGE · MAINTENANCE · SERVICE CLIENTS', role: ['Responsable d’interventions', 'Pilotage d’activité & gestion de parc'], heroDescription: ['Le sens de l’organisation. Le goût du terrain.', 'Au service de la continuité des opérations.'], download: 'Télécharger mon CV', discover: 'Découvrir mon parcours', location: 'Île-de-France', caption: 'Organisation. Adaptation. Initiative.', discoverProfile: 'Découvrir le profil',
    credentialsLabel: 'Repères professionnels', years: 'années d’expérience', auditRisk: '180 engins TP', transversal: 'un parc piloté au quotidien', international: 'Technique & Commercial', borders: 'une double culture métier', excellence: 'Maintenance, préventif & réglementaire',
    profileLabel: '01 / PROFIL', profileHeading: ['L’exigence du terrain.', 'Le sens du service.'], intro: ['Événementiel, aéronautique, engins de travaux publics : mon parcours s’est construit dans des univers variés, avec un même fil conducteur.', 'J’y ai développé des compétences solides en pilotage d’activité, en gestion administrative et en service clients. Chez SUEZ, je gère aujourd’hui un parc de 180 engins TP et j’en pilote la maintenance, le préventif et le réglementaire.'],
    careerLabel: '02 / PARCOURS', careerHeading: 'Un parcours, une progression.', oldest: 'Du premier au plus récent', newest: 'Du plus récent au premier', current: 'EN POSTE',
    expertiseLabel: '03 / EXPERTISES', expertiseHeading: 'Organiser. Piloter. Accompagner.', expertiseAside: ['Des compétences complémentaires,', 'une même exigence de qualité.'], categoriesLabel: 'Catégories de compétences', expertiseNote: 'Des compétences forgées sur le terrain, de la relation client au pilotage de la maintenance.',
    educationLabel: '04 / FORMATION', educationHeading: 'Apprendre, toujours.', languagesLabel: 'LANGUES', languagesHeading: 'Un regard ouvert.', languages: [{ name: 'Français', level: 'Natif', className: 'native' }, { name: 'Anglais', level: 'Courant', className: 'fluent' }],
    contactLabel: '05 / CONTACT', contactHeading: ['Échangeons sur', 'vos projets'], contactDescription: ['Pilotage d’activité, gestion de parc, service clients.', 'Les conversations qui font avancer commencent ici.'], message: 'Envoyer un message', portraitAlt: 'Portrait de Roshni Chinasamy', photoAlt: 'Roshni Chinasamy en veste noire', shortRole: 'Responsable d’interventions', linkedin: 'Retrouvons-nous sur LinkedIn', copied: 'Adresse copiée', copy: 'Copier l’adresse e-mail', copyError: 'Copie indisponible. Adresse :', top: 'Retour en haut',
  },
  en: {
    title: 'Roshni CHINASAMY — Field Operations Manager',
    description: 'Explore Roshni CHINASAMY’s experience in operations management, a fleet of 180 construction machines, administration and customer service.',
    nav: ['Profile', 'Experience', 'Expertise', 'Education'], home: 'Roshni Chinasamy, home', contact: 'Get in touch', closeMenu: 'Close menu', openMenu: 'Open menu', mainNav: 'Main navigation', mobileNav: 'Mobile navigation',
    eyebrow: 'OPERATIONS · MAINTENANCE · CUSTOMER SERVICE', role: ['Field Operations Manager', 'Operations & fleet management'], heroDescription: ['A talent for organisation. A hands-on mindset.', 'Keeping operations running.'], download: 'Download my CV', discover: 'Explore my experience', location: 'Greater Paris area', caption: 'Organisation. Adaptability. Initiative.', discoverProfile: 'Explore the profile',
    credentialsLabel: 'Professional highlights', years: 'years of experience', auditRisk: '180 machines', transversal: 'a fleet managed day to day', international: 'Technical & Commercial', borders: 'two complementary backgrounds', excellence: 'Maintenance, prevention & regulatory compliance',
    profileLabel: '01 / PROFILE', profileHeading: ['Field-tested rigour.', 'A sense of service.'], intro: ['Events, aeronautics, construction machinery: my career has been built across varied industries, with one common thread.', 'Along the way I have developed solid skills in operations management, administration and customer service. At SUEZ, I now manage a fleet of 180 construction machines and oversee its maintenance, preventive servicing and regulatory inspections.'],
    careerLabel: '02 / EXPERIENCE', careerHeading: 'A career built on progress.', oldest: 'Oldest to newest', newest: 'Newest to oldest', current: 'CURRENT ROLE',
    expertiseLabel: '03 / EXPERTISE', expertiseHeading: 'Organise. Manage. Support.', expertiseAside: ['Complementary skills,', 'a shared commitment to quality.'], categoriesLabel: 'Skill categories', expertiseNote: 'Skills shaped in the field, from client relations to maintenance management.',
    educationLabel: '04 / EDUCATION', educationHeading: 'Always learning.', languagesLabel: 'LANGUAGES', languagesHeading: 'An open outlook.', languages: [{ name: 'French', level: 'Native', className: 'native' }, { name: 'English', level: 'Fluent', className: 'fluent' }],
    contactLabel: '05 / CONTACT', contactHeading: ['Let’s discuss', 'your projects'], contactDescription: ['Operations management, fleet management, customer service.', 'Conversations that move things forward start here.'], message: 'Send a message', portraitAlt: 'Portrait of Roshni Chinasamy', photoAlt: 'Roshni Chinasamy wearing a black blazer', shortRole: 'Field Operations Manager', linkedin: 'Connect with me on LinkedIn', copied: 'Email copied', copy: 'Copy email address', copyError: 'Copy unavailable. Email:', top: 'Back to top',
  },
};
