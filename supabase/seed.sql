-- Sample processes for local development (runs automatically during `supabase db reset`)
INSERT INTO public.processes (
  id,
  title,
  title_ur,
  description,
  description_ur,
  status,
  category,
  start_date,
  end_date,
  organization,
  visibility
)
VALUES
  (
    '11111111-1111-4111-8111-111111111101',
    'Education Reform Initiative',
    'تعلیمی اصلاحات',
    'Share your ideas on improving the education system in Pakistan',
    'پاکستان میں تعلیمی نظام کو بہتر بنانے کے لیے اپنے خیالات شیئر کریں',
    'active',
    'education',
    NOW(),
    NOW() + INTERVAL '30 days',
    'Ministry of Education',
    'public'
  ),
  (
    '11111111-1111-4111-8111-111111111102',
    'Healthcare Accessibility Program',
    'صحت کی سہولیات',
    'Discuss ways to make healthcare more accessible to all citizens',
    'تمام شہریوں کے لیے صحت کی سہولیات کو بہتر بنانے پر تبادلہ خیال',
    'active',
    'healthcare',
    NOW(),
    NOW() + INTERVAL '45 days',
    'Ministry of Health',
    'public'
  ),
  (
    '11111111-1111-4111-8111-111111111103',
    'Green Pakistan Initiative',
    'سبز پاکستان',
    'Environmental conservation and climate action proposals',
    'ماحولیاتی تحفظ اور موسمیاتی اقدامات',
    'active',
    'environment',
    NOW(),
    NOW() + INTERVAL '60 days',
    'Climate Change Ministry',
    'public'
  )
ON CONFLICT (id) DO NOTHING;