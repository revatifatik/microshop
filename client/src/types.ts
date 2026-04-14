export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface Order {
  id: number;
  product_id: number;
  quantity: number;
  name: string;
  price: number;
}