export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  bannerImage?: string | null;
  featured?: boolean;
  subcategories?: Subcategory[];
  _count?: {
    products: number;
  };
}

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  categoryId: string;
}

export interface ProductVariant {
  id: string;
  productId: string;
  name: string;
  sku: string;
  price: number;
  mrp: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string | null;
  sku: string;
  price: number;
  mrp: number;
  discount: number;
  stock: number;
  status: string;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  images: string; // JSON string
  categoryId: string;
  category?: Category;
  subcategoryId?: string | null;
  subcategory?: Subcategory | null;
  lightRequirement?: string | null;
  wateringNeed?: string | null;
  difficulty?: string | null;
  petFriendly: boolean;
  plantSize?: string | null;
  potMaterial?: string | null;
  suitableFor?: string | null;
  rating: number;
  reviewCount: number;
  variants?: ProductVariant[];
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface CartItem {
  id: string; // product id or product-variant composite
  productId: string;
  product: Product;
  variantId?: string | null;
  variantName?: string | null;
  quantity: number;
  price: number;
}

export interface Address {
  id?: string;
  name: string;
  phone: string;
  street: string;
  landmark?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  addresses?: Address[];
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string | null;
  variantName?: string | null;
  productId: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId?: string | null;
  guestName?: string | null;
  guestEmail?: string | null;
  guestPhone?: string | null;
  shippingName: string;
  shippingPhone: string;
  shippingStreet: string;
  shippingCity: string;
  shippingState: string;
  shippingPostalCode: string;
  shippingCountry: string;
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  razorpayOrderId?: string | null;
  razorpayPaymentId?: string | null;
  orderStatus: string;
  items: OrderItem[];
  createdAt: string | Date;
}
