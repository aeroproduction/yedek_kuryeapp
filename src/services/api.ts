import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { Platform } from 'react-native';
import { ApiResponse, CourierAvailability, CourierStatus, NotificationData, Order, User } from '../types';

type RestaurantOrderRecord = {
  id: string | number;
  order_code: string;
  delivery_address: string;
  address_note?: string | null;
  delivery_lat?: number | string | null;
  delivery_lng?: number | string | null;
  source_platform?: 'trendyol' | 'manual' | null;
  status?: Order['status'] | null;
  created_at?: string | null;
  updated_at?: string | null;
};

type AvailabilityRecord = {
  id: string | number;
  courier_name: string;
  phone?: string | null;
  center_lat?: number | string | null;
  center_lng?: number | string | null;
  radius_km?: number | string | null;
  date: string;
  start_time: string;
  end_time: string;
  slot_minutes?: number | null;
  notes?: string | null;
  created_at?: string | null;
};

type CreateRestaurantOrderInput = {
  orderCode: string;
  deliveryAddress: string;
  addressNote?: string;
  deliveryLat?: number;
  deliveryLng?: number;
  sourcePlatform?: 'trendyol' | 'manual';
};

type CreateAvailabilityInput = {
  courierName: string;
  phone?: string;
  centerLat: number;
  centerLng: number;
  radiusKm: number;
  date: string;
  startTime: string;
  endTime: string;
  slotMinutes?: number;
  notes?: string;
};

const DEMO_USER: User = {
  id: 'restaurant-demo',
  name: 'Restoran Demo',
  email: 'demo@restoran.local',
  phone: '',
  role: 'admin',
};

const DEMO_NOTIFICATIONS: NotificationData[] = [];

const getBaseUrl = () => {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }

  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:4000/api';
  }

  return 'http://localhost:4000/api';
};

const normalizeDate = (value?: string | null, fallback = new Date()) => {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
};

const mapRestaurantOrder = (record: RestaurantOrderRecord): Order => {
  const createdAt = normalizeDate(record.created_at);
  const updatedAt = normalizeDate(record.updated_at, createdAt);
  const latitude = Number(record.delivery_lat);
  const longitude = Number(record.delivery_lng);
  const hasCoords = Number.isFinite(latitude) && Number.isFinite(longitude);

  return {
    id: String(record.id),
    customerName: `Siparis ${record.order_code}`,
    customerPhone: 'Telefon tutulmuyor',
    pickupAddress: `Platform: ${record.source_platform || 'trendyol'}`,
    deliveryAddress: record.delivery_address,
    status: record.status || 'pending',
    priority: 'medium',
    estimatedDelivery: createdAt,
    notes: record.address_note || 'Ek adres notu yok.',
    items: [],
    totalAmount: 0,
    paymentMethod: 'online',
    createdAt,
    updatedAt,
    pickupLocation: hasCoords
      ? { latitude, longitude, address: record.delivery_address }
      : undefined,
    referenceCode: record.order_code,
    addressNote: record.address_note || undefined,
    sourcePlatform: record.source_platform || 'trendyol',
  };
};

