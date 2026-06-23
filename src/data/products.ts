import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 'plato-3d-1',
    name: 'Plato 3D Modelo 1',
    category: 'Vajilla',
    shortDescription: 'Plato de diseño moderno con acabado premium y geometría precisa.',
    modelUrl: '/assets/models/plato_3d_1.glb',
    previewImage: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1400&q=80',
    featured: true,
    hotspots: [
      {
        id: 'hs-borde',
        position: [0.4, 0.05, 0.0],
        label: 'Borde',
        title: 'Borde reforzado',
        description: 'Borde de 3 mm de grosor, resistente a impactos y apto para lavavajillas.',
      },
      {
        id: 'hs-base',
        position: [0, -0.05, 0.0],
        label: 'Base',
        title: 'Base antideslizante',
        description: 'Superficie inferior tratada para evitar deslizamiento sobre cualquier superficie.',
      },
    ],
    technicalSheet: {
      features: [
        { key: 'Material', value: 'Porcelana de alta resistencia' },
        { key: 'Diámetro', value: '28 cm' },
        { key: 'Peso', value: '320 g' },
        { key: 'Apto lavavajillas', value: 'Sí' },
        { key: 'Apto microondas', value: 'Sí' },
        { key: 'Garantía', value: '2 años' },
      ],
    },
  },
  {
    id: 'plato-3d-3',
    name: 'Plato 3D Modelo 3',
    category: 'Vajilla',
    shortDescription: 'Plato de edición especial con relieve decorativo y acabado mate.',
    modelUrl: '/assets/models/plato_3d_3.glb',
    previewImage: 'https://images.unsplash.com/photo-1584346133934-a3afd2a33f79?w=600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1584346133934-a3afd2a33f79?w=1400&q=80',
    featured: false,
    hotspots: [
      {
        id: 'hs-relieve',
        position: [0.2, 0.05, 0.2],
        label: 'Relieve',
        title: 'Relieve decorativo',
        description: 'Patrón geométrico en relieve aplicado a mano durante el proceso de fabricación.',
      },
      {
        id: 'hs-acabado',
        position: [-0.3, 0.05, 0.1],
        label: 'Acabado',
        title: 'Acabado mate premium',
        description: 'Esmalte mate de doble cocción a 1280°C para mayor durabilidad y resistencia.',
      },
    ],
    technicalSheet: {
      features: [
        { key: 'Material', value: 'Cerámica artesanal' },
        { key: 'Diámetro', value: '26 cm' },
        { key: 'Peso', value: '380 g' },
        { key: 'Apto lavavajillas', value: 'No recomendado' },
        { key: 'Apto microondas', value: 'Sí' },
        { key: 'Garantía', value: '1 año' },
      ],
    },
  },
];

export const getFeaturedProduct = (): Product | undefined =>
  products.find((p) => p.featured);

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const getCategories = (): string[] =>
  [...new Set(products.map((p) => p.category))];