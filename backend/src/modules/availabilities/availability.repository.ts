import { CourierAvailability } from '../../domain/availability';

const now = () => new Date().toISOString();

const availabilityStore: CourierAvailability[] = [
  {
    id: '1',
    courier_name: 'Demo Kurye',
    phone: '+90 555 000 00 00',
    center_lat: 41.0082,
    center_lng: 28.9784,
    radius_km: 5,
    date: '2026-03-28',
    start_time: '10:00',
    end_time: '18:00',
    slot_minutes: 60,
    notes: 'Merkez bolge',
    created_at: now(),
  },
];

export const availabilityRepository = {
  findAll(): CourierAvailability[] {
    return availabilityStore;
  },

  create(payload: Omit<CourierAvailability, 'id' | 'created_at'>): CourierAvailability {
    const record: CourierAvailability = {
      ...payload,
      id: String(availabilityStore.length + 1),
      created_at: now(),
    };

    availabilityStore.unshift(record);
    return record;
  },
};
