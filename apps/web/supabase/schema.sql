-- ============================================================================
-- Schema para o site da AAPV (Associação Amor pela Vida)
-- Roda no MESMO projeto Supabase do site do GT Mulheres, mas isolado no
-- schema "aapv" — não mexe em nenhuma tabela do GT Mulheres.
-- Rode este arquivo inteiro no Supabase: Dashboard -> SQL Editor -> New query
-- ============================================================================

create schema if not exists aapv;

-- 1. Configurações gerais do site (linha única com todos os textos/links)
create table if not exists aapv.site_settings (
  id uuid primary key default gen_random_uuid(),
  logo_url text,

  hero_badge_text text default 'Associação sem fins lucrativos',
  hero_title_line1 text default 'Sua doação vira',
  hero_title_highlight text default 'comida, cuidado',
  hero_title_line2 text default 'e saúde.',
  hero_subtitle text,
  hero_image text,
  hero_stat_number integer default 100,
  hero_stat_suffix text default '+',
  hero_stat_label text default 'entregas realizadas',

  marquee_words text default 'Cesta básica,Fraldas,Medicamentos,Amor pela vida,Doe via PIX,AAPV',

  quem_somos_eyebrow text default 'Associação Amor pela Vida',
  quem_somos_title text default 'Quem somos',
  quem_somos_p1 text,
  quem_somos_missao_label text default 'Nossa missão:',
  quem_somos_missao_texto text,
  quem_somos_p3 text,
  quem_somos_image text,

  acoes_title text,
  acoes_image_1 text,
  acoes_image_2 text,

  doacao_title text,
  doacao_subtitle text,

  galeria_eyebrow text default 'Nossas ações em imagens',
  galeria_title text default 'Galeria',
  galeria_subtitle text,

  equipe_eyebrow text default 'Estrutura organizacional',
  equipe_title text default 'Nossa Equipe',
  equipe_subtitle text,

  phone_display text,
  whatsapp_number text,
  whatsapp_message text default 'Olá, quero ajudar a AAPV',

  pix_key text,
  pix_key_label text default 'telefone',
  pix_static_code text,
  monthly_amount numeric default 30,
  monthly_pix_code text,
  volunteer_whatsapp_message text default 'Olá! Quero ser voluntário(a) da AAPV.',

  address_text text,
  contact_email text,
  footer_text text,

  updated_at timestamptz default now()
);

-- Compatibilidade com instalações anteriores do banco
alter table aapv.site_settings
  add column if not exists quem_somos_image text;
alter table aapv.site_settings
  add column if not exists monthly_amount numeric default 30;
alter table aapv.site_settings
  add column if not exists monthly_pix_code text;
alter table aapv.site_settings
  add column if not exists volunteer_whatsapp_message text default 'Olá! Quero ser voluntário(a) da AAPV.';

-- 2. Cards da seção "Ações / Destino das doações" (cesta básica, fraldas...)
create table if not exists aapv.needs (
  id uuid primary key default gen_random_uuid(),
  icon text default 'ShoppingBasket',
  title text not null,
  description text,
  "order" integer default 0,
  created_at timestamptz default now()
);

-- 3. Valores sugeridos de doação via PIX
create table if not exists aapv.pix_amounts (
  id uuid primary key default gen_random_uuid(),
  amount numeric not null,
  impact_text text,
  pix_code text,
  "order" integer default 0,
  active boolean default true,
  created_at timestamptz default now()
);

-- 4. Galeria de fotos das ações
create table if not exists aapv.gallery_items (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  alt_text text,
  caption text,
  "order" integer default 0,
  active boolean default true,
  created_at timestamptz default now()
);

-- 5. Equipe / organograma
create table if not exists aapv.team_members (
  id uuid primary key default gen_random_uuid(),
  icon text default 'Users',
  role_title text not null,
  name_label text not null,
  description text,
  level integer default 2,
  "order" integer default 0,
  created_at timestamptz default now()
);

