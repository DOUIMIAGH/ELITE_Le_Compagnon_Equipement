export type Product = {
  id: number;
  name: string;
  descr: string;
  cat: string;
  image: string;
  reviews: string[]|Review[];
  note?: number;
  price: number;
  stock: number;
};

export type Review = {
  id: number;
  comment: string;
  rating: number;
  created_at: string;
  product_id: number;
}
