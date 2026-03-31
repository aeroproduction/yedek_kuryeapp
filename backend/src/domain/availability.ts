export interface CourierAvailability {
  id: string;
  courier_name: string;
  phone?: string | null;
  center_lat: number;
  center_lng: number;
  radius_km: number;
  date: string;
  start_time: string;
  end_time: string;
  slot_minutes: number;
  notes?: string | null;
  created_at: string;
}
