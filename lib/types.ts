export type ProductCategory =
  | "Fin Fish"
  | "Cephalopods"
  | "Crustaceans"
  | "Value-Added";

export interface ProductSpecs {
  scientificName: string;
  origin: string;
  faoArea: string;
  freezingType: string;
  availableForms: string[];
  processingType: string;
  glazing: string;
  packing: string;
  sizeGrades: string;
  shelfLife: string;
  storageTemp: string;
  moq: string;
  supplyAbility: string;
  deliveryTime: string;
  grade: string;
  exportMarkets: string;
  rawDetails?: Record<string, string>;
}

export interface SeafoodProduct {
  id: string;
  slug: string;
  name: string;
  groupName: string;
  category: ProductCategory;
  scientificName: string;
  shortDescription: string;
  description: string;
  image: string;
  sourceImageUrl?: string;
  sourceUrl?: string;
  featured: boolean;
  freezingBadge: "IQF" | "Block Frozen" | "Plate / Block" | "IWP / IQF";
  specs: ProductSpecs;
}
