// src/types/index.ts
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'courier' | 'admin' | 'customer';
  avatar?: string;
}

export interface AvailabilityWindow {
  date: string;
  startTime: string;
  endTime: string;
  radiusKm?: number;
}

export interface CourierAvailability {
  id: string;
  courierName: string;
  phone?: string;
  centerLat?: number;
  centerLng?: number;
  radiusKm?: number;
  date: string;
  startTime: string;
  endTime: string;
  slotMinutes?: number;
  notes?: string;
  createdAt: Date;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  status: 'pending' | 'assigned' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  estimatedDelivery: Date;
  actualDelivery?: Date;
  notes?: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: 'cash' | 'card' | 'online';
  assignedCourier?: User;
  createdAt: Date;
  updatedAt: Date;
  pickupLocation?: Location;
  availabilityWindow?: AvailabilityWindow;
  referenceCode?: string;
  addressNote?: string;
  sourcePlatform?: 'trendyol' | 'manual';
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface CourierStatus {
  courierId: string;
  status: 'available' | 'busy' | 'offline';
  currentLocation?: Location;
  lastUpdate: Date;
}

export interface NotificationData {
  id: string;
  title: string;
  message: string;
  type: 'order' | 'system' | 'alert';
  read: boolean;
  createdAt: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
