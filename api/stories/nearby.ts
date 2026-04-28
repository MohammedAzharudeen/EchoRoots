import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handlePreflight } from '../_lib/cors';
import { supabaseAdmin } from '../_lib/supabase';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (handlePreflight(req, res)) return;

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { lat, lng, hotel_id, radius_m = '500' } = req.query as Record<string, string>;

  if (!lat || !lng || !hotel_id) {
    return res.status(400).json({ error: 'lat, lng, hotel_id are required' });
  }

  const latNum = parseFloat(lat);
  const lngNum = parseFloat(lng);
  const radiusNum = Math.min(parseInt(radius_m, 10), 2000);

  if (isNaN(latNum) || isNaN(lngNum)) {
    return res.status(400).json({ error: 'Invalid coordinates' });
  }

  // PostGIS ST_DWithin query via Supabase RPC
  const { data, error } = await supabaseAdmin.rpc('stories_within_radius', {
    p_hotel_id: hotel_id,
    p_lat: latNum,
    p_lng: lngNum,
    p_radius_m: radiusNum,
  });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.status(200).json(data ?? []);
}
