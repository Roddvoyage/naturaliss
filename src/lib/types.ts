export type ProductCategory =
| "bone-health"
| "immune"
| "sexual-wellness"
| "sleep-brain"
| "blood-sugar"
| "digestive";

export type Money = {
    currency: "EUR";
    amount: number;
};

export type ProductImage = {
    src:string;
    alt:string;
}

export type Product = {
  id: string;
  slug: string;
  name: string;

  shortDescription?: string;
  description?: string;

  salesCount?: number;

  highlights?: string[];
  details?: string;


  category: ProductCategory;
  tags?: string[];

  price: Money;
  compareAtPrice?: Money;

  images: ProductImage[];

  rating?: { average: number; count: number };

  inStock?: boolean;
  stockQty?: number;

  cardImage?: ProductImage;
};


export type CartItem = {
  productId: string; // safer than slug; stable even if slug changes
  slug: string;      // convenient for linking to product page
  name: string;
  price: Money;
  image?: ProductImage; // small thumbnail
  qty: number;
};

export type CartState = {
  items: CartItem[];
};

export type OrderCustomer = {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
};

export type OrderAddress = {
  address1: string;
  address2?: string;
  city: string;
  postalCode: string;
  country: string; // "Portugal" for now, later ISO codes if you want
};

export type Order = {
  id: string; // orderId
  createdAt: string; // ISO string
  currency: Money["currency"];

  customer: OrderCustomer;
  shippingAddress: OrderAddress;

  items: CartItem[];

  subtotal: Money;
  shipping: Money;
  total: Money;

  status: "pending" | "paid" | "failed";
};