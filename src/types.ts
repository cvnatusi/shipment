export type PaymentMethod = 'Cash' | 'Tagihan';

export type OrderStatus = 
  | 'Pending' 
  | 'Picked Up' 
  | 'At Drop Point' 
  | 'In Transit' 
  | 'Arrived at Gateway' 
  | 'Out for Delivery' 
  | 'Delivered' 
  | 'Failed';

export interface TrackingLog {
  id: string;
  orderId: string;
  status: OrderStatus;
  location: string;
  description: string;
  timestamp: string;
  updatedBy: string;
  image?: string;
}

export interface Order {
  id: string;
  resi: string;
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  senderProvince: string;
  senderCity: string;
  senderDistrict: string;
  senderVillage: string;
  senderPostalCode: string;
  senderCoords?: { lat: number; lng: number };
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverProvince: string;
  receiverCity: string;
  receiverDistrict: string;
  receiverVillage: string;
  receiverPostalCode: string;
  receiverCoords?: { lat: number; lng: number };
  weight: number;
  length?: number;
  width?: number;
  height?: number;
  reffNo?: string;
  koli?: number;
  pricePerKg: number;
  totalShipping: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'Lunas' | 'Tagihan';
  billingNotes?: string;
  currentStatus: OrderStatus;
  createdAt: string;
  logs: TrackingLog[];
  podPhoto?: string;
  podSignature?: string;
  podReceiverName?: string;
}

export interface Courier {
  id: string;
  name: string;
  phone: string;
  type: 'Pick-up' | 'Sprinter';
  currentLocation?: { lat: number; lng: number };
}
