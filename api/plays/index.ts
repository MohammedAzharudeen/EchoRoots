import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handlePreflight } from '../_lib/cors';
import { supabaseAdmin } from '../_lib/supabase';
import type { TriggerType } from '@echoroots/shared';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (handlePreflight(req, res)) return;

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const sessionId = req.headers['x-session-id'] as string | undefined;
  if (!sessionId) {
    return res.status(401).json({ error: 'x-session-id header required' });
  }

  const { story_id, trigger_type } = req.body as {
    story_id?: string;
    trigger_type?: TriggerType;
  };

  if (!story_id || !trigger_type) {
    return res.status(400).json({ error: 'story_id and trigger_type are required' });
  }

  const { data, error } = await supabaseAdmin
    .from('story_plays')
    .insert({ story_id, session_id: sessionId, trigger_type })
    .select()
    .single();

  if (error) {
    // Unique constraint = already played in this session — return 409 so client can handle gracefully
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Already played in this session' });
    }
    return res.status(500).json({ error: error.message });
  }

  // Increment play_count on story
  await supabaseAdmin.rpc('increment_play_count', { p_story_id: story_id });

  return res.status(201).json(data);
}
