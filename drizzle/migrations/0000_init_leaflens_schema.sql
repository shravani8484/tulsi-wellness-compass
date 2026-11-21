create type public.app_role as enum ('admin', 'user');
create type public.evidence_level as enum ('traditional_knowledge', 'preliminary_evidence', 'limited_human_evidence', 'clinical_evidence', 'insufficient_evidence');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_language text not null default 'en',
  created_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "Users read own profile" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update to authenticated using (auth.uid() = id);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (auth.uid() = user_id);

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
    values (new.id, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)));
  insert into public.user_roles (user_id, role) values (new.id, 'user');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create table public.plants (
  key text primary key,
  botanical text not null,
  description text not null,
  names jsonb not null default '{}',
  tips jsonb not null default '[]',
  care text not null default ''
);
grant select on public.plants to anon;
grant select on public.plants to authenticated;
grant all on public.plants to service_role;
alter table public.plants enable row level security;
create policy "Anyone can read plants" on public.plants for select to anon, authenticated using (true);
create policy "Admins manage plants" on public.plants for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create table public.remedies (
  id uuid primary key default gen_random_uuid(),
  plant_key text not null references public.plants(key) on delete cascade,
  name text not null,
  traditional_usage text not null,
  ingredients text not null default '',
  preparation text not null,
  claimed_benefits text not null default '',
  evidence evidence_level not null default 'traditional_knowledge',
  research_references text not null default '',
  limitations text not null default '',
  safety_warnings text not null default '',
  contraindications text not null default '',
  created_at timestamptz not null default now()
);
grant select on public.remedies to anon;
grant select on public.remedies to authenticated;
grant all on public.remedies to service_role;
alter table public.remedies enable row level security;
create policy "Anyone can read remedies" on public.remedies for select to anon, authenticated using (true);
create policy "Admins manage remedies" on public.remedies for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create table public.identifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  plant_key text,
  label text not null,
  confidence numeric not null,
  created_at timestamptz not null default now()
);
grant select, insert, delete on public.identifications to authenticated;
grant all on public.identifications to service_role;
alter table public.identifications enable row level security;
create policy "Users read own identifications" on public.identifications for select to authenticated using (auth.uid() = user_id);
create policy "Users insert own identifications" on public.identifications for insert to authenticated with check (auth.uid() = user_id);
create policy "Users delete own identifications" on public.identifications for delete to authenticated using (auth.uid() = user_id);

create table public.collections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  plant_key text not null references public.plants(key) on delete cascade,
  notes text not null default '',
  created_at timestamptz not null default now(),
  unique (user_id, plant_key)
);
grant select, insert, update, delete on public.collections to authenticated;
grant all on public.collections to service_role;
alter table public.collections enable row level security;
create policy "Users read own collection" on public.collections for select to authenticated using (auth.uid() = user_id);
create policy "Users insert own collection" on public.collections for insert to authenticated with check (auth.uid() = user_id);
create policy "Users update own collection" on public.collections for update to authenticated using (auth.uid() = user_id);
create policy "Users delete own collection" on public.collections for delete to authenticated using (auth.uid() = user_id);

create table public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  message text not null,
  rating int,
  created_at timestamptz not null default now()
);
grant select, insert on public.feedback to authenticated;
grant all on public.feedback to service_role;
alter table public.feedback enable row level security;
create policy "Users insert own feedback" on public.feedback for insert to authenticated with check (auth.uid() = user_id);
create policy "Authors and admins read feedback" on public.feedback for select to authenticated
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));

insert into public.plants (key, botanical, description, names, tips, care) values
('rama_tulsi', 'Ocimum tenuiflorum (green)', 'Green-leaved holy basil with a mild, sweet clove aroma.', '{"en":"Rama Tulsi","kn":"ರಾಮ ತುಳಸಿ","te":"రామ తులసి"}', '["Bright green leaves","Green stems","Mild sweet smell"]', 'Full sun, well-drained soil, water when the topsoil dries. Pinch flower buds to keep the plant bushy.'),
('krishna_tulsi', 'Ocimum tenuiflorum (purple)', 'Purple-tinged holy basil with a strong peppery taste.', '{"en":"Krishna Tulsi","kn":"ಕೃಷ್ಣ ತುಳಸಿ","te":"కృష్ణ తులసి"}', '["Purple stems and leaf edges","Stronger peppery smell"]', 'Full to partial sun, warm conditions, moderate watering. Protect from frost.'),
('vana_tulsi', 'Ocimum gratissimum', 'Wild, taller tulsi with larger lemony-clove leaves.', '{"en":"Vana Tulsi","kn":"ವನ ತುಳಸಿ","te":"వన తులసి"}', '["Larger, hairy leaves","Shrubby, tall plant"]', 'Tolerates partial shade and poorer soils; water deeply but infrequently.'),
('kapoor_tulsi', 'Ocimum kilimandscharicum', 'Camphor-scented basil often grown as an insect repellent.', '{"en":"Kapoor Tulsi","kn":"ಕರ್ಪೂರ ತುಳಸಿ","te":"కర్పూర తులసి"}', '["Strong camphor smell","Grey-green soft leaves"]', 'Warm, sunny spot; keep soil lightly moist; prune regularly.'),
('sweet_basil', 'Ocimum basilicum', 'Kitchen basil. Not holy basil, though it looks similar.', '{"en":"Sweet Basil (look-alike)","kn":"ಸಿಹಿ ತುಳಸಿ","te":"తీపి తులసి"}', '["Larger, glossy, smooth leaves","Anise-like smell"]', 'Rich moist soil, full sun, harvest tips often to delay flowering.');

