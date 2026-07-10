export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  images: string[];
  category: string;
  availabilityStatus: string;
  reviews: Review[];
}


export type Category = {
  slug: string;
  name: string;
  url: string;
};


export type Review = {
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
};
