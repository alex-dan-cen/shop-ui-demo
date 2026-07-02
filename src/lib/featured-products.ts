interface FeaturedProduct {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

export const featuredProducts: FeaturedProduct[] = [
  {
    id: "1",
    name: "Product 1",
    price: 29.99,
    imageUrl: "https://via.placeholder.com/150",
  },
  {
    id: "2",
    name: "Product 2",
    price: 39.99,
    imageUrl: "https://via.placeholder.com/150",
  },
  {
    id: "3",
    name: "Product 3",
    price: 49.99,
    imageUrl: "https://via.placeholder.com/150",
  },
  {
    id: "4",
    name: "Product 4",
    price: 59.99,
    imageUrl: "https://via.placeholder.com/150",
  },
];