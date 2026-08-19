-- ============================================================================
-- Atualiza o conteúdo já existente para as fotos reais e o texto correto da
-- missão (famílias carentes com crianças e adultos com necessidades
-- especiais). Rode uma vez no SQL Editor do Supabase — é seguro rodar mais
-- de uma vez, só reaplica os mesmos valores.
-- ============================================================================

update aapv.site_settings set
  hero_subtitle = 'A Associação Amor pela Vida acolhe famílias carentes com crianças e adultos com necessidades especiais, levando cesta básica, fraldas e medicamentos a quem precisa de ajuda hoje — não amanhã.',
  hero_image = '/gallery/aapv-11.jpg',
  quem_somos_p1 = 'A AAPV nasceu do trabalho voluntário de moradores que decidiram não esperar por soluções distantes. Hoje acolhemos famílias carentes com crianças e adultos com necessidades especiais, mantendo uma rede de doadores, voluntários e famílias cadastradas.',
  quem_somos_missao_texto = 'cuidar de famílias carentes com crianças e adultos com necessidades especiais, atendendo primeiro o que não pode esperar — alimento, higiene e medicamento.',
  acoes_image_1 = '/gallery/aapv-14.jpg',
  acoes_image_2 = '/gallery/aapv-19.jpg',
  galeria_subtitle = 'Cada foto é um registro real do trabalho voluntário da AAPV — cestas básicas, fraldas e medicamentos chegando às famílias carentes com crianças e adultos com necessidades especiais atendidas pela associação.',
  pix_key = '01391598350',
  pix_key_label = 'CPF',
  address_text = 'Residencial Francisca Trindade, CS 33, QD I — Santa Maria, Teresina/PI',
  footer_text = 'Associação Amor pela Vida — cuidamos de famílias carentes com crianças e adultos com necessidades especiais, levando alimento, higiene e saúde a quem mais precisa.';

update aapv.needs set description = 'Arroz, feijão, óleo e itens essenciais entregues diretamente às famílias carentes cadastradas.' where title = 'Cesta básica';
update aapv.needs set description = 'Fraldas infantis e geriátricas para crianças e adultos com necessidades especiais.' where title = 'Fraldas';
update aapv.needs set description = 'Remédios de uso contínuo e itens de cuidado para crianças e adultos especiais que não podem comprar.' where title = 'Medicamentos';

update aapv.team_members set description = 'Cadastram famílias carentes, avaliam necessidades de crianças e adultos especiais e garantem que a ajuda chegue a quem mais precisa.' where role_title = 'Assistência Social';
update aapv.team_members set description = 'Orienta o uso correto dos medicamentos e cuida dos casos de crianças e adultos com necessidades especiais.' where role_title = 'Saúde & Medicamentos';
