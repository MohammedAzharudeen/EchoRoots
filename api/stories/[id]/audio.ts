import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handlePreflight } from '../../_lib/cors';
import { supabaseAdmin } from '../../_lib/supabase';
import { AUDIO_URL_TTL_SECONDS } from '@echoroots/shared';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (handlePreflight(req, res)) return;

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { id } = req.query as { id: string };
  const sessionId = req.headers['x-session-id'] as string | undefined;

  if (!sessionId) {
    return res.status(401).json({ error: 'x-session-id header required' });
  }

  // Verify session exists
  const { data: session } = await supabaseAdmin
    .from('guest_sessions')
    .select('id, is_paid, free_plays_used')
    .eq('id', sessionId)
    .single();

  if (!session) {
    return res.status(401).json({ error: 'Invalid session' });
  }

  // Fetch the published story
  const { data: story } = await supabaseAdmin
    .from('stories')
    .select('id, audio_url, status')
    .eq('id', id)
    .eq('status', 'published')
    .single();

  if (!story || !story.audio_url) {
    return res.status(404).json({ error: 'Story not found' });
  }

  // Extract storage path from the URL
  const urlParts = story.audio_url.split('/storage/v1/object/public/audio/');
  const storagePath = urlParts[1];

  if (!storagePath) {
    return res.status(500).json({ error: 'Invalid audio URL format' });
  }

  const { data: signedUrl, error } = await supabaseAdmin.storage
    .from('audio')
    .createSignedUrl(storagePath, AUDIO_URL_TTL_SECONDS);

  if (error || !signedUrl) {
    return res.status(500).json({ error: 'Failed to generate signed URL' });
  }

  return res.status(200).json({ url: signedUrl.signedUrl });
}
