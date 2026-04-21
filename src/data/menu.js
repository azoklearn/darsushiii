// Dar Sushii — menu complet
// Catégories : sushi (californias), makis, special, burger, box/spécialités

export const categories = [
  { id: 'all',     label: 'Tout',         count: null },
  { id: 'sushi',   label: 'Californias',  count: 4 },
  { id: 'makis',   label: 'Makis',        count: 4 },
  { id: 'special', label: 'Spécial',      count: 7 },
  { id: 'burger',  label: 'Sushi Burger', count: 2 },
  { id: 'box',     label: 'Spécialités',  count: 2 }
]

export const menuItems = [
  // Californias (8 pièces)
  {
    id: 'cali-saumon-concombre',
    category: 'sushi',
    name: 'California Saumon',
    subtitle: 'Concombre · Cream cheese',
    description: "Saumon frais norvégien, concombre croquant, voile de cream cheese, roulé dans un riz vinaigré et sésame doré.",
    pieces: 8,
    price: 10,
    badge: 'Signature',
    image: 'https://go.nordqr.com/4x5ks2/3ef01d5036x.webp'
  },
  {
    id: 'cali-thon-avocat',
    category: 'sushi',
    name: 'California Thon',
    subtitle: 'Avocat',
    description: "Thon rouge sélectionné, avocat fondant, riz parfumé, pointe de sésame torréfié.",
    pieces: 8,
    price: 10,
    image: 'https://go.nordqr.com/4x5ks2/3ef01d5036x.webp'
  },
  {
    id: 'cali-saumon-avocat',
    category: 'sushi',
    name: 'California Saumon',
    subtitle: 'Avocat',
    description: "Duo classique revisité : saumon d'élevage supérieur et avocat crémeux, enveloppe de sésame.",
    pieces: 8,
    price: 10,
    image: 'https://go.nordqr.com/4x5ks2/f690fb7c86x.webp'
  },
  {
    id: 'cali-thon-concombre',
    category: 'sushi',
    name: 'California Thon',
    subtitle: 'Concombre · Cream cheese',
    description: "Thon, concombre frais et cream cheese pour une bouchée équilibrée et onctueuse.",
    pieces: 8,
    price: 10,
    image: 'https://go.nordqr.com/4x5ks2/f690fb7c86x.webp'
  },

  // Makis (8 pièces)
  {
    id: 'maki-thon-concombre',
    category: 'makis',
    name: 'Maki Thon',
    subtitle: 'Concombre',
    description: "Pureté du maki traditionnel : thon et concombre, enrobage nori discret.",
    pieces: 8,
    price: 8,
    image: 'https://go.nordqr.com/4x5ks2/b9b8640226x.webp'
  },
  {
    id: 'maki-saumon-avocat',
    category: 'makis',
    name: 'Maki Saumon',
    subtitle: 'Avocat',
    description: "Saumon, avocat, riz soyeux — une bouchée nette et précise.",
    pieces: 8,
    price: 8,
    image: 'https://go.nordqr.com/4x5ks2/d157b1cda6x.webp'
  },
  {
    id: 'maki-thon-avocat',
    category: 'makis',
    name: 'Maki Thon',
    subtitle: 'Avocat',
    description: "L'équilibre parfait entre la fraîcheur marine du thon et la rondeur de l'avocat.",
    pieces: 8,
    price: 8,
    image: 'https://go.nordqr.com/4x5ks2/e4db4b34b6x.webp'
  },
  {
    id: 'maki-saumon-spicy',
    category: 'makis',
    name: 'Maki Saumon Spicy',
    subtitle: 'Cream cheese',
    description: "Saumon relevé d'une sauce piquante maison, cream cheese fondant pour adoucir la flamme.",
    pieces: 8,
    price: 8,
    badge: 'Épicé',
    image: 'https://go.nordqr.com/4x5ks2/d6a0315836x.webp'
  },

  // Spécial Sushi
  {
    id: 'spe-crevette-tempura',
    category: 'special',
    name: 'Crevette Tempura',
    subtitle: 'Avocat · Cream cheese',
    description: "Crevette panko croustillante, avocat fondant, cream cheese — enveloppée dans un california généreux.",
    pieces: 8,
    price: 11,
    image: 'https://go.nordqr.com/4x5ks2/fe41921fd6x.webp'
  },
  {
    id: 'spe-crevette-tempura-concombre',
    category: 'special',
    name: 'Crevette Tempura',
    subtitle: 'Concombre · Cream cheese',
    description: "Crevette panko croustillante, concombre frais, cream cheese — la version fraîche du classique.",
    pieces: 8,
    price: 11,
    image: 'https://go.nordqr.com/4x5ks2/3932eebbd6x.webp'
  },
  {
    id: 'spe-crispy-chicken',
    category: 'special',
    name: 'Crispy Chicken',
    subtitle: 'Avocat · Cream cheese',
    description: "Émincé de poulet frit, avocat, cream cheese — un california généreux et addictif.",
    pieces: 8,
    price: 11,
    image: 'https://go.nordqr.com/4x5ks2/f5fe174666x.webp'
  },
  {
    id: 'spe-crispy-saumon',
    category: 'special',
    name: 'Crispy Roll Saumon',
    subtitle: 'Enrobage croustillant',
    description: "Saumon cœur fondant, enveloppe panko dorée, glaçage teriyaki délicat.",
    pieces: 8,
    price: 12,
    badge: 'Favori',
    image: 'https://go.nordqr.com/4x5ks2/c04df8ec16x.webp'
  },
  {
    id: 'spe-crispy-thon',
    category: 'special',
    name: 'Crispy Roll Thon',
    subtitle: 'Enrobage croustillant',
    description: "Thon rouge au cœur, double croquant panko, finition au sésame noir.",
    pieces: 8,
    price: 12,
    image: 'https://go.nordqr.com/4x5ks2/2778df1106x.webp'
  },
  {
    id: 'spe-uramaki-saumon',
    category: 'special',
    name: 'Uramaki Saumon',
    subtitle: 'Riz à l\'extérieur',
    description: "Saumon signature en cœur, riz parfumé à l'extérieur, sésame torréfié.",
    pieces: 8,
    price: 11,
    image: 'https://go.nordqr.com/4x5ks2/3eabcc7d46x.webp'
  },
  {
    id: 'spe-uramaki-avocat',
    category: 'special',
    name: 'Uramaki Avocat épicé',
    subtitle: 'Végétal · Relevé',
    description: "Avocat rehaussé d'une touche spicy maison, riz soyeux, sésame doré.",
    pieces: 8,
    price: 11,
    image: 'https://go.nordqr.com/4x5ks2/1ee75511b6x.webp'
  },

  // Sushi Burger
  {
    id: 'burger-saumon',
    category: 'burger',
    name: 'Sushi Burger',
    subtitle: 'Saumon',
    description: "Revisite audacieuse : bun de riz croustillant, saumon frais, légumes marinés, sauce signature.",
    pieces: 1,
    price: 13,
    badge: 'Innovation',
    image: 'https://go.nordqr.com/4x5ks2/ceb881dc46x.webp'
  },
  {
    id: 'burger-thon',
    category: 'burger',
    name: 'Sushi Burger',
    subtitle: 'Thon',
    description: "Bun de riz, thon rouge, avocat écrasé, pickles japonais, sauce spicy mayo.",
    pieces: 1,
    price: 13,
    image: 'https://go.nordqr.com/4x5ks2/2e77fa1d66x.webp'
  },

  // Spécialités & Box
  {
    id: 'spec-smoky-nigiri',
    category: 'box',
    name: 'Smoky Salmon Nigiri',
    subtitle: 'Nigiri fumé',
    description: "Nigiri de saumon délicatement fumé au bois de cerisier, fleur de sel, zeste de yuzu.",
    pieces: 5,
    price: 8,
    badge: 'Rare',
    image: 'https://go.nordqr.com/4x5ks2/7bf2d32736x.webp'
  },
  {
    id: 'spec-box-sakura',
    category: 'box',
    name: 'Box Sakura',
    subtitle: '56 pièces · Dégustation',
    description: "L'expérience complète : californias signatures, makis, spéciaux, nigiris — pour 4 à 6 convives. Servie dans son écrin.",
    pieces: 56,
    price: 70,
    badge: 'Événement',
    featured: true,
    image: 'https://go.nordqr.com/4x5ks2/1056668a46x.webp'
  }
]

export const getByCategory = (cat) =>
  cat === 'all' ? menuItems : menuItems.filter((i) => i.category === cat)