const mapAvailability = (record: AvailabilityRecord): CourierAvailability => ({
  id: String(record.id),
  courierName: record.courier_name,
  phone: record.phone || undefined,
  centerLat: record.center_lat == null ? undefined : Number(record.center_lat),
  centerLng: record.center_lng == null ? undefined : Number(record.center_lng),
  radiusKm: record.radius_km == null ? undefined : Number(record.radius_km),
  date: record.date,
  startTime: record.start_time,
  endTime: record.end_time,
  slotMinutes: record.slot_minutes == null ? undefined : Number(record.slot_minutes),
  notes: record.notes || undefined,
  createdAt: normalizeDate(record.created_at),
});

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: getBaseUrl(),
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async login(email: string, _password: string): Promise<ApiResponse<{ user: User; token: string }>> {
    return {
      success: true,
      data: {
        user: { ...DEMO_USER, email: email || DEMO_USER.email },
        token: 'demo-token',
      },
    };
  }

  async register(userData: Partial<User> & { password: string }): Promise<ApiResponse<{ user: User; token: string }>> {
    return {
      success: true,
      data: {
        user: {
          ...DEMO_USER,
          name: userData.name || DEMO_USER.name,
          email: userData.email || DEMO_USER.email,
        },
        token: 'demo-token',
      },
    };
  }

  async createRestaurantOrder(payload: CreateRestaurantOrderInput): Promise<ApiResponse<Order>> {
    try {
      const response: AxiosResponse<RestaurantOrderRecord> = await this.api.post('/restaurant/orders', {
        order_code: payload.orderCode,
        delivery_address: payload.deliveryAddress,
        address_note: payload.addressNote || null,
        delivery_lat: payload.deliveryLat ?? null,
        delivery_lng: payload.deliveryLng ?? null,
        source_platform: payload.sourcePlatform || 'trendyol',
      });

      return {
        success: true,
        data: mapRestaurantOrder(response.data),
        message: 'Siparis olusturuldu',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Siparis olusturulamadi',
      };
    }
  }

  async getOrders(status?: string): Promise<ApiResponse<Order[]>> {
    try {
      const response: AxiosResponse<RestaurantOrderRecord[]> = await this.api.get('/restaurant/orders');
      const orders = response.data.map(mapRestaurantOrder);
      const filtered = status ? orders.filter((order) => order.status === status) : orders;
      return { success: true, data: filtered };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Siparisler alinamadi',
      };
    }
  }

  async getOrderById(id: string): Promise<ApiResponse<Order>> {
    try {
      const response: AxiosResponse<RestaurantOrderRecord> = await this.api.get(`/restaurant/orders/${id}`);
      return {
        success: true,
        data: mapRestaurantOrder(response.data),
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Siparis bulunamadi',
      };
    }
  }

  async updateOrderStatus(id: string, status: Order['status']): Promise<ApiResponse<Order>> {
    const current = await this.getOrderById(id);
    if (!current.success || !current.data) {
      return { success: false, error: current.error || 'Siparis bulunamadi' };
    }

    return {
      success: true,
      data: {
        ...current.data,
        status,
        updatedAt: new Date(),
      },
      message: 'Durum lokal olarak guncellendi',
    };
  }

  async assignOrder(orderId: string, _courierId: string): Promise<ApiResponse<Order>> {
    return this.getOrderById(orderId);
  }

  async getCourierAvailabilities(): Promise<ApiResponse<CourierAvailability[]>> {
    try {
      const response: AxiosResponse<AvailabilityRecord[]> = await this.api.get('/courier/availabilities');
      return {
        success: true,
        data: response.data.map(mapAvailability),
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Hizmet alanlari alinamadi',
      };
    }
  }

  async createCourierAvailability(payload: CreateAvailabilityInput): Promise<ApiResponse<CourierAvailability>> {
    try {
      const response: AxiosResponse<AvailabilityRecord> = await this.api.post('/courier/availabilities', {
        courier_name: payload.courierName,
        phone: payload.phone || null,
        center_lat: payload.centerLat,
        center_lng: payload.centerLng,
        radius_km: payload.radiusKm,
        date: payload.date,
        start_time: payload.startTime,
        end_time: payload.endTime,
        slot_minutes: payload.slotMinutes || 60,
        notes: payload.notes || null,
      });

      return {
        success: true,
        data: mapAvailability(response.data),
        message: 'Müsaitlik kaydedildi',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Müsaitlik kaydedilemedi',
      };
    }
  }

  async updateCourierStatus(status: CourierStatus['status'], location?: { lat: number; lng: number }): Promise<ApiResponse<CourierStatus>> {
    return {
      success: true,
      data: {
        courierId: DEMO_USER.id,
        status,
        currentLocation: location
          ? { latitude: location.lat, longitude: location.lng }
          : undefined,
        lastUpdate: new Date(),
      },
    };
  }

  async getNotifications(): Promise<ApiResponse<NotificationData[]>> {
    return {
      success: true,
      data: DEMO_NOTIFICATIONS,
    };
  }

  async markNotificationAsRead(_id: string): Promise<ApiResponse<void>> {
    return {
      success: true,
    };
  }

  async updateProfile(userData: Partial<User>): Promise<ApiResponse<User>> {
    return {
      success: true,
      data: {
        ...DEMO_USER,
        ...userData,
      },
    };
  }
}

export const apiService = new ApiService();
