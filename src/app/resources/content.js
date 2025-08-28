import IconCroixOccitane from "@/lib/jsxSvg/croixOccitane";
import { Row } from "@/once-ui/components";

const person = {
  firstName: "Kamal",
  lastName: "T",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Full Stack Developer",
  avatar: "/images/avatar.jpg",
  email: "kamalrm56workspace@gmail.com",
  adress: "Chennai",
  postCode: "81000",
  phone: "+91 9944503973",
  location: "Asia/Kolkata", // Correct IANA time zone identifier for India
  place: "India",
  languages: ["English"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter = {
  display: false,
  title: <>S&apos;abonner à {person.firstName}&apos;s Newsletter</>,
  description: (
    <>
      Je publie occasionnellement des articles sur le design, la technologie, et je partage des réflexions à l’intersection de la créativité et de l’ingénierie.
    </>
  ),
};

const rendezVous = {
  display: true,
  title: <>Prendre rendez-vous</>,
  description: (
    <>
      Je suis disponible pour des consultations, des collaborations ou simplement pour discuter de vos projets. N&apos;hésitez pas à me contacter !
    </>
  ),
  href: "https://cal.com/occitaweb",
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Kamal-TM",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/kamaltm15/",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Accueil",
  title: `Occitaweb création de sites internet`,
  description: `${person.name}, ${person.role} based in ${person.place}. Portfolio showcasing web projects and the creation of high-performance websites for organizations and businesses.`,
  get headline() {
    return `${this.title}`;
  },
  featured: {
    display: true,
    title: <Row center gap="xs"><strong className="ml-4">Webmaster à Albi</strong><IconCroixOccitane /></Row>,
    href: "/webmaster-albi",
  },
  subline: (
    <>
      Depuis 2015, je réalise des sites internet et des applications web pour le compte d&apos;agences et de porteur de projet. Je crée des sites internet uniques & performant.
    </>
  ),
};

const about = {
  path: "/a-propos",
  label: "About",
  title: `Portfolio`,
  description: `${person.name}, ${person.role} based in ${person.place}. Portfolio showcasing web projects and the creation of high-performance websites for organizations and businesses.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com/occitaweb",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Proficient Gen AI Software Developer with expertise in designing, developing, and deploying scalable cloud-based applications and scalable web applications. Demonstrated success in automating cloud operations and integrating AI/ML-driven methodologies to enhance efficiency, reduce costs, and improve decision-making. Proven experience in client engagement, cross-functional collaboration, and delivering tailored solutions. Passionate about leveraging AI/ML technologies to enhance productivity and deliver innovative solutions.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Experience",
    experiences: [
      {
        company: "AVASOFT INC / Zeb",
        timeframe: "Feb 2023 - Present",
        role: "Software Engineer",
        description: "At AVASOFT / Zeb, I led the design and development of a cloud automation platform to  streamline cost management, infrastructure estimation, and deployment. Built full-stack solutions using Python, PostgreSQL, and React, with REST APIs for AWS and Azure.Integrated Gen AI-driven RAG techniques for smarter infrastructure recommendations and cost analysis. Developed and deployed claim detection apps on Databricks with Agents. Contributed to a cloud assessment platform leveraging AI and Terraform for optimization and provisioning. Established CI/CD pipelines to automate DevOps workflows and ensure efficient delivery. ",
        achievements: [

        ],
        images: [],
      },
      {
        company: "FREELANCE, CHENNAI",
        timeframe: "",
        role: "Software Engineer",
        description: "Self-trained and independently developed a web application using React, with seamless integration of Prismic CMS for dynamic content management. Focused on building responsive UI components and ensuring a smooth user experience, while managing the full development lifecycle from requirement gathering to deployment.",
        achievements: [

        ],
        images: [],
      },
      {
        company: "INOVORK TECHNOLOGIES",
        timeframe: "May 2022 - June 2022",
        role: "Frontend Intern",
        description: "Gained proficiency in React fundamentals through hands-on projects and internal training. Built a simple React application to demonstrate understanding of component structure, state management, and user interactions. Developed and implemented interactive features for a web application using React ",
        achievements: [

        ],
        images: [],
      },


    ]

  },
  studies: {
    display: true, // set to false to hide this section
    title: "Products Contibutions",
    institutions: [
        {
        name: "Home Konnect",
        description: <>Designed and developed the  Home Konnect  website, a platform built for real estate and property
 management, enabling users to explore property listings and submit inquiries for rental or purchase
 leads. The application streamlines property discovery while capturing lead information through
 integrated email services and inquiry forms. Built the frontend using React, ensuring a responsive,
 user-friendly interface across devices. Integrated Prismic CMS to allow dynamic content updates
 by non-technical users, including listing management and content scheduling </>,
      link : "https://www.homekonnect.com/"
      },
      {
        name: "Client Products",
        description: <>Collaborated closely with clients to tailor AI-powered solutions aligned with specific business
 needs. Led technical workflow discussions and translated requirements into Gen AI use cases using
 AWS and Azure infrastructures. Contributed to code development, integrated RAG pipelines, built
 custom agents, and applied prompt engineering strategies. Actively involved in delivering scalable
 full-stack solutions using React, Node.js, and Python.</>,
      },
      {
        name: "Claim IQ Product",
        description: <>Built and deployed AI Agent-powered claim detection applications fully hosted on Databricks,
 utilizing Lang Graph, Python Notebooks, HTML, CSS, and vanilla JavaScript. Integrat ed vector 
search endpoints and foundational models like Claude 3.7 Sonnet to enable real-time claim 
matching and intelligent decision-making based on ICP, CPT codes, and historical claim data. 
Configured AI/BI Genie to manage natural language queries on claim documents and generate 
actionable insights. D elivered a seamless end-to-end solution by leveraging Databricks apps for 
efficient and scalable frontend deployment. </>,
      link :"https://www.linkedin.com/posts/josuebogran_recently-databricks-had-a-session-on-domain-specific-ugcPost-7325600184929820673-QlOz?utm_source=share&utm_medium=member_desktop&rcm=ACoAACxNwF4BqJQjH1SAlpb6jwRmUdAtupUuQkE"
      },
      {
        name: "Enterprise AI Assessment Suite",
        description: <>
        Led the end-to-end design and development of Assessment Suite, an AI-driven platform built to
 automate internal cloud assessments across enterprise AI domains. Integrated LLM-based
 workflows with dynamic architecture diagram generation, leveraging curated prompt templates for
 personalized report creation and actionable item generation. Implemented robust LLMOps
 guardra ils and vector search mechanisms to ensure secure, accurate, and explainable AI outputs. 
Automated assessment processes for platforms including Databricks, Power BI, and the AWS Well- 
Architected Framework (WAF) to drive compliance and operational efficiency.
        </>,
      },
      {
        name: "Cloud Accelerator",
        description: <>
        Led the development for 1.5 years of a full-stack web application to automate key cloud operations
 such as cost management, infrastructure estimation, deployment, and reusable template creation.
 Integrated AI-powered Retrieval-Augmented Generation (RAG) methodologies to enhance 
infrastructure recommendations, cost analysis, and decision-making accuracy. Leveraged 
Terraform to provision AWS and Azure resources, including infrastructure deployment directly from 
architecture diagrams. Utilized React Flow to build scalable infrastructure diagrams and 
implemented AI-driven Terraform code generation to enable automated deployments. Developed 
REST APIs for Azure and AWS to support dynamic provisioning and auto-scaling. Established CI/CD 
pipelines enhanced with AI-based automation to generate and manage deployment scripts, 
streamlining the entire DevOps lifecycle.
        </>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical Skills",
skills: [
  {
    title: "React.js",
    description: "Primary framework used to build responsive and interactive user interfaces.",
    images: [],
    details: <>
      Built modern web UIs using React: functional components, state management, custom hooks, routing, and integration with REST APIs and Gen AI services.
    </>
  },
  {
    title: "React Flow",
    description: "Library used for creating interactive visuals like infrastructure diagrams.",
    images: [],
    details: <>
      Used React Flow to build interactive, scalable diagrams within cloud-based applications, enabling drag-and-drop workflows and automated Terraform generation.
    </>
  },
  {
    title: "AWS / Azure",
    description: "Cloud platform used to host scalable web and AI applications.",
    images: [],
    details: <>
      Experience deploying EC2, S3, Lambda, and networking services using both the AWS console and Terraform. Integrated into CI/CD pipelines for dynamic provisioning.
    </>
  },
  {
    title: "Databricks (Mosaic AI, AI Gateway)",
    description: "Platform used to build and deploy Gen AI agents and workflows.",
    images: [],
    details: <>
      Developed and deployed Python notebooks on Databricks integrating Mosaic AI Agent Framework and AI Gateway to power secure and explainable Gen AI applications.
    </>
  },
  {
    title: "Python / Flask",
    description: "Lightweight backend framework used for APIs and AI logic.",
    images: [],
    details: <>
      Built Python APIs to orchestrate AI workflows, file processing, and system automation. Integrated with Databricks, cloud services, and Gen AI models.
    </>
  },
  {
    title: "PostgreSQL",
    description: "Relational database used to store structured application data.",
    images: [],
    details: <>
      Designed schemas, optimized queries, created indexes, and integrated securely with Node.js and Python backends for data-driven apps.
    </>
  },
  {
    title: "LangChain",
    description: "Framework for building advanced Gen AI workflows with LLMs.",
    images: [],
    details: <>
      Integrated LangChain to build custom agents, prompt pipelines, context-aware queries, and hybrid search systems using LLMs and vector search.
    </>
  }
]

  },
};

// const blog = {
//   path: "/blog",
//   label: "Blog",
//   title: `Blog – ${person.name}`,
//   description: `Dernières publications de ${person.name}, ${person.role} à Albi : articles, actualités web, projets récents, tutoriels et retours d'expérience.`,
//   // Create new blog posts by adding a new .mdx file to app/blog/posts
//   // All posts will be listed on the /blog route
// };
// const webmasterAlbi = {
//   path: "/webmaster-albi",
//   label: "Webmaster Albi",
//   title: `Webmaster Albi - Création Site Internet & SEO | ${person.name}`,
//   description: `Besoin d'un webmaster à Albi ? Nous créons des sites web performants et optimisés SEO pour les entreprises albigeoises. Demandez votre devis gratuit dès aujourd'hui !`,
//   headline: "Votre Webmaster Expert à Albi pour un Référencement Optimal",
//   subline: "Besoin d'un coup de pouce pour votre présence en ligne à Albi ? En tant que webmaster local, je vous accompagne dans la création de sites internet performants et l'optimisation de votre visibilité sur Google. Découvrez comment transformer votre projet digital en succès, ici, au cœur du Tarn.",
//   pourquoi: [
//     {
//       "titre": "Expertise Locale à Albi",
//       "description": "En tant que webmaster basé à Albi, je connais les spécificités du marché local et les attentes des entreprises du Tarn. Je construis des stratégies digitales qui résonnent avec votre clientèle locale, maximisant votre visibilité à Albi et ses environs.",
//       "icone": "pin",
//       "mots_cles_seo": ["webmaster Albi local", "marché digital Albi", "entreprises Tarn", "visibilité Albi", "référencement local Albi"]
//     },
//     {
//       "titre": "Proximité et Accompagnement Personnalisé à Albi",
//       "description": "Travailler avec un webmaster à Albi, c'est bénéficier d'un contact direct et privilégié. Je vous offre un suivi sur mesure, des rencontres facilitées et une réactivité optimale pour tous vos projets de création de site internet ou d'optimisation SEO à Albi.",
//       "icone": "handshake",
//       "mots_cles_seo": ["webmaster Albi personnalisé", "contact direct Albi", "création site Albi", "SEO Albi", "accompagnement web Albi"]
//     },
//     {
//       "titre": "Résultats Concrets pour Votre Entreprise à Albi",
//       "description": "Mon objectif est de vous apporter des résultats mesurables : plus de trafic, plus de leads et un meilleur positionnement pour votre site web à Albi. Chaque projet est pensé pour optimiser votre retour sur investissement et renforcer votre présence en ligne locale.",
//       "icone": "chart-line",
//       "mots_cles_seo": ["résultats SEO Albi", "trafic site Albi", "leads Albi", "positionnement Google Albi", "présence web Albi"]
//     },
//     {
//       "titre": "Portfolio de Succès à Albi et dans le Tarn",
//       "description": "Découvrez mes réalisations pour des clients situés à Albi et dans le Tarn. Mon portfolio témoigne de mon savoir-faire en développement web, en design UI/UX et en stratégies de référencement naturel adaptées aux entreprises locales d'Albi.",
//       "icone": "lightbulb",
//       "mots_cles_seo": ["portfolio webmaster Albi", "réalisations sites Albi", "développement web Albi", "design UI/UX Albi", "référencement Albi"]
//     }
//   ],
//   process: {
//     title: "Processus de travail simplifié",
//     steps: [
//       {
//         title: "Définition de Votre Projet & Audit Gratuit",
//         content: "Nous commençons par échanger pour comprendre précisément vos besoins, vos objectifs et votre activité à **Albi**. Un audit initial de votre présence en ligne (ou de celle de vos concurrents) est offert pour poser les bases de votre stratégie digitale et maximiser votre **référencement local**."
//       },
//       {
//         title: "Proposition Personnalisée & Devis Transparent",
//         content: "Sur la base de nos échanges, je vous soumets une proposition détaillée et un devis clair, sans surprise, adapté à vos ambitions et à votre budget. Chaque élément est justifié, que ce soit pour la création de site internet ou l'optimisation SEO à Albi."
//       },
//       {
//         title: "Conception & Développement Sur Mesure",
//         content: "Place à la création ! Je développe votre site web en suivant les meilleures pratiques, avec un design optimisé pour l'expérience utilisateur et le mobile. Le SEO 'on-page' est intégré dès cette étape pour un site performant et visible à Albi."
//       },
//       {
//         title: "Optimisation SEO & Lancement",
//         content: "Une fois le site prêt, nous procédons aux dernières optimisations techniques et de contenu pour le référencement. Après votre validation finale, votre site est mis en ligne. Le vrai travail de visibilité pour Albi commence !"
//       },
//       {
//         title: "Suivi, Maintenance & Évolution Continue",
//         content: "Mon accompagnement ne s'arrête pas au lancement. Je propose des services de maintenance, de mises à jour et d'analyse de performances. Nous ajustons ensemble la stratégie pour que votre site continue de grandir et de performer sur Albi et au-delà."
//       }
//     ]
//   },
//   faq: {
//     title: "Questions fréquentes sur mes services de webmaster à Albi",
//     faq: [
//       {
//         title: "Quel est le coût moyen pour la création d'un site internet à Albi ?",
//         content: "Le coût d'un site internet à Albi varie considérablement en fonction de sa complexité (site vitrine simple, e-commerce, fonctionnalités spécifiques), du design et du contenu. Après une première discussion sur vos besoins, je vous fournis un devis détaillé et transparent, adapté à votre budget et à vos objectifs à Albi.",
//         link: {
//           label: "estimation en ligne",
//           path: "/estimation"
//         }
//       },
//       {
//         title: "Combien de temps faut-il pour créer un site web complet ?",
//         content: "La durée de création d'un site web dépend de l'envergure du projet. Un site vitrine standard pour une entreprise d'Albi peut prendre de 3 à 6 semaines, tandis qu'un site e-commerce plus complexe peut nécessiter plusieurs mois. Je vous donnerai une estimation précise après avoir défini ensemble le cahier des charges de votre projet."
//       },
//       {
//         "title": "Proposez-vous le référencement(SEO) pour mon site à Albi?",
//         content: "Oui, absolument ! L'optimisation pour les moteurs de recherche (SEO) est une composante essentielle de mes services. Je mets en place des stratégies de référencement local à Albi pour améliorer votre visibilité sur Google, attirer plus de clients du Tarn et assurer une croissance durable à votre site web."
//       },
//       {
//         title: "Assurez-vous la maintenance et les mises à jour après la livraison du site ?",
//         content: "Oui, je propose des services de maintenance pour assurer la sécurité, la performance et l'actualisation de votre site web. La maintenance est cruciale pour la pérennité de votre investissement et pour maintenir un bon référencement à Albi. Nous pouvons discuter d'un forfait adapté à vos besoins."
//       },
//       {
//         title: "Pourquoi choisi r un webmaster local à Albi plutôt qu'une grande agence ?",
//         content: "Choisir un webmaster local à Albi, c'est bénéficier d'une relation de proximité et d'un accompagnement personnalisé. Je comprends les enjeux spécifiques du marché albigeois et je suis plus réactif. Vous avez un interlocuteur unique et dédié, passionné par la réussite des entreprises du Tarn."
//       }
//     ]
//   }
// };
// const estimation = {
//   path: "/estimation",
//   label: "Estimation",
//   title: `Estimation de votre projet web`,
//   description: `Réalisez une estimation en ligne de votre projet, transmettez moi l'estimation et je réaliserais un devis en 72h.`,
//   // Create new blog posts by adding a new .mdx file to app/blog/posts
//   // All posts will be listed on the /blog route
// };

// const work = {
//   path: "/realisations",
//   label: "Portfolio",
//   title: `Projets – ${person.name}`,
//   description: `${person.name} présente ses projets web réalisés pour entreprises, associations et collectivités locales : sites vitrines, plateformes, outils sur mesure.`,
//   // Create new project pages by adding a new .mdx file to app/blog/posts
//   // All projects will be listed on the /home and /realisationsisations routes
// };

// const gallery = {
//   path: "/gallery",
//   label: "Gallery",
//   title: `Gallerie – ${person.name}`,
//   description: `A photo collection by ${person.name}`,
//   // Images by https://lorant.one
//   // These are placeholder images, replace with your own
//   images: [
//     {
//       src: "/images/gallery/horizontal-1.jpg",
//       alt: "image",
//       orientation: "horizontal",
//     },
//     {
//       src: "/images/gallery/horizontal-2.jpg",
//       alt: "image",
//       orientation: "horizontal",
//     },
//     {
//       src: "/images/gallery/horizontal-3.jpg",
//       alt: "image",
//       orientation: "horizontal",
//     },
//     {
//       src: "/images/gallery/horizontal-4.jpg",
//       alt: "image",
//       orientation: "horizontal",
//     },
//     {
//       src: "/images/gallery/vertical-1.jpg",
//       alt: "image",
//       orientation: "vertical",
//     },
//     {
//       src: "/images/gallery/vertical-2.jpg",
//       alt: "image",
//       orientation: "vertical",
//     },
//     {
//       src: "/images/gallery/vertical-3.jpg",
//       alt: "image",
//       orientation: "vertical",
//     },
//     {
//       src: "/images/gallery/vertical-4.jpg",
//       alt: "image",
//       orientation: "vertical",
//     },
//   ],
// };

export { person, social, newsletter, rendezVous, home, about, blog, work, estimation, gallery, webmasterAlbi };
