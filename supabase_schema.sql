-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users Table
create table public.users (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  location text,
  phone text,
  address text,
  email text,
  avatar_url text,
  is_verified boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Pets Table
create table public.pets (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  type text not null check (type in ('dog', 'cat')),
  breed text,
  age text,
  distance text,
  image_url text not null,
  gender text check (gender in ('オス', 'メス')),
  is_emergency boolean default false,
  is_soon boolean default false,
  weight text,
  health text,
  story text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Favorites Table
create table public.favorites (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id) on delete cascade not null,
  pet_id uuid references public.pets(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, pet_id)
);

-- Conversations Table
create table public.conversations (
  id uuid primary key default uuid_generate_v4(),
  pet_id uuid references public.pets(id) on delete cascade not null,
  user_id uuid references public.users(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(pet_id, user_id)
);

-- Messages Table
create table public.messages (
  id uuid primary key default uuid_generate_v4(),
  conversation_id uuid references public.conversations(id) on delete cascade not null,
  sender_role text not null check (sender_role in ('user', 'owner')),
  text text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.users enable row level security;
alter table public.pets enable row level security;
alter table public.favorites enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;

-- Create policies (Allow all for now for simplicity, assuming public API or anon key usage)
create policy "Allow public read access" on public.users for select using (true);
create policy "Allow public read access" on public.pets for select using (true);
create policy "Allow public read access" on public.favorites for select using (true);
create policy "Allow public insert access" on public.favorites for insert with check (true);
create policy "Allow public delete access" on public.favorites for delete using (true);
-- Add more specific policies as needed for conversations/messages
create policy "Allow public select on conversations" on public.conversations for select using (true);
create policy "Allow public insert on conversations" on public.conversations for insert with check (true);
create policy "Allow public select on messages" on public.messages for select using (true);
create policy "Allow public insert on messages" on public.messages for insert with check (true);

-- Seed Data: User
insert into public.users (id, name, location, avatar_url, is_verified)
values 
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', '佐藤 さくら', '東京都', 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5IYV-nLL9AsJzO7-UlOCRSmLJqNwj9f5sI0nU6WI_H-lBNkIrczqdgrRqdpQyqVB8Vxx-foo3aZsDCuDQBNPqBnL1G5HkwTBTmpEz85gNcGHZVwuFEYnu_tUsxt9uJyXyMlSJhIJlY5JU3ywYtKxovEhf10CXcks5TC4TpPtvON-yqdiGa36WskzbPZsLiVL9C3tWsrirPos4p6s_FIk5lZAl7UvRhViuu9sLNDGpvEmlqgKC6pRaQtKaBuORyEqSPLTdLYk7h0U', true);

-- Seed Data: Pets
insert into public.pets (id, name, type, breed, age, distance, gender, is_emergency, is_soon, weight, health, story, image_url)
values
  ('32ea10e6-99c4-406d-bfda-99da30588147', 'チャーリー', 'dog', 'ビーグル', '4 歳', '1.2 km先', 'オス', true, false, null, null, null, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXCs3meirQWrC5R5Enffo5u-TYJngHsDB3KIDMcYb2BhhGZdCL_mOtkEmDH7udDvWAnrA84_aPPX9ZLTfXiouajkfuEoZMOUindRdYUie-ZLUtrtpcNY6l8AdxBkZIGe9s4tCimdvbV5IrHaJEHgl6MaAmGN_2JUm0hx05pnTgMagNi6y_3oYC5alRMdoDMrBJu8e6iItgraNjjHx1YdVjsoCYd_R_udOzohTSviFRA7vv8hxEe3p9T92pncraRtX_IWsAj1-H7jk'),
  ('74d6c4d8-7965-4d0f-ba84-4860f3807204', 'ルナ', 'cat', '雑種', '8 ヶ月', '3.4 km先', 'メス', false, true, null, null, null, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJSlWOIcSmbetL_Lcg2hivGAeB65dV2fW26XWf21PXK6cSxvovpUlLbVhMNDfMRE7YWa0xxFdc2H-5a9o6_XkbPtAjZ_sJ78B2-5eSEv9vNl5VDdRoRSbacu1GgJ6xKAy4YGyZh6gFJt2S55FVbXAOFdBQLK77DVJgijM7UC8ipmWQXxeoaXndi7fgjd52rBxt-EBppJUYj4HK7sp8LjhybBbsx_3NdNnpu9DTcDAb1biLRAdIzzzI-1YzMW3YYq4sICAzFe17d8I'),
  ('9f7236d9-366a-493a-9694-87425121405e', 'バディ', 'dog', 'ゴールデンレトリバー', '2 歳', '2.5 km先', 'オス', false, false, '25 kg', '良好', 'バディは、とても穏やかで甘えん坊な男の子です。日向ぼっこが大好きで、お散歩が日課です。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUr6Mu5R3WIlFcSYQgsF-FJYO3lsV6UXBs7w_1Wo_Cw_YiqwxOfaBJ5RPkopIzMzA1X8zogAczj-mP_-JRL15h6suuLGjfWE5TVVVp2KCfaBNZPAqr0XARQwgvj5-25Du99Fz4l2Tnp86lZZ21wMNFOOvKLAu5QjqzxJtB-s-0rKEYk0WlhnnrTvx6ZFZ7KkKgTV3RrXa7a8cXG3YdTs75etAelUUBVu1hHx0HgK1eUguZt4ukK_1-2VMEiKeAEVg_9py6KweF4GM'),
  ('c5d84715-46ff-4dc8-8f83-36c116499885', 'ベラ', 'cat', 'サバトラ', '4 ヶ月', '1.8 km先', 'メス', false, false, null, null, null, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPTiud2nvIpZd-aVmRw_imSm5V17SET6R_5epZd9WYH2TSp8GBHJ1myISwbrURQkEe0WwgB4l2L1vQckGjLB4LnBN3rTFl9txJQlrmlMWziv-jANsG-oPrvFPr_j6e7l4zt1Pd6-OIA9X9ppReNvyflpscjq6_5NEJbyLjBliOcLPHoYkzO1CF4QpyCte5BSIgFGtbXCv_JlGcOuz8tsNhjEyAoqOXxoq7fCr8PKLcKW9g9dXelU-4a2r7MLfT-WnffbI-lfRujlk'),
  ('e2733c0e-4537-432d-8472-358043657896', 'マックス', 'dog', 'ゴールデン', '5 ヶ月', '5.0 km先', 'オス', false, false, null, null, null, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzVDQXA2l50KKMUsED1g9cpMKGFO3-Uo-JZ1xfbAEyv1So7TOzKcIYfl5CcxAXwaCixD8VcerM_LauGjxWMydxTFUWjDFsIvrwctQo8Dzn6Pn-w6UnwBNCywOOrmfrT8jrMa4iSuh6J0L1-lQZULp2rfygDknoRcohhZwgDHuf5kVfIxqw0i9oljHPqdfIV864aj_v4L4V68JGL-5fpNsLA-Tn0HK1mS5c0qMnR9OZGFuTR0gDekC96Yk_r-0aOAk1pJzPAsaTWhk'),
  ('f8912421-255d-4f1c-905f-0d9258277258', 'デイジー', 'dog', '雑種', '3 歳', '4.2 km先', 'メス', false, false, null, null, null, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAzzr2vHYfs-plcCuChkMN8faqawRm9s__u9OVf0Zui2iHJvL4U0O6XzFX6ujT0W7-v1FlX5uhWrMTTs4KvjRLn8hTbERfVsZLQ_UIz9ccb1ok8YWLJJUwpd9Rjk8gpeDO-Ev7D57d_ZSbcbWfkRTGtE8I3EnB9qnNcuAsdFlmGW9QEuJwdrCIRWONrSMg1CPnTkA-cWurNxzc2xqO-aO9VrrPzfCtdCHBCsAJlABc6R88PFtYUAbx5PoX8jrkYhNXf9dICeNkTho');

-- Create a simplified conversation using placeholders (needs real UUIDs, doing best effort mock for initial state)
-- Ignoring for now to avoid foreign key errors if UUIDs don't match exactly. Can be added manually later.
