import { Service, Zone, Testimonial, GalleryItem, ModalCardData } from '@/types'

export const services: Service[] = [
  {
    id: 1,
    title: 'Ateliers Musicaux',
    price: '420€',
    duration: '5-10 séances',
    description: 'Initiation aux instruments, chant, rythme et composition musicale',
    icon: 'Music',
    color: 'blue',
    features: [
      'Tous niveaux acceptés',
      'Matériel fourni',
      'Spectacle final',
      'Certificat de participation'
    ],
    detailedDescription: `Nos ateliers musicaux offrent une approche complète de l'éducation musicale, adaptée aux élèves de tous niveaux. Les enfants découvrent divers instruments (percussion, guitare, piano), apprennent les bases du chant et du rythme, et participent à un spectacle de fin de cycle.`,
    targetAudience: 'Écoles primaires et collèges'
  },
  {
    id: 2,
    title: 'Théâtre & Expression',
    price: '580€',
    duration: '8-12 séances',
    description: 'Techniques théâtrales, improvisation et création de spectacles',
    icon: 'Drama',
    color: 'purple',
    features: [
      'Développement de la confiance',
      'Travail en groupe',
      'Représentation publique',
      'Accompagnement personnalisé'
    ],
    detailedDescription: `Les ateliers théâtre développent la confiance en soi, l'expression orale et la créativité. À travers des exercices d'improvisation, de mime et de création collective, les élèves préparent une pièce présentée en fin de cycle.`,
    targetAudience: 'Du CE2 à la Terminale'
  },
  {
    id: 3,
    title: 'Projets Audiovisuels',
    price: '1240€',
    duration: '15-20 séances',
    description: 'Réalisation de courts-métrages et documentaires scolaires',
    icon: 'Video',
    color: 'green',
    features: [
      'Scénario et storyboard',
      'Techniques de tournage',
      'Montage vidéo',
      'Projection finale'
    ],
    detailedDescription: `Un projet complet de la conception à la diffusion. Les élèves apprennent l'écriture de scénario, les techniques de prise de vue, le montage et le sound design. Le film réalisé est projeté lors d'une séance publique.`,
    targetAudience: 'Collèges et lycées'
  },
  {
    id: 4,
    title: 'Arts Plastiques',
    price: '520€',
    duration: '6-10 séances',
    description: 'Peinture, sculpture et techniques mixtes',
    icon: 'Palette',
    color: 'orange',
    features: [
      'Découverte de techniques variées',
      'Matériel inclus',
      'Exposition des œuvres',
      'Portfolio individuel'
    ],
    detailedDescription: `Exploration de diverses techniques artistiques : peinture acrylique, aquarelle, modelage, collage. Chaque élève crée son portfolio et participe à une exposition collective en fin de cycle.`,
    targetAudience: 'Maternelle à Terminale'
  }
]

export const zones: Zone[] = [
  { name: 'Mamoudzou', priority: 1, status: 'active', coordinates: { x: 45, y: 50 } },
  { name: 'Koungou', priority: 1, status: 'active', coordinates: { x: 50, y: 35 } },
  { name: 'Dzaoudzi', priority: 1, status: 'active', coordinates: { x: 70, y: 60 } },
  { name: 'Pamandzi', priority: 1, status: 'active', coordinates: { x: 75, y: 65 } },
  { name: 'Dembeni', priority: 2, status: 'active', coordinates: { x: 35, y: 55 } },
  { name: 'Sada', priority: 2, status: 'planned', coordinates: { x: 25, y: 45 } },
  { name: 'Ouangani', priority: 2, status: 'planned', coordinates: { x: 55, y: 70 } },
  { name: 'Chirongui', priority: 3, status: 'future', coordinates: { x: 40, y: 80 } },
  { name: 'Bandrélé', priority: 3, status: 'future', coordinates: { x: 60, y: 75 } },
  { name: 'Kani-Kéli', priority: 3, status: 'future', coordinates: { x: 30, y: 85 } }
]

