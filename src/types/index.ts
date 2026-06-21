export interface Hotspot {
  id: string;
  position: [x: number, y: number, z: number];
  label: string;
  title: string;
  description: string;
}

export interface Feature {
  key: string;
  value: string;
}

export interface TechnicalSheet {
  features: Feature[];
  downloadUrl?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  modelUrl: string;
  previewImage: string;
  heroImage?: string;
  hotspots: Hotspot[];
  technicalSheet: TechnicalSheet;
  featured?: boolean;
}