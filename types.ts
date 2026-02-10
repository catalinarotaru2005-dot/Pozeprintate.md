
export enum DeliveryType {
  OFFICE = 'NovaPost Oficiu',
  CITY = 'NovaPost Oraș (Curier)',
  VILLAGE = 'NovaPost Sat (Curier)'
}

export const DELIVERY_COSTS = {
  [DeliveryType.OFFICE]: 58,
  [DeliveryType.CITY]: 77,
  [DeliveryType.VILLAGE]: 87
};

export enum OrderStatus {
  PENDING = 'În aşteptare',
  PRINTING = 'Se printează',
  SHIPPED = 'Expediată',
  COMPLETED = 'Finalizată'
}

export interface PhotoItem {
  id: string;
  url: string;
  file: File;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  productType: '10x15' | 'Polaroid';
  photoCount: number;
  photoUrls: string[]; // In a real app, these would be cloud storage URLs
  deliveryType: DeliveryType;
  deliveryDate: string;
  totalCost: number;
  status: OrderStatus;
  createdAt: string;
}