export const testimonials: Testimonial[] = [
  {
    id: 1,
    school: 'École Primaire de Kawéni',
    text: 'Une expérience enrichissante pour nos élèves. Les ateliers musicaux ont révélé des talents insoupçonnés et renforcé la cohésion de groupe.',
    author: 'Mme Saïd',
    role: 'Directrice',
    year: 2024,
    rating: 5
  },
  {
    id: 2,
    school: 'Collège de M\'gombani',
    text: 'Le projet audiovisuel a été un véritable succès. Les élèves ont développé des compétences techniques et artistiques impressionnantes.',
    author: 'M. Abdallah',
    role: 'Principal',
    year: 2024,
    rating: 5
  },
  {
    id: 3,
    school: 'École de Passamainty',
    text: 'Les ateliers théâtre ont permis à nos élèves timides de s\'épanouir. La représentation finale était magnifique.',
    author: 'Mme Combo',
    role: 'Enseignante CE2',
    year: 2023,
    rating: 5
  },
  {
    id: 4,
    school: 'Lycée de Sada',
    text: 'Arts Black and White apporte un vrai plus à notre offre pédagogique. Les intervenants sont professionnels et passionnés.',
    author: 'M. Ibrahim',
    role: 'Proviseur',
    year: 2023,
    rating: 5
  }
]

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: 'Concert de fin d\'année',
    category: 'Musical',
    imageUrl: '/images/gallery/concert-1.jpg',
    description: 'Spectacle musical des élèves de Kawéni',
    date: 'Juin 2024'
  },
  {
    id: 2,
    title: 'Atelier percussion',
    category: 'Musical',
    imageUrl: '/images/gallery/percussion-1.jpg',
    description: 'Initiation aux percussions africaines',
    date: 'Mai 2024'
  },
  {
    id: 3,
    title: 'Pièce de théâtre',
    category: 'Théâtre',
    imageUrl: '/images/gallery/theatre-1.jpg',
    description: 'Représentation "Le Roi Lion" par les CM2',
    date: 'Mars 2024'
  },
  {
    id: 4,
    title: 'Court-métrage documentaire',
    category: 'Audiovisuel',
    imageUrl: '/images/gallery/video-1.jpg',
    description: 'Film sur la biodiversité de Mayotte',
    date: 'Avril 2024'
  },
  {
    id: 5,
    title: 'Improvisation théâtrale',
    category: 'Théâtre',
    imageUrl: '/images/gallery/theatre-2.jpg',
    description: 'Exercices d\'impro au collège',
    date: 'Février 2024'
  },
  {
    id: 6,
    title: 'Exposition Arts Plastiques',
    category: 'Arts Plastiques',
    imageUrl: '/images/gallery/arts-1.jpg',
    description: 'Vernissage des œuvres des élèves',
    date: 'Janvier 2024'
  }
]

export const modalCards: ModalCardData[] = [
  {
    id: 'services',
    title: 'Nos Services',
    icon: 'Music',
    color: 'blue',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'gallery',
    title: 'Galerie',
    icon: 'ImageIcon',
    color: 'purple',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: 'zone',
    title: 'Zones d\'Intervention',
    icon: 'MapPin',
    color: 'green',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    id: 'testimonials',
    title: 'Témoignages',
    icon: 'Star',
    color: 'yellow',
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: 'Mail',
    color: 'red',
    gradient: 'from-red-500 to-rose-500'
  },
  {
    id: 'about',
    title: 'À Propos',
    icon: 'Info',
    color: 'indigo',
    gradient: 'from-indigo-500 to-purple-500'
  }
]

export const aboutContent = {
  mission: `Arts Black and White est une association dédiée à l'éducation artistique et culturelle des jeunes de Mayotte. Notre mission est de rendre l'art accessible à tous les établissements scolaires de l'île, en proposant des ateliers de qualité animés par des professionnels passionnés.`,

  values: [
    {
      title: 'Accessibilité',
      description: 'Rendre l\'art accessible à tous les élèves, quel que soit leur milieu'
    },
    {
      title: 'Excellence',
      description: 'Des intervenants professionnels et du matériel de qualité'
    },
    {
      title: 'Inclusion',
      description: 'Valoriser la diversité culturelle de Mayotte'
    },
    {
      title: 'Innovation',
      description: 'Des méthodes pédagogiques modernes et engageantes'
    }
  ],

  team: [
    {
      name: 'Jean-Pierre Martin',
      role: 'Directeur artistique',
      bio: '15 ans d\'expérience en éducation musicale'
    },
    {
      name: 'Fatima Ali',
      role: 'Responsable pédagogique',
      bio: 'Spécialiste en arts du spectacle'
    },
    {
      name: 'Alexandre Dubois',
      role: 'Coordinateur audiovisuel',
      bio: 'Réalisateur et formateur'
    }
  ],

  stats: [
    { value: '250+', label: 'Élèves formés' },
    { value: '15', label: 'Établissements partenaires' },
    { value: '4', label: 'Disciplines artistiques' },
    { value: '98%', label: 'Satisfaction' }
  ]
}

export const contactInfo = {
  email: 'contact@artsblackwhite.yt',
  phone: '+262 639 XX XX XX',
  whatsapp: '+262639XXXXXX',
  address: 'Mamoudzou, Mayotte',
  facebook: 'https://facebook.com/artsblackwhite',
  instagram: 'https://instagram.com/artsblackwhite',
  socialMedia: [
    { platform: 'Facebook', url: 'https://facebook.com/artsblackwhite', icon: 'Facebook' },
    { platform: 'Instagram', url: 'https://instagram.com/artsblackwhite', icon: 'Instagram' },
    { platform: 'WhatsApp', url: 'https://wa.me/262639XXXXXX', icon: 'MessageCircle' }
  ]
}
