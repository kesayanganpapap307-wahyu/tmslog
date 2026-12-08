import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://xyaqmlktjyucvwdwbkxl.supabase.co';
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_h7qiHLmVHEH1N2DYpQdLuA_VUzi9xPN';

export const supabase = createClient(supabaseUrl, supabaseKey);

export const mapRouteFromDb = (r) => ({
  id: r.id,
  origin: r.origin,
  destination: r.destination,
  distanceKm: r.distance_km,
  solarAmount: Number(r.solar_amount || 0),
  driverAllowance: Number(r.driver_allowance || 0),
  ratePerKg: Number(r.rate_per_kg || 0),
});

export const mapRouteToDb = (r) => ({
  id: r.id,
  origin: r.origin,
  destination: r.destination,
  distance_km: Number(r.distanceKm || 0),
  solar_amount: Number(r.solarAmount || 0),
  driver_allowance: Number(r.driverAllowance || 0),
  rate_per_kg: Number(r.ratePerKg || 0),
  updated_at: new Date().toISOString(),
});

export const mapShipmentFromDb = (s) => ({
  id: s.id,
  orderCode: s.order_code,
  customer: s.customer,
  plateNumber: s.plate_number,
  driverName: s.driver_name,
  driverPhone: s.driver_phone,
  routeId: s.route_id,
  destination: s.destination,
  cargo: s.cargo,
  ratePerKg: Number(s.rate_per_kg || 0),
  stage: Number(s.stage || 1),
  scheduleDate: s.schedule_date,
  ujSolar: Number(s.uj_solar || 0),
  ujSupir: Number(s.uj_supir || 0),
  ujStatus: s.uj_status,
  taraWeight: s.tara_weight,
  brutoWeight: s.bruto_weight,
  nettoMuat: s.netto_muat,
  sjNumber: s.sj_number,
  loadDate: s.load_date,
  originPhoto: s.origin_photo,
  nettoBongkar: s.netto_bongkar,
  unloadDate: s.unload_date,
  unloadPhoto: s.unload_photo,
  incident: s.incident || null,
});

export const mapShipmentToDb = (s) => ({
  id: s.id,
  order_code: s.orderCode,
  customer: s.customer,
  plate_number: s.plateNumber,
  driver_name: s.driverName,
  driver_phone: s.driverPhone,
  route_id: s.routeId,
  destination: s.destination,
  cargo: s.cargo || 'Wood Chip',
  rate_per_kg: Number(s.ratePerKg || 0),
  stage: Number(s.stage || 1),
  schedule_date: s.scheduleDate,
  uj_solar: Number(s.ujSolar || 0),
  uj_supir: Number(s.ujSupir || 0),
  uj_status: s.ujStatus,
  tara_weight: s.taraWeight ?? null,
  bruto_weight: s.brutoWeight ?? null,
  netto_muat: s.nettoMuat ?? null,
  sj_number: s.sjNumber ?? null,
  load_date: s.loadDate ?? null,
  origin_photo: s.originPhoto ?? null,
  netto_bongkar: s.nettoBongkar ?? null,
  unload_date: s.unloadDate ?? null,
  unload_photo: s.unloadPhoto ?? null,
  incident: s.incident ?? null,
  updated_at: new Date().toISOString(),
});

export const mapHistoricalFromDb = (h) => ({
  id: h.id,
  loadDate: h.load_date,
  unloadDate: h.unload_date,
  plateNumber: h.plate_number,
  destination: h.destination,
  cargo: h.cargo,
  nettoMuat: Number(h.netto_muat || 0),
  nettoBongkar: Number(h.netto_bongkar || 0),
  ratePerKg: Number(h.rate_per_kg || 0),
});

export const mapNotificationFromDb = (n) => ({
  id: n.id,
  targetRole: n.target_role,
  targetPlate: n.target_plate,
  targetLabel: n.target_label,
  title: n.title,
  message: n.message,
  timestamp: n.timestamp_label,
  category: n.category,
  read: Boolean(n.read),
});

export const mapNotificationToDb = (n) => ({
  id: n.id,
  target_role: n.targetRole,
  target_plate: n.targetPlate ?? null,
  target_label: n.targetLabel,
  title: n.title,
  message: n.message,
  timestamp_label: n.timestamp,
  category: n.category || 'INFO',
  read: Boolean(n.read),
});
