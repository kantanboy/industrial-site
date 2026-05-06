export interface ProductSpec {
  label: string;
  labelZh: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  nameZh: string;
  category: string;
  brand: string;
  model: string;
  specs: ProductSpec[];
  features: string[];
  featuresZh: string[];
  description: string;
  descriptionZh: string;
  image: string;
  inStock: boolean;
  hot: boolean;
}
