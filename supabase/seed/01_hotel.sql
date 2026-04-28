-- Dev seed: Meghalaya demo hotel
-- hotel_id is fixed so local dev and test scripts can reference it
insert into hotels (id, name, slug, location, settings)
values (
  '00000000-0000-0000-0000-000000000001',
  'Meghalaya Heritage Hotel',
  'meghalaya-heritage',
  'Shillong, Meghalaya, India',
  '{
    "taxi_number": "+91-9876543210",
    "reception_number": "+91-364-2220000",
    "emergency_number": "112",
    "check_in_time": "14:00",
    "check_out_time": "11:00"
  }'
)
on conflict (id) do nothing;

-- Dev narrator
insert into narrators (id, hotel_id, name, village, language, dialect, bio, royalty_type, consent_date, consent_type)
values (
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000001',
  'Bah Donbok Nongkynmaw',
  'Mawphlang Village',
  'en',
  'Khasi',
  'Elder storyteller and keeper of Khasi oral traditions from Mawphlang village. Has been sharing the stories of the sacred grove for over 40 years.',
  'one_time',
  '2026-01-15',
  'verbal_recorded'
)
on conflict (id) do nothing;
