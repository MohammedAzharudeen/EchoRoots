import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handlePreflight } from '../_lib/cors';
import { supabaseAdmin } from '../_lib/supabase';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (handlePreflight(req, res)) return;

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { hotel_slug, language } = req.body as { hotel_slug?: string; language?: string };

  if (!hotel_slug) {
    return res.status(400).json({ error: 'hotel_slug is required' });
  }

  const { data: hotel, error: hotelErr } = await supabaseAdmin
    .from('hotels')
    .select('id')
    .eq('slug', hotel_slug)
    .single();

  if (hotelErr || !hotel) {
    return res.status(404).json({ error: 'Hotel not found' });
  }

  const { data: session, error } = await supabaseAdmin
    .from('guest_sessions')
    .insert({ hotel_id: hotel.id, language: language ?? 'en' })
    .select()
    .single();

  if (error || !session) {
    return res.status(500).json({ error: 'Failed to create session' });
  }

  return res.status(201).json(session);
}
