# Arts Black and White - Site Vitrine

Site web one-page dynamique pour **Arts Black and White**, association d'éducation artistique à Mayotte, avec navigation par fenêtres modales.

## 🎨 Aperçu

Site moderne développé avec Next.js 14+ offrant une expérience utilisateur fluide avec :
- 6 sections interactives accessibles via des cartes animées
- Système de modales pour Nos Services, Galerie, Zones d'Intervention, Témoignages, Contact et À Propos
- Formulaire de contact avec validation
- Bouton WhatsApp flottant pour contact rapide
- Design responsive et optimisé pour mobile

## 🚀 Stack Technique

- **Framework** : Next.js 14+ (App Router)
- **Styling** : Tailwind CSS
- **Animations** : Framer Motion
- **Formulaires** : React Hook Form + Zod validation
- **Icônes** : Lucide React
- **TypeScript** : Support complet
- **Optimisation** : Next.js Image optimization

## 📁 Structure du Projet

```
arts-black-white/
├── public/
│   ├── images/         # Images du projet
│   ├── logo.svg        # Logo de l'association
│   └── ...
├── src/
│   ├── app/
│   │   ├── layout.tsx  # Layout principal
│   │   ├── page.tsx    # Page d'accueil
│   │   ├── globals.css # Styles globaux
│   │   └── metadata.ts # Métadonnées SEO
│   ├── components/
│   │   ├── Modal/      # Composants de modales
│   │   ├── Hero.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── ContactForm.tsx
│   │   ├── WhatsAppButton.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   ├── data.ts     # Données du site (services, témoignages, etc.)
│   │   ├── utils.ts    # Fonctions utilitaires
│   │   └── animations.ts # Configurations Framer Motion
│   ├── types/
│   │   └── index.ts    # Types TypeScript
│   └── hooks/
│       └── useModal.ts # Hook de gestion des modales
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🛠️ Installation

### Prérequis
- Node.js 18+ et npm/yarn/pnpm

### Étapes

1. **Cloner le repository**
   ```bash
   git clone <repository-url>
   cd ABW
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```

3. **Lancer le serveur de développement**
   ```bash
   npm run dev
   # ou
   yarn dev
   # ou
   pnpm dev
   ```

4. **Ouvrir dans le navigateur**

   Accéder à [http://localhost:3000](http://localhost:3000)

## 📝 Configuration

### Modifier les données du site

Toutes les données sont centralisées dans `src/lib/data.ts` :

- **Services** : Liste des ateliers proposés (prix, durée, description)
- **Zones** : Zones d'intervention à Mayotte
- **Témoignages** : Avis des écoles partenaires
- **Galerie** : Items de la galerie photo/vidéo
- **Contact** : Informations de contact (email, téléphone, WhatsApp)
- **À Propos** : Mission, valeurs, équipe

### Personnaliser les couleurs

Modifier `tailwind.config.js` pour ajuster le thème :

```js
theme: {
  extend: {
    colors: {
      primary: { ... },
      accent: { ... }
    }
  }
}
```

### SEO et Métadonnées

Mettre à jour `src/app/metadata.ts` pour optimiser le référencement.

## 🎯 Fonctionnalités Principales

### Système de Modales

- **Nos Services** : Tabs interactifs avec détails de chaque atelier
- **Galerie** : Grille Masonry avec filtres par catégorie
- **Zones d'Intervention** : Carte interactive de Mayotte
- **Témoignages** : Citations d'écoles partenaires
- **Contact** : Formulaire avec validation + actions rapides (WhatsApp, Email, Facebook)
- **À Propos** : Mission, valeurs, équipe, statistiques

### Formulaire de Contact

- Validation complète avec Zod
- Champs : Établissement, Contact, Email, Téléphone, Service, Message
- Animation de succès après envoi
- Intégration prête pour API (actuellement en mode démo)

### WhatsApp Integration

Bouton flottant sticky avec :
- Message pré-rempli
- Animation d'apparition
- Tooltip informatif

## 🏗️ Build & Déploiement

### Build de production

```bash
npm run build
npm run start
```

### Déploiement sur Vercel

1. **Installer Vercel CLI** (optionnel)
   ```bash
   npm i -g vercel
   ```

2. **Déployer**
   ```bash
   vercel
   ```

3. **Ou via Git**
   - Pusher sur GitHub/GitLab/Bitbucket
   - Connecter à [Vercel](https://vercel.com)
   - Import automatique et déploiement

### Variables d'environnement (optionnel)

Créer `.env.local` pour les configurations sensibles :

```env
NEXT_PUBLIC_CONTACT_EMAIL=contact@artsblackwhite.yt
NEXT_PUBLIC_WHATSAPP_NUMBER=+262639XXXXXX
```

## 📱 Responsive Design

Le site est entièrement responsive :
- **Mobile** : Modales en plein écran, menu hamburger
- **Tablet** : Grille adaptative 2 colonnes
- **Desktop** : Grille 3 colonnes, modales centrées

## 🎨 Personnalisation Avancée

### Ajouter un nouveau service

1. Ouvrir `src/lib/data.ts`
2. Ajouter un objet dans `services[]`
3. Définir : id, title, price, duration, description, icon, color, features

### Ajouter une nouvelle modale

1. Créer `src/components/Modal/ModalNom.tsx`
2. Utiliser le composant `<Modal>` de base
3. Ajouter dans `src/types/index.ts` le type
4. Intégrer dans `src/app/page.tsx`

## 🔧 Scripts Disponibles

- `npm run dev` - Serveur de développement
- `npm run build` - Build de production
- `npm run start` - Serveur de production
- `npm run lint` - Linter ESLint

## 🌐 SEO et Performance

- **SSG** : Génération statique pour performance maximale
- **Images optimisées** : AVIF/WebP automatique
- **Fonts optimisées** : Google Fonts avec `next/font`
- **Metadata API** : OpenGraph, Twitter Cards
- **Lighthouse Score** : 95+ Performance, 100 Accessibility

## 📞 Support et Contact

Pour toute question concernant le code ou la configuration :
- Issues GitHub : [Repository Issues]
- Email : contact@artsblackwhite.yt

## 📄 Licence

Ce projet est développé pour Arts Black and White - Tous droits réservés.

---

**Développé avec ❤️ pour Arts Black and White**
