/**
 * CONTENU DU SITE - LE RÊVE D'ALEXIA
 *
 * Ce fichier contient tout le texte et la structure du site.
 * Pour modifier le contenu sans passer par le mode édition,
 * vous pouvez éditer ce fichier directement, puis re-déployer sur GitHub Pages.
 *
 * ⚠️  Mot de passe admin : alexia2026
 */

window.SITE_CONTENT = {

  /* ──────────────────── PARAMÈTRES GLOBAUX ──────────────────── */
  meta: {
    title:       "Le Rêve d'Alexia",
    description: "Association pour l'aide aux personnes handicapées moteurs",
    email:       "contact@lerevedalexia.fr",
    phone:       "",
    facebook:    "https://www.facebook.com/lerevedalexia",
    adminPassword: "alexia2026"
  },

  /* ──────────────────── NAVIGATION ──────────────────── */
  nav: [
    { label: "Accueil", href: "index.html" },
    {
      label: "L'Association",
      children: [
        { label: "Présentation",           href: "presentation.html" },
        { label: "Nos Objectifs",          href: "presentation.html#objectifs" },
        { label: "Mot du Président",       href: "presentation.html#president" },
        { label: "Conseil d'Administration", href: "presentation.html#ca" },
        { label: "Statuts",                href: "presentation.html#statuts" }
      ]
    },
    {
      label: "Alexia",
      children: [
        { label: "Son histoire",           href: "alexia.html" },
        { label: "Ses thérapies",          href: "therapies.html" },
        { label: "Ses progrès (vidéos)",   href: "galerie.html#videos" },
        { label: "Témoignages",            href: "alexia.html#temoignages" }
      ]
    },
    { label: "Galerie",   href: "galerie.html" },
    { label: "Agenda",    href: "agenda.html" },
    { label: "La Presse", href: "presse.html" },
    { label: "Contact",   href: "contact.html" },
    { label: "💛 Faire un don", href: "contact.html#don", highlight: true }
  ],

  /* ──────────────────── PIED DE PAGE ──────────────────── */
  footer: {
    description: "Association Loi 1901 fondée en 2012, inscrite au Registre des Associations du Tribunal de Mulhouse le 11 Mai 2012 (Volume 89, Folio n°74).",
    links: [
      { label: "Accueil",          href: "index.html" },
      { label: "Présentation",     href: "presentation.html" },
      { label: "Histoire d'Alexia", href: "alexia.html" },
      { label: "Faire un don",     href: "contact.html#don" },
      { label: "Contact",          href: "contact.html" },
      { label: "Mentions légales", href: "mentions.html" }
    ],
    copyright: "© 2026 Le Rêve d'Alexia – Tous droits réservés."
  },

  /* ══════════════════════════════════════════════════════════════
     PAGES
     Chaque page contient un tableau de « sections ».
     
     Types de sections disponibles :
       "hero"      → Grande bannière d'accueil (titre + sous-titre + bouton)
       "text"      → Titre + texte simple (HTML autorisé)
       "two-col"   → Deux colonnes : texte gauche, texte/image droite
       "cards"     → Grille de cartes (tableau « items »)
       "banner"    → Bandeau coloré avec citation ou message fort
       "timeline"  → Liste chronologique (tableau « items »)
       "gallery"   → Grille de photos (tableau « items »)
       "contact"   → Formulaire de contact
  ══════════════════════════════════════════════════════════════ */

  pages: {

    /* ── INDEX ── */
    "index": {
      title: "Accueil",
      sections: [
        {
          id: "hero-accueil",
          type: "hero",
          title: "Le Rêve d'Alexia",
          subtitle: "« Sans vous nous ne serions rien »",
          content: "Association dédiée à l'aide aux personnes handicapées moteurs et à leurs familles.",
          buttonLabel: "Découvrir notre association",
          buttonHref: "presentation.html",
          buttonLabel2: "💛 Faire un don",
          buttonHref2: "contact.html#don",
          bgColor: "#6D28D9",
          image: ""
        },
        {
          id: "actualites",
          type: "cards",
          title: "Actualités",
          bgColor: "#F9FAFB",
          items: [
            {
              icon: "🏌️",
              title: "Tournoi de Golf 2025",
              content: "Tournoi de golf au profit de l'Association le <strong>dimanche 31 Août</strong> au Golf de Rougemont-le-Château."
            },
            {
              icon: "🧠",
              title: "Thérapie Biofeedback – USA",
              content: "Séances de Biofeedback aux USA pour Alexia du <strong>4 au 22 Août 2025</strong>."
            },
            {
              icon: "📢",
              title: "Suivez-nous sur Facebook",
              content: "Retrouvez toutes nos actualités, événements et nouvelles d'Alexia sur notre page Facebook."
            }
          ]
        },
        {
          id: "quote-accueil",
          type: "banner",
          content: "Merci à toutes les personnes qui organisent des événements pour nous, les membres et bénévoles de l'association, les donateurs et toutes les personnes qui nous permettent de financer les soins et thérapies d'Alexia.",
          bgColor: "#4C1D95",
          textColor: "#FFFFFF"
        },
        {
          id: "objectifs-home",
          type: "cards",
          title: "Nos Objectifs",
          bgColor: "#FFFFFF",
          items: [
            {
              icon: "🤝",
              title: "Soutien aux familles",
              content: "Accompagner les familles dans leurs démarches administratives et leur apporter un soutien moral."
            },
            {
              icon: "💊",
              title: "Aide financière",
              content: "Financer les soins, appareillages et thérapies non pris en charge en France."
            },
            {
              icon: "📖",
              title: "Informer & Sensibiliser",
              content: "Faire connaître les thérapies existantes, parallèles à la médecine traditionnelle."
            }
          ]
        },
        {
          id: "cta-don",
          type: "banner",
          title: "Vous souhaitez nous aider ?",
          content: "Chaque don, aussi petit soit-il, nous permet de continuer à financer les thérapies d'Alexia et d'aider d'autres familles.",
          buttonLabel: "💛 Faire un don",
          buttonHref: "contact.html#don",
          bgColor: "#F59E0B",
          textColor: "#1F2937"
        }
      ]
    },

    /* ── PRÉSENTATION ── */
    "presentation": {
      title: "Présentation de l'Association",
      sections: [
        {
          id: "pres-hero",
          type: "hero",
          title: "L'Association",
          subtitle: "Le Rêve d'Alexia",
          content: "Une association Loi 1901 fondée par la famille d'Alexia en 2012.",
          bgColor: "#6D28D9",
          image: ""
        },
        {
          id: "pres-intro",
          type: "text",
          title: "Qui sommes-nous ?",
          content: "<p>L'association <strong>Le Rêve d'Alexia</strong> a été fondée en 2012 par la famille d'Alexia, jeune fille atteinte d'un <strong>handicap moteur</strong> depuis la naissance.</p><p>Face au peu de prise en charge du handicap en France, la famille a décidé de créer cette association afin de lever des fonds pour financer des thérapies non remboursées, et d'aider d'autres familles dans la même situation.</p><p>L'association a été inscrite au Registre des Associations du Tribunal de Mulhouse le <strong>11 Mai 2012</strong> sous le Volume 89, Folio n°74.</p>",
          bgColor: "#FFFFFF"
        },
        {
          id: "objectifs",
          type: "cards",
          title: "Nos Objectifs",
          bgColor: "#F9FAFB",
          items: [
            {
              icon: "🤝",
              title: "Aide aux personnes handicapées",
              content: "Aider les personnes handicapées moteurs et leurs familles dans les démarches administratives et moralement."
            },
            {
              icon: "💰",
              title: "Soutien financier",
              content: "Soutenir financièrement (selon les moyens de l'association) les soins, appareillages et thérapies non couverts en France."
            },
            {
              icon: "🌍",
              title: "Informer",
              content: "Informer et faire connaître les thérapies existantes, en France et à l'international, pouvant aider les personnes handicapées moteurs."
            }
          ]
        },
        {
          id: "president",
          type: "two-col",
          title: "Mot du Président",
          content: "<p>Chers amis, donateurs, bénévoles,</p><p>Depuis la création de l'association en 2012, nous avons la chance de pouvoir compter sur des personnes extraordinaires qui nous soutiennent sans relâche.</p><p>Grâce à vous, Alexia a pu bénéficier de nombreuses thérapies qui ont contribué à améliorer sa qualité de vie. Et nous espérons continuer à aider d'autres familles qui, comme nous, font face au manque de prise en charge du handicap.</p><p>Un immense merci à chacun d'entre vous.</p><em>— Le Président de l'Association</em>",
          imageAlt: "Le Président",
          image: "",
          bgColor: "#FFFFFF"
        },
        {
          id: "ca",
          type: "text",
          title: "Conseil d'Administration",
          content: "<p>Les membres du Conseil d'Administration se réunissent régulièrement pour décider des actions à mener et des soutiens à apporter.</p><p>Ils aident les enfants et adultes handicapés moteurs et leurs familles, en les soutenant moralement et en les aidant dans les tâches administratives. Ils leur transmettent certaines informations et les soutiennent financièrement (en fonction des moyens de l'association, après décision du Conseil d'Administration).</p>",
          bgColor: "#F9FAFB"
        },
        {
          id: "statuts",
          type: "text",
          title: "Statuts de l'Association",
          content: "<p>L'association est régie par la loi du 1er juillet 1901 et le décret du 16 août 1901.</p><p>Elle a pour objet d'aider les personnes handicapées moteurs et leurs familles, de financer leurs soins et thérapies, et d'informer sur les thérapies existantes.</p><p>Pour obtenir une copie complète des statuts, veuillez nous contacter.</p>",
          bgColor: "#FFFFFF"
        }
      ]
    },

    /* ── ALEXIA ── */
    "alexia": {
      title: "Alexia – Son Histoire",
      sections: [
        {
          id: "alexia-hero",
          type: "hero",
          title: "Alexia vous raconte…",
          subtitle: "Son histoire, sa vie, ses combats",
          content: "Depuis ma naissance, je me bats chaque jour pour avancer. Voici mon histoire.",
          bgColor: "#6D28D9"
        },
        {
          id: "alexia-naissance",
          type: "text",
          title: "De ma naissance à 2014",
          content: "<p>Je m'appelle Alexia, je suis née avec un <strong>handicap moteur</strong> qui affecte mes mouvements depuis la naissance.</p><p>Mes parents ont tout fait pour m'aider à avancer. Grâce à eux et aux nombreuses thérapies qu'ils ont financées, j'ai pu faire d'énormes progrès.</p><p>Chaque petit pas est une victoire. Chaque jour est un nouveau défi que je relève avec courage et détermination.</p>",
          bgColor: "#FFFFFF"
        },
        {
          id: "alexia-2015-2016",
          type: "text",
          title: "Janvier 2015 à fin 2016",
          content: "<p>Ces deux années ont été marquées par de nouvelles thérapies et de belles avancées. Les séances de Biofeedback ont commencé à porter leurs fruits.</p><p>J'ai aussi pu participer à des camps de rééducation à l'étranger, notamment en Espagne, ce qui a été une expérience extraordinaire.</p>",
          bgColor: "#F9FAFB"
        },
        {
          id: "alexia-2017-2019",
          type: "text",
          title: "Janvier 2017 à fin 2019",
          content: "<p>La période 2017-2019 a été riche en thérapies et en progrès. Les séances de Biofeedback se sont poursuivies et les résultats sont de plus en plus visibles.</p>",
          bgColor: "#FFFFFF"
        },
        {
          id: "alexia-2020-2023",
          type: "text",
          title: "Janvier 2020 à fin 2023",
          content: "<p>En 2020, Alexia a subi une opération du genou valgus à Bâle. En 2021, une reconstruction des pieds avec allongement des tendons. En 2022, une opération en urgence de la moelle épinière.</p><p>Malgré ces épreuves, Alexia reste positive et continue ses thérapies avec courage.</p>",
          bgColor: "#F9FAFB"
        },
        {
          id: "alexia-2024",
          type: "text",
          title: "Janvier 2024 – aujourd'hui",
          content: "<p>En 2024, Alexia a débuté des séances de <strong>Neurofeedback</strong>, une nouvelle approche thérapeutique prometteuse. Les premiers résultats sont encourageants !</p><p>En 2025, direction les États-Unis pour des séances de Biofeedback intensives du 4 au 22 Août.</p>",
          bgColor: "#FFFFFF"
        },
        {
          id: "temoignages",
          type: "text",
          title: "Témoignages",
          content: "<p>Nombreuses sont les personnes qui ont côtoyé Alexia et qui témoignent de son courage, de sa détermination et de sa joie de vivre malgré les difficultés.</p><blockquote>« Alexia est un exemple de courage et de positivité. Elle inspire tous ceux qui la connaissent. »<br>— Un proche de la famille</blockquote>",
          bgColor: "#F9FAFB"
        }
      ]
    },

    /* ── THÉRAPIES ── */
    "therapies": {
      title: "Les Thérapies",
      sections: [
        {
          id: "therapies-hero",
          type: "hero",
          title: "Les Thérapies",
          subtitle: "Un parcours de soins au-delà des frontières",
          content: "Présentation des thérapies suivies par Alexia et financées par l'association.",
          bgColor: "#6D28D9"
        },
        {
          id: "handicap-def",
          type: "two-col",
          title: "Le Handicap Moteur – Qu'est-ce que c'est ?",
          content: "<p>Le <strong>handicap moteur</strong> recouvre l'ensemble des troubles pouvant entraîner une atteinte partielle ou totale de la motricité, notamment des membres supérieurs et/ou inférieurs (difficultés pour se déplacer, conserver ou changer une position, prendre et manipuler, effectuer certains gestes).</p><p>Ces limitations peuvent survenir à la suite d'une maladie, d'un accident, ou être présentes dès la naissance.</p>",
          image: "",
          bgColor: "#FFFFFF"
        },
        {
          id: "symptomes",
          type: "text",
          title: "Les Symptômes",
          content: "<p>Le handicap moteur se manifeste de différentes façons selon les personnes :</p><ul><li>Difficultés à marcher ou à se déplacer</li><li>Manque de coordination des mouvements</li><li>Faiblesse musculaire</li><li>Spasticité (muscles trop tendus)</li><li>Difficultés à saisir des objets</li></ul>",
          bgColor: "#F9FAFB"
        },
        {
          id: "timeline-therapies",
          type: "timeline",
          title: "Les Thérapies d'Alexia",
          bgColor: "#FFFFFF",
          items: [
            { year: "2012", title: "Myotenofasciotomie – Barcelone", content: "Première intervention chirurgicale majeure à Barcelone pour améliorer la mobilité." },
            { year: "2013", title: "Biofeedback", content: "Début des séances de Biofeedback, une thérapie qui permet de mieux contrôler ses muscles grâce au retour visuel ou sonore." },
            { year: "2014", title: "MEDEK + Laserponcture + Biofeedback", content: "Intensification des thérapies avec l'ajout du MEDEK (méthode de réhabilitation intensive) et de la laserponcture." },
            { year: "2015-2019", title: "Biofeedback continu + Laserponcture", content: "Poursuite des thérapies avec des séances régulières, donnant des résultats progressifs." },
            { year: "2020", title: "Opération du genou valgus – Bâle", content: "Intervention chirurgicale à Bâle pour corriger le valgus du genou." },
            { year: "2021", title: "Reconstruction des pieds", content: "Allongement des tendons et reconstruction des pieds pour améliorer la marche." },
            { year: "2022", title: "Opération d'urgence – Moelle épinière", content: "Intervention urgente sur la moelle épinière." },
            { year: "2024", title: "Neurofeedback", content: "Début du Neurofeedback, technique de rééducation cérébrale innovante." },
            { year: "2025", title: "Biofeedback aux USA", content: "Séances de Biofeedback intensives aux États-Unis du 4 au 22 Août 2025." }
          ]
        },
        {
          id: "solutions",
          type: "text",
          title: "Les Thérapies Alternatives",
          content: "<p>De nombreuses thérapies innovantes existent pour aider les personnes atteintes de handicap moteur, mais ne sont malheureusement pas remboursées en France.</p><p>C'est pour permettre à Alexia et à d'autres enfants d'y accéder que l'association travaille sans relâche à lever des fonds.</p>",
          bgColor: "#F9FAFB"
        }
      ]
    },

    /* ── GALERIE ── */
    "galerie": {
      title: "Galerie Photos & Vidéos",
      sections: [
        {
          id: "galerie-hero",
          type: "hero",
          title: "Galerie",
          subtitle: "Photos & Vidéos d'Alexia",
          content: "Retrouvez ici les moments forts de la vie d'Alexia et de l'association.",
          bgColor: "#6D28D9"
        },
        {
          id: "galerie-photos",
          type: "gallery",
          title: "Photos – 2023/2024",
          bgColor: "#F9FAFB",
          items: []
        },
        {
          id: "videos",
          type: "text",
          title: "Vidéos – Progrès d'Alexia",
          content: "<p>Les progrès d'Alexia sont visibles dans ses vidéos. Chaque vidéo est un témoignage de son courage et de sa détermination.</p><p>Retrouvez les vidéos sur notre page Facebook.</p>",
          bgColor: "#FFFFFF"
        }
      ]
    },

    /* ── AGENDA ── */
    "agenda": {
      title: "Agenda",
      sections: [
        {
          id: "agenda-hero",
          type: "hero",
          title: "Agenda",
          subtitle: "Nos événements",
          content: "Retrouvez ici tous les événements organisés au profit de l'association.",
          bgColor: "#6D28D9"
        },
        {
          id: "agenda-2025",
          type: "timeline",
          title: "Agenda 2025",
          bgColor: "#FFFFFF",
          items: [
            {
              year: "31 Août 2025",
              title: "Tournoi de Golf",
              content: "Tournoi de golf au profit de l'Association au Golf de Rougemont-le-Château. Plus d'informations sur notre page Facebook."
            },
            {
              year: "4–22 Août 2025",
              title: "Biofeedback aux USA",
              content: "Alexia effectuera des séances intensives de Biofeedback aux États-Unis."
            }
          ]
        },
        {
          id: "agenda-participer",
          type: "banner",
          title: "Vous souhaitez organiser un événement ?",
          content: "Vous souhaitez organiser un événement au profit de l'association ? Contactez-nous, nous serons ravis de vous aider !",
          buttonLabel: "Nous contacter",
          buttonHref: "contact.html",
          bgColor: "#F59E0B",
          textColor: "#1F2937"
        }
      ]
    },

    /* ── LA PRESSE ── */
    "presse": {
      title: "La Presse en Parle",
      sections: [
        {
          id: "presse-hero",
          type: "hero",
          title: "La Presse en Parle",
          subtitle: "L'association dans les médias",
          content: "Découvrez les articles et reportages consacrés à l'association et à Alexia.",
          bgColor: "#6D28D9"
        },
        {
          id: "presse-articles",
          type: "text",
          title: "Articles de presse",
          content: "<p>Au fil des années, l'association Le Rêve d'Alexia a été mentionnée dans plusieurs médias locaux et régionaux.</p><p>Vous pouvez ajouter ici les articles de presse en mode édition.</p>",
          bgColor: "#FFFFFF"
        }
      ]
    },

    /* ── CONTACT ── */
    "contact": {
      title: "Contact & Don",
      sections: [
        {
          id: "contact-hero",
          type: "hero",
          title: "Contactez-nous",
          subtitle: "Nous serons ravis de vous répondre",
          content: "Pour toute question, demande de soutien ou information sur l'association.",
          bgColor: "#6D28D9"
        },
        {
          id: "contact-form",
          type: "contact",
          title: "Nous écrire",
          bgColor: "#FFFFFF"
        },
        {
          id: "don",
          type: "banner",
          title: "💛 Faire un Don",
          content: "Votre soutien financier, quelle que soit sa valeur, nous aide à financer les thérapies d'Alexia et à soutenir d'autres familles. Chaque euro compte !",
          buttonLabel: "Faire un don en ligne",
          buttonHref: "#",
          bgColor: "#F59E0B",
          textColor: "#1F2937"
        },
        {
          id: "comment-aider",
          type: "cards",
          title: "Comment nous aider ?",
          bgColor: "#F9FAFB",
          items: [
            {
              icon: "💰",
              title: "Faire un don",
              content: "Tout don, aussi petit soit-il, nous aide à financer les thérapies d'Alexia et des autres enfants que nous soutenons."
            },
            {
              icon: "📣",
              title: "Parler de nous",
              content: "Partagez notre page Facebook et parlez de nous autour de vous. Plus nous sommes connus, plus nous pouvons aider."
            },
            {
              icon: "🎉",
              title: "Organiser un événement",
              content: "Tournoi de golf, vente aux enchères, repas, marche... Toutes les idées sont les bienvenues !"
            }
          ]
        }
      ]
    },

    /* ── MENTIONS LÉGALES ── */
    "mentions": {
      title: "Mentions Légales",
      sections: [
        {
          id: "mentions-content",
          type: "text",
          title: "Mentions Légales",
          content: "<p><strong>Nom de l'association :</strong> Le Rêve d'Alexia<br><strong>Statut :</strong> Association Loi 1901<br><strong>Numéro d'enregistrement :</strong> Tribunal de Mulhouse – Volume 89, Folio n°74 – 11 Mai 2012</p><p><strong>Responsable de la publication :</strong> Le Président de l'Association</p><p><strong>Hébergement :</strong> GitHub Pages – GitHub Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA</p>",
          bgColor: "#FFFFFF"
        }
      ]
    }
  }
};
