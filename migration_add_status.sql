-- Add status column to conversations table
alter table public.conversations 
add column if not exists status text not null default 'consulting' 
check (status in ('consulting', 'applying', 'approved', 'rejected'));

-- Update existing conversations based on message content (heuristic)
update public.conversations c
set status = 'applying'
where exists (
  select 1 from public.messages m 
  where m.conversation_id = c.id 
  and m.text = '里親申請を行いました。'
);