-- ============================================================================
-- Permissões do schema isolado "aapv" (necessário pra API do Supabase
-- enxergar essas tabelas sem tocar em nada do resto do projeto)
-- ============================================================================

grant usage on schema aapv to anon, authenticated;
grant all on all tables in schema aapv to anon, authenticated;
grant all on all sequences in schema aapv to anon, authenticated;
alter default privileges in schema aapv grant all on tables to anon, authenticated;

-- ============================================================================
-- Row Level Security (RLS)
-- Leitura pública (o site é institucional, todo mundo pode ver o conteúdo).
-- Escrita: liberada para qualquer usuário autenticado com a anon key, já que
-- o painel /admin usa login próprio (usuário/senha fixos no código), não o
-- Supabase Auth. Se depois quiser travar a escrita, mova o CRUD para uma
-- Edge Function que valida a sessão do painel.
-- ============================================================================

alter table aapv.site_settings enable row level security;
alter table aapv.needs enable row level security;
alter table aapv.pix_amounts enable row level security;
alter table aapv.gallery_items enable row level security;
alter table aapv.team_members enable row level security;

drop policy if exists "Leitura pública" on aapv.site_settings;
create policy "Leitura pública" on aapv.site_settings for select using (true);
drop policy if exists "Leitura pública" on aapv.needs;
create policy "Leitura pública" on aapv.needs for select using (true);
drop policy if exists "Leitura pública" on aapv.pix_amounts;
create policy "Leitura pública" on aapv.pix_amounts for select using (true);
drop policy if exists "Leitura pública" on aapv.gallery_items;
create policy "Leitura pública" on aapv.gallery_items for select using (true);
drop policy if exists "Leitura pública" on aapv.team_members;
create policy "Leitura pública" on aapv.team_members for select using (true);

drop policy if exists "Escrita liberada (admin via painel proprio)" on aapv.site_settings;
create policy "Escrita liberada (admin via painel proprio)" on aapv.site_settings for all using (true) with check (true);
drop policy if exists "Escrita liberada (admin via painel proprio)" on aapv.needs;
create policy "Escrita liberada (admin via painel proprio)" on aapv.needs for all using (true) with check (true);
drop policy if exists "Escrita liberada (admin via painel proprio)" on aapv.pix_amounts;
create policy "Escrita liberada (admin via painel proprio)" on aapv.pix_amounts for all using (true) with check (true);
drop policy if exists "Escrita liberada (admin via painel proprio)" on aapv.gallery_items;
create policy "Escrita liberada (admin via painel proprio)" on aapv.gallery_items for all using (true) with check (true);
drop policy if exists "Escrita liberada (admin via painel proprio)" on aapv.team_members;
create policy "Escrita liberada (admin via painel proprio)" on aapv.team_members for all using (true) with check (true);

-- ============================================================================
-- Storage: bucket público para as imagens enviadas pelo painel admin
-- (logo, imagens de seção, fotos da galeria, fotos da equipe...)
-- ============================================================================

insert into storage.buckets (id, name, public)
values ('aapv-site-images', 'aapv-site-images', true)
on conflict (id) do nothing;

drop policy if exists "AAPV - Leitura pública das imagens" on storage.objects;
create policy "AAPV - Leitura pública das imagens"
  on storage.objects for select
  using (bucket_id = 'aapv-site-images');

drop policy if exists "AAPV - Upload liberado (admin via painel proprio)" on storage.objects;
create policy "AAPV - Upload liberado (admin via painel proprio)"
  on storage.objects for insert
  with check (bucket_id = 'aapv-site-images');

drop policy if exists "AAPV - Delete liberado (admin via painel proprio)" on storage.objects;
create policy "AAPV - Delete liberado (admin via painel proprio)"
  on storage.objects for delete
  using (bucket_id = 'aapv-site-images');

-- ============================================================================
-- Seed inicial com o conteúdo atual do site (rode uma vez só)
-- ============================================================================