insert into public.remedies (plant_key, name, traditional_usage, ingredients, preparation, claimed_benefits, evidence, research_references, limitations, safety_warnings, contraindications) values
('rama_tulsi', 'Tulsi tea for cold and cough', 'Fresh leaves steeped in hot water as a tea, taken during colds.', '5-7 fresh tulsi leaves, hot water, optional honey', 'Steep washed leaves in hot water for 5 minutes; sip warm, up to twice daily.', 'Traditionally claimed to ease cough and cold symptoms.', 'limited_human_evidence', 'Cohen MM, J Ayurveda Integr Med 2014 (review)', 'Human studies are small and short; effects are modest and not a substitute for treatment.', 'May lower blood sugar; may slow blood clotting.', 'Pregnancy (without medical advice), blood-thinner or diabetes medication.'),
('krishna_tulsi', 'Tulsi tea for cold and cough', 'Fresh leaves steeped in hot water as a tea, taken during colds.', '5-7 fresh tulsi leaves, hot water, optional honey', 'Steep washed leaves in hot water for 5 minutes; sip warm, up to twice daily.', 'Traditionally claimed to ease cough and cold symptoms.', 'limited_human_evidence', 'Cohen MM, J Ayurveda Integr Med 2014 (review)', 'Human studies are small and short; effects are modest and not a substitute for treatment.', 'May lower blood sugar; may slow blood clotting.', 'Pregnancy (without medical advice), blood-thinner or diabetes medication.'),
('rama_tulsi', 'Morning tulsi tea for everyday stress', 'Leaf tea traditionally taken in the morning for calm.', '4-5 fresh tulsi leaves, hot water', 'Steep leaves in hot water for 5 minutes; drink in the morning.', 'Traditionally claimed to reduce everyday stress.', 'preliminary_evidence', 'Jamshidi & Cohen, Evid Based Complement Alternat Med 2017', 'Evidence is preliminary; not a treatment for anxiety or depression.', 'Avoid in pregnancy without medical advice.', 'Pregnancy (without medical advice).'),
('krishna_tulsi', 'Morning tulsi tea for everyday stress', 'Leaf tea traditionally taken in the morning for calm.', '4-5 fresh tulsi leaves, hot water', 'Steep leaves in hot water for 5 minutes; drink in the morning.', 'Traditionally claimed to reduce everyday stress.', 'preliminary_evidence', 'Jamshidi & Cohen, Evid Based Complement Alternat Med 2017', 'Evidence is preliminary; not a treatment for anxiety or depression.', 'Avoid in pregnancy without medical advice.', 'Pregnancy (without medical advice).'),
('vana_tulsi', 'Tulsi tea for cold and cough', 'Fresh leaves steeped in hot water as a tea, taken during colds.', '5-7 fresh tulsi leaves, hot water, optional honey', 'Steep washed leaves in hot water for 5 minutes; sip warm, up to twice daily.', 'Traditionally claimed to ease cough and cold symptoms.', 'limited_human_evidence', 'Cohen MM, J Ayurveda Integr Med 2014 (review)', 'Human studies are small and short; effects are modest and not a substitute for treatment.', 'May lower blood sugar; may slow blood clotting.', 'Pregnancy (without medical advice), blood-thinner or diabetes medication.'),
('vana_tulsi', 'Morning tulsi tea for everyday stress', 'Leaf tea traditionally taken in the morning for calm.', '4-5 fresh tulsi leaves, hot water', 'Steep leaves in hot water for 5 minutes; drink in the morning.', 'Traditionally claimed to reduce everyday stress.', 'preliminary_evidence', 'Jamshidi & Cohen, Evid Based Complement Alternat Med 2017', 'Evidence is preliminary; not a treatment for anxiety or depression.', 'Avoid in pregnancy without medical advice.', 'Pregnancy (without medical advice).'),
('rama_tulsi', 'Leaf paste for minor skin irritation', 'Crushed leaf paste applied to the skin for minor irritation.', 'Fresh tulsi leaves, a few drops of water', 'Crush clean leaves into a paste; apply a small amount; wash off after 15 minutes.', 'Traditionally claimed to soothe minor skin irritation.', 'traditional_knowledge', 'Traditional Ayurvedic use', 'No controlled human studies; traditional use only.', 'Patch test first; stop if rash appears.', 'Broken or infected skin; known basil allergy.'),
('krishna_tulsi', 'Leaf paste for minor skin irritation', 'Crushed leaf paste applied to the skin for minor irritation.', 'Fresh tulsi leaves, a few drops of water', 'Crush clean leaves into a paste; apply a small amount; wash off after 15 minutes.', 'Traditionally claimed to soothe minor skin irritation.', 'traditional_knowledge', 'Traditional Ayurvedic use', 'No controlled human studies; traditional use only.', 'Patch test first; stop if rash appears.', 'Broken or infected skin; known basil allergy.'),
('kapoor_tulsi', 'Leaf paste for minor skin irritation', 'Crushed leaf paste applied to the skin for minor irritation.', 'Fresh tulsi leaves, a few drops of water', 'Crush clean leaves into a paste; apply a small amount; wash off after 15 minutes.', 'Traditionally claimed to soothe minor skin irritation.', 'traditional_knowledge', 'Traditional Ayurvedic use', 'No controlled human studies; traditional use only.', 'Patch test first; stop if rash appears.', 'Broken or infected skin; known basil allergy.');