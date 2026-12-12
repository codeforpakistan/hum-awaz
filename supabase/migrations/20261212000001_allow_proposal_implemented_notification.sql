-- Allow 'proposal_implemented' alongside 'process_update' in notifications.type
ALTER TABLE public.notifications
  DROP CONSTRAINT IF EXISTS notifications_type_check;

ALTER TABLE public.notifications
  ADD CONSTRAINT notifications_type_check
  CHECK (type IN (
    'proposal_approved',
    'proposal_rejected',
    'proposal_implemented',
    'new_comment',
    'process_ending',
    'vote_milestone',
    'admin_announcement',
    'process_update'
  ));