export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://www.ajfic.org'

export type SeoPage = 'home' | 'about' | 'platform' | 'adhesion' | 'contact' | 'sponsoring'

export interface SeoMeta {
  path: string
  title: string
  description: string
}

export const SEO_PAGES: Record<SeoPage, SeoMeta> = {
  home: {
    path: '/',
    title: "AJFIC – Association des Jeunes Juristes et Fiscalistes du Cameroun",
    description:
      "Découvrez l'AJFIC, l'Association des Jeunes Juristes et Fiscalistes du Cameroun : missions, activités, publications scientifiques, adhésion et partenariat à Yaoundé.",
  },
  about: {
    path: '/a-propos',
    title: "À propos de l'AJFIC – Missions, commissions et bureau exécutif",
    description:
      "Histoire, mission, commissions permanentes, déontologie et équipe de l'AJFIC, l'association des jeunes juristes et fiscalistes du Cameroun basée à Yaoundé.",
  },
  platform: {
    path: '/publication-scientifique',
    title: 'Publication scientifique AJFIC – Analyses juridiques et fiscales',
    description:
      "Articles, analyses juridiques et fiscales et ressources publiés par l'AJFIC pour les praticiens du droit et de la fiscalité au Cameroun.",
  },
  adhesion: {
    path: '/adhesion',
    title: "Adhérer à l'AJFIC – Inscription des jeunes juristes et fiscalistes",
    description:
      "Rejoignez l'AJFIC : types d'adhésion, droits d'adhésion, cotisations et pièces justificatives pour les étudiants et jeunes professionnels du droit au Cameroun.",
  },
  contact: {
    path: '/contact',
    title: "Contact AJFIC – Coordonnées, adresse et réseaux sociaux",
    description:
      "Contactez l'AJFIC à Yaoundé : siège social, email contact@ajfic.org, téléphone, WhatsApp et réseaux sociaux de l'association.",
  },
  sponsoring: {
    path: '/partenariat',
    title: "Devenir partenaire de l'AJFIC – Sponsoring et mécénat",
    description:
      "Soutenez l'AJFIC et la jeunesse juridique et fiscale du Cameroun : offres de partenariat, visibilité et accompagnement des entreprises et institutions.",
  },
}
