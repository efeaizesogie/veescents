export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;
  rating: number;
  isNew?: boolean;
  category: 'men' | 'women' | 'unisex';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface NavLink {
  label: string;
  view: ViewName;
  params?: any;
  hasDropdown?: boolean;
  dropdownItems?: { label: string; view: ViewName; params?: any }[];
}

export type ViewName = 'HOME' | 'STORE' | 'PRODUCT' | 'CATEGORIES';

export interface RouterState {
  view: ViewName;
  params: Record<string, any>;
}