export type DeliveryMethod = 'standard' | 'express';

export type OrderStatus = 'placed' | 'preparing' | 'shipped' | 'delivered';

export type Address = {
  name: string;
  phone: string;
  city: string;
  postalCode: string;
  street: string;
  apartment?: string;
};

export type OrderItem = {
  productId: string;
  name: string;
  price: number; // REMEMBER - in cents: 299 means €2.99
  quantity: number;
};

export type Order = {
  id: string;
  userId: string;
  items: OrderItem[];
  address: Address;
  deliveryMethod: DeliveryMethod;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
};
