export type JewelryCategory = 'necklace' | 'bangles' | 'earings' | 'rings' | 'mangalsutras';

export type PhotoType = 'face' | 'hand';

export interface JewelryItem {
  id: string;
  category: JewelryCategory;
  imageUrl: string;
  name: string;
  href?: string;
  oldPrice?: string;
  newPrice?: string;
}

export interface CategoryConfig {
  name: string;
  photoType: PhotoType;
  csvFile: string;
  columns: {
    image: string;
    name: string;
    href?: string;
    oldPrice?: string;
    newPrice?: string;
  };
}

export const CATEGORY_CONFIGS: Record<JewelryCategory, CategoryConfig> = {
  necklace: {
    name: 'Necklace',
    photoType: 'face',
    csvFile: 'kalyanjewellers-necklace.csv',
    columns: {
      image: 'col-lg-4 src',
      name: 'text-uppercase',
    },
  },
  bangles: {
    name: 'Bangles',
    photoType: 'hand',
    csvFile: 'kalyanjewellers-bangles.csv',
    columns: {
      image: 'col-lg-4 src',
      name: 'text-uppercase',
    },
  },
  earings: {
    name: 'Earrings',
    photoType: 'face',
    csvFile: 'kalyanjewellers-earings.csv',
    columns: {
      image: 'col-lg-4 src',
      name: 'text-uppercase',
    },
  },
  rings: {
    name: 'Rings',
    photoType: 'hand',
    csvFile: 'kalyanjewellers-rings.csv',
    columns: {
      image: 'opa src',
      name: 'product_name',
      href: 't-product-img href',
      oldPrice: 'old-price',
      newPrice: 'new-price',
    },
  },
  mangalsutras: {
    name: 'Mangalsutras',
    photoType: 'face',
    csvFile: 'kalyanjewellers-mangalsutras.csv',
    columns: {
      image: 'do-img src',
      name: 'lslide',
      href: 'lslide href',
    },
  },
};

