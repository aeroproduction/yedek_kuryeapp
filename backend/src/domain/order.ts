export type OrderStatus = 'pending' | 'assigned' | 'picked_up' | 'delivered' | 'cancelled';

export type SourcePlatform = 'trendyol' | 'manual';

export interface RestaurantOrder {
  id: string;
  order_code: string;
  delivery_address: string;
  address_note?: string | null;
  delivery_lat?: number | null;
  delivery_lng?: number | null;
  source_platform: SourcePlatform;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
}
