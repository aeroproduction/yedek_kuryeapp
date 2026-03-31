import { z } from 'zod';
import { CourierAvailability } from '../../domain/availability';
import { availabilityRepository } from './availability.repository';

const createAvailabilitySchema = z.object({
  courier_name: z.string().min(1),
  phone: z.string().nullable().optional(),
  center_lat: z.number(),
  center_lng: z.number(),
  radius_km: z.number().positive(),
  date: z.string().min(1),
  start_time: z.string().min(1),
  end_time: z.string().min(1),
  slot_minutes: z.number().int().positive().default(60),
  notes: z.string().nullable().optional(),
});

export type CreateAvailabilityInput = z.infer<typeof createAvailabilitySchema>;

export const availabilityService = {
  list(): CourierAvailability[] {
    return availabilityRepository.findAll();
  },

  create(rawInput: CreateAvailabilityInput): CourierAvailability {
    const input = createAvailabilitySchema.parse(rawInput);
    return availabilityRepository.create(input);
  },
};