insert into aapv.site_settings (
  logo_url, hero_subtitle, hero_image,
  quem_somos_p1, quem_somos_missao_texto, quem_somos_p3,
  acoes_title, acoes_image_1, acoes_image_2,
  doacao_title, doacao_subtitle,
  galeria_subtitle, equipe_subtitle,
  phone_display, whatsapp_number,
  pix_key, pix_key_label, address_text, contact_email, footer_text
)
select
  'https://horizons-cdn.hostinger.com/a3d8b2e4-b9c0-4e7c-97c1-ed108018869a/409c760e15f8358949ecf02bdf32910e.png',
  'A Associação Amor pela Vida acolhe famílias carentes com crianças e adultos com necessidades especiais, levando cesta básica, fraldas e medicamentos a quem precisa de ajuda hoje — não amanhã.',
  '/gallery/aapv-11.jpg',
  'A AAPV nasceu do trabalho voluntário de moradores que decidiram não esperar por soluções distantes. Hoje acolhemos famílias carentes com crianças e adultos com necessidades especiais, mantendo uma rede de doadores, voluntários e famílias cadastradas.',
  'cuidar de famílias carentes com crianças e adultos com necessidades especiais, atendendo primeiro o que não pode esperar — alimento, higiene e medicamento.',
  'Cada doação recebida é convertida em itens, entregue por voluntários e registrada. Nada fica no caminho: quem doa sabe exatamente para onde o recurso foi.',
  'Todas as doações são destinadas a cesta básica, fraldas e medicamentos',
  '/gallery/aapv-14.jpg',
  '/gallery/aapv-19.jpg',
  'Doe hoje. A entrega acontece esta semana.',
  'Escolha um valor sugerido ou informe quanto quiser doar. A doação é única, feita por PIX, e se transforma em cesta básica, fraldas e medicamentos para famílias atendidas pela AAPV.',
  'Cada foto é um registro real do trabalho voluntário da AAPV — cestas básicas, fraldas e medicamentos chegando às famílias carentes com crianças e adultos com necessidades especiais atendidas pela associação.',
  'A AAPV é movida por voluntários. Conheça a estrutura que organiza o trabalho — da presidência às equipes que fazem a doação chegar a quem precisa.',
  '(86) 99456-5299',
  '5586994565299',
  '01391598350',
  'CPF',
  'Residencial Francisca Trindade, CS 33, QD I — Santa Maria, Teresina/PI',
  'contato@aapv.org.br',
  'Associação Amor pela Vida — cuidamos de famílias carentes com crianças e adultos com necessidades especiais, levando alimento, higiene e saúde a quem mais precisa.'
where not exists (select 1 from aapv.site_settings);

insert into aapv.needs (icon, title, description, "order")
select * from (values
  ('ShoppingBasket', 'Cesta básica', 'Arroz, feijão, óleo e itens essenciais entregues diretamente às famílias carentes cadastradas.', 0),
  ('Baby', 'Fraldas', 'Fraldas infantis e geriátricas para crianças e adultos com necessidades especiais.', 1),
  ('Pill', 'Medicamentos', 'Remédios de uso contínuo e itens de cuidado para crianças e adultos especiais que não podem comprar.', 2)
) as v(icon, title, description, "order")
where not exists (select 1 from aapv.needs);

insert into aapv.pix_amounts (amount, impact_text, "order")
select * from (values
  (25, 'um pacote de fraldas para um idoso acamado', 0),
  (50, 'apoio direto às famílias atendidas pela AAPV', 1),
  (100, 'uma cesta básica completa para uma família', 2),
  (200, 'medicamentos de uso contínuo por um mês', 3)
) as v(amount, impact_text, "order")
where not exists (select 1 from aapv.pix_amounts);

