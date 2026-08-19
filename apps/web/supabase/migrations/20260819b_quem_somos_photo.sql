-- ============================================================================
-- Adiciona uma foto real à seção "Quem somos". Rode uma vez no SQL Editor do
-- Supabase — é seguro rodar mais de uma vez.
-- ============================================================================

alter table aapv.site_settings add column if not exists quem_somos_image text;

update aapv.site_settings set quem_somos_image = '/gallery/aapv-04.jpg';
