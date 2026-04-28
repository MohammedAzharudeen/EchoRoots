-- Dev seed: 4 test stories at real Meghalaya GPS coordinates
-- Mawphlang Sacred Grove: 25.4219° N, 91.7669° E
-- Elephant Falls: 25.5267° N, 91.8444° E
-- Shillong Peak: 25.5700° N, 91.8830° E
-- Ward's Lake: 25.5744° N, 91.8826° E

insert into stories (
  id, hotel_id, narrator_id,
  title, description, category, status, content_type,
  coordinates, trigger_radius_m,
  language, transcript, cultural_note
)
values
(
  '10000000-0000-0000-0000-000000000001',
  '00000000-0000-0000-0000-000000000001',
  '00000000-0000-0000-0000-000000000002',
  'The Sacred Grove of Mawphlang',
  'The Mawphlang Sacred Grove is one of the oldest preserved ecosystems in Meghalaya, protected for centuries by the Khasi community.',
  'sacred_site',
  'published',
  'human_upload',
  ST_GeogFromText('SRID=4326;POINT(91.7669 25.4219)'),
  100,
  'en',
  'I am Bah Donbok, and I have walked this sacred grove since I was a child. Nothing may be taken from here — not a leaf, not a stone. The law of the Khasi people protects this place, and the spirits of our ancestors watch over it...',
  'Visitors must not remove anything from the grove — this is both cultural law and sacred belief. Photography requires community elder permission.'
),
(
  '10000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000001',
  null,
  'Elephant Falls: Three Layers of Water',
  'Elephant Falls is a three-tier waterfall in Shillong, named after an elephant-shaped rock that once stood nearby.',
  'nature',
  'published',
  'ai_generated',
  ST_GeogFromText('SRID=4326;POINT(91.8444 25.5267)'),
  120,
  'en',
  'The British colonial administrators named these falls after the elephant rock that guarded the entrance. The Khasi people know them as Ka Kshaid Lai Pateng Khohsiew — the three-step falls...',
  null
),
(
  '10000000-0000-0000-0000-000000000003',
  '00000000-0000-0000-0000-000000000001',
  null,
  'Shillong Peak: Roof of Meghalaya',
  'At 1,965 metres, Shillong Peak is the highest point in Meghalaya and the spiritual heart of the Khasi homeland.',
  'history',
  'published',
  'ai_generated',
  ST_GeogFromText('SRID=4326;POINT(91.8830 25.5700)'),
  150,
  'en',
  'The Khasi name for this peak is Lum Sohpetbneng — the navel of heaven. Ancient oral tradition holds that the original 16 families descended from the heavens to earth at this very spot...',
  'This is a restricted IAF zone — the radar installation is off-limits. The viewpoint is publicly accessible.'
),
(
  '10000000-0000-0000-0000-000000000004',
  '00000000-0000-0000-0000-000000000001',
  null,
  'Ward''s Lake: A Colonial Garden',
  'Built in 1894 by Chief Commissioner Sir William Ward, this artificial lake in the heart of Shillong reflects both British urban planning and Khasi adaptability.',
  'history',
  'draft',
  'ai_generated',
  ST_GeogFromText('SRID=4326;POINT(91.8826 25.5744)'),
  80,
  'en',
  null,
  null
)
on conflict (id) do nothing;
