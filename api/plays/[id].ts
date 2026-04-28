import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handlePreflight } from '../_lib/cors';
import { supabaseAdmin } from '../_lib/supabase';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (handlePreflight(req, res)) return;

  if (req.method !== 'PATCH') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { id } = req.query as { id: string };
  const sessionId = req.headers['x-session-id'] as string | undefined;

  if (!sessionId) {
    return res.status(401).json({ error: 'x-session-id header required' });
  }

  const { duration_played, skipped } = req.body as {
    duration_played?: number;
    skipped?: boolean;
  };

  const { data, error } = await supabaseAdmin
    .from('story_plays')
    .update({
      completed_at: new Date().toISOString(),
      duration_played,
      skipped: skipped ?? false,
    })
    .eq('id', id)
    .eq('session_id', sessionId)
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  if (!data) {
    return res.status(404).json({ error: 'Play record not found' });
  }

  // Increment completion_count if not skipped
  if (!skipped) {
    await supabaseAdmin.rpc('increment_completion_count', {
      p_story_id: data.story_id,
    });
  }

  return res.status(200).json(data);
}
