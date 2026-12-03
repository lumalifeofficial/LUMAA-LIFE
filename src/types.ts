export type Language = 'zh' | 'en';

export type PageView = 'home' | 'catalog' | 'policies' | 'faq';

export type ProductCategory = 'all' | '饰品挂件' | '包袋收纳' | '桌面文具';

export type IpSeries =
  | 'all'
  | 'Mochi Bear IP'
  | 'Studio Butter'
  | 'LUMAA Studio'
  | 'LUMAA & Friends';

export type SortOrder = 'default' | 'price-asc' | 'price-desc';

export interface Product {
  id: string;
  name: string;
  en: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryEn: string;
  designer: Exclude<IpSeries, 'all'>;
  price: number;
  img: string;
  desc: string;
  descEn: string;
}

export interface CartItem {
  id: string;
  qty: number;
}
