import { RestaurantOrder } from '../../domain/order';

const now = () => new Date().toISOString();

const orderStore: RestaurantOrder[] = [
  {
    id: '1',
    order_code: 'TY-1001',
    delivery_address: 'Kadikoy, Istanbul',
    address_note: 'Kapiyi cal',
    delivery_lat: 40.9917,
    delivery_lng: 29.0277,
    source_platform: 'trendyol',
    status: 'pending',
    created_at: now(),
    updated_at: now(),
  },
];

export const orderRepository = {
  findAll(): RestaurantOrder[] {
    return orderStore;
  },

  findById(id: string): RestaurantOrder | undefined {
    return orderStore.find((order) => order.id === id);
  },

  create(payload: Omit<RestaurantOrder, 'id' | 'created_at' | 'updated_at'>): RestaurantOrder {
    const record: RestaurantOrder = {
      ...payload,
      id: String(orderStore.length + 1),
      created_at: now(),
      updated_at: now(),
    };

    orderStore.unshift(record);
    return record;
  },
};
