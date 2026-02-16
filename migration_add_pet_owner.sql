-- Add owner_id to pets table
ALTER TABLE public.pets ADD COLUMN IF NOT EXISTS owner_id uuid REFERENCES public.users(id) ON DELETE SET NULL;

-- Optional: Update existing pets to have a default owner if needed
-- UPDATE public.pets SET owner_id = 'your-default-user-id' WHERE owner_id IS NULL;