insert into aapv.gallery_items (image_url, alt_text, caption, "order")
select * from (values
  ('/gallery/aapv-01.jpg', 'Cestas de doações da AAPV prontas para entrega', 'Doações preparadas para entrega', 0),
  ('/gallery/aapv-02.jpg', 'Voluntária da AAPV entregando doações a uma família', 'Entrega às famílias cadastradas', 1),
  ('/gallery/aapv-03.jpg', 'Criança sorrindo ao receber apoio da AAPV', 'Alegria de quem é atendido', 2),
  ('/gallery/aapv-04.jpg', 'Voluntárias da AAPV entregando cestas a famílias', 'Ação solidária da AAPV', 3),
  ('/gallery/aapv-05.jpg', 'Ação da AAPV com doações organizadas', 'Doações organizadas para entrega', 4),
  ('/gallery/aapv-06.jpg', 'Voluntários da AAPV em ação de entrega', 'Voluntários em ação', 5),
  ('/gallery/aapv-07.jpg', 'Família recebendo cesta básica da AAPV', 'Cesta básica entregue a família', 6),
  ('/gallery/aapv-08.jpg', 'Ação solidária da AAPV com a comunidade', 'Ação com a comunidade', 7),
  ('/gallery/aapv-09.jpg', 'Voluntários da AAPV organizando doações', 'Preparação das doações', 8),
  ('/gallery/aapv-10.jpg', 'Entrega de itens de higiene pela AAPV', 'Entrega de itens de higiene', 9),
  ('/gallery/aapv-11.jpg', 'Crianças atendidas pela AAPV', 'Crianças atendidas pela associação', 10),
  ('/gallery/aapv-12.jpg', 'Idosos recebendo apoio da AAPV', 'Apoio a idosos atendidos', 11),
  ('/gallery/aapv-13.jpg', 'Equipe da AAPV durante ação solidária', 'Equipe durante a ação', 12),
  ('/gallery/aapv-14.jpg', 'Doações de alimentos e higiene da AAPV', 'Alimentos e itens de higiene', 13),
  ('/gallery/aapv-15.jpg', 'Voluntária da AAPV acolhendo uma família', 'Acolhimento às famílias', 14),
  ('/gallery/aapv-16.jpg', 'Ação da AAPV reunindo famílias atendidas', 'Famílias atendidas reunidas', 15),
  ('/gallery/aapv-17.jpg', 'Entrega de doações pela AAPV', 'Mais uma entrega realizada', 16),
  ('/gallery/aapv-18.jpg', 'Registro de ação solidária da AAPV', 'Registro de uma ação da AAPV', 17),
  ('/gallery/aapv-19.jpg', 'Voluntários da AAPV com famílias atendidas', 'Voluntários com famílias atendidas', 18),
  ('/gallery/aapv-20.jpg', 'Ação da AAPV levando cuidado às famílias', 'Cuidado levado às famílias', 19),
  ('/gallery/aapv-21.jpg', 'Momento de uma ação solidária da AAPV', 'Momento de uma ação da AAPV', 20)
) as v(image_url, alt_text, caption, "order")
where not exists (select 1 from aapv.gallery_items);

insert into aapv.team_members (icon, role_title, name_label, description, level, "order")
select * from (values
  ('Crown', 'Presidência', 'Diretoria Executiva', 'Representa a associação, define diretrizes e responde pela AAPV perante doadores e parceiros.', 0, 0),
  ('Users', 'Coordenação Geral', 'Coordenadores', 'Planejam as ações, organizam a agenda de entregas e supervisionam as equipes de campo.', 1, 0),
  ('HeartHandshake', 'Assistência Social', 'Assistentes Sociais', 'Cadastram famílias carentes, avaliam necessidades de crianças e adultos especiais e garantem que a ajuda chegue a quem mais precisa.', 2, 0),
  ('Package', 'Logística & Doações', 'Equipe de Logística', 'Recebem, separam e distribuem cestas básicas, fraldas e medicamentos às famílias atendidas.', 2, 1),
  ('Stethoscope', 'Saúde & Medicamentos', 'Equipe de Saúde', 'Orienta o uso correto dos medicamentos e cuida dos casos de crianças e adultos com necessidades especiais.', 2, 2),
  ('Megaphone', 'Comunicação & Captação', 'Equipe de Comunicação', 'Divulga as ações, mobiliza doadores e mantém a transparência sobre o uso das doações.', 2, 3)
) as v(icon, role_title, name_label, description, level, "order")
where not exists (select 1 from aapv.team_members);
