-- ============================================================================
-- Adiciona o apoio mensal e o card de voluntariado à seção de Doação. Rode
-- uma vez no SQL Editor do Supabase — é seguro rodar mais de uma vez.
-- ============================================================================

alter table aapv.site_settings add column if not exists monthly_amount numeric default 30;
alter table aapv.site_settings add column if not exists monthly_pix_code text;
alter table aapv.site_settings add column if not exists volunteer_whatsapp_message text default 'Olá! Quero ser voluntário(a) da AAPV.';

update aapv.site_settings set
  monthly_amount = 30,
  volunteer_whatsapp_message = 'Olá! Quero ser voluntário(a) da AAPV.';
