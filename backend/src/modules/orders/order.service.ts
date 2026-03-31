import { z } from 'zod';
import { RestaurantOrder } from '../../domain/order';
import { orderRepository } from './order.repository';

const createOrderSchema = z.object({
  order_code: z.string().min(1),
  delivery_address: z.string().min(1),
  address_note: z.string().nullable().optional(),
  delivery_lat: z.number().nullable().optional(),
  delivery_lng: z.number().nullable().optional(),
  source_platform: z.enum(['trendyol', 'manual']).default('manual'),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;

export const orderService = {
  list(): RestaurantOrder[] {
    return orderRepository.findAll();
  },

  getById(id: string): RestaurantOrder | undefined {
    return orderRepository.findById(id);
  },

  create(rawInput: CreateOrderInput): RestaurantOrder {
    const input = createOrderSchema.parse(rawInput);

    return orderRepository.create({
      ...input,
      status: 'pending',
    });
  },
};
