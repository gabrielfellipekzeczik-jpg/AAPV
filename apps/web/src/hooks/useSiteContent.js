import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export const DEFAULT_SETTINGS = {
  logo_url: 'https://horizons-cdn.hostinger.com/a3d8b2e4-b9c0-4e7c-97c1-ed108018869a/409c760e15f8358949ecf02bdf32910e.png',
  hero_badge_text: 'Associação sem fins lucrativos',
  hero_title_line1: 'Sua doação vira',
  hero_title_highlight: 'comida, cuidado',
  hero_title_line2: 'e saúde.',
  hero_subtitle: 'A Associação Amor pela Vida acolhe famílias carentes com crianças e adultos com necessidades especiais, levando cesta básica, fraldas e medicamentos a quem precisa de ajuda hoje — não amanhã.',
  hero_image: '/gallery/aapv-11.jpg',
  hero_stat_number: 100,
  hero_stat_suffix: '+',
  hero_stat_label: 'entregas realizadas',
  marquee_words: 'Cesta básica,Fraldas,Medicamentos,Amor pela vida,Doe via PIX,AAPV',
  quem_somos_eyebrow: 'Associação Amor pela Vida',
  quem_somos_title: 'Quem somos',
  quem_somos_p1: 'A AAPV nasceu do trabalho voluntário de moradores que decidiram não esperar por soluções distantes. Hoje acolhemos famílias carentes com crianças e adultos com necessidades especiais, mantendo uma rede de doadores, voluntários e famílias cadastradas.',
  quem_somos_missao_label: 'Nossa missão:',
  quem_somos_missao_texto: 'cuidar de famílias carentes com crianças e adultos com necessidades especiais, atendendo primeiro o que não pode esperar — alimento, higiene e medicamento.',
  quem_somos_p3: 'Cada doação recebida é convertida em itens, entregue por voluntários e registrada. Nada fica no caminho: quem doa sabe exatamente para onde o recurso foi.',
  quem_somos_image: '/gallery/aapv-04.jpg',
  acoes_title: 'Todas as doações são destinadas a cesta básica, fraldas e medicamentos',
  acoes_image_1: '/gallery/aapv-14.jpg',
  acoes_image_2: '/gallery/aapv-19.jpg',
  doacao_title: 'Doe hoje. A entrega acontece esta semana.',
  doacao_subtitle: 'Escolha um valor sugerido ou informe quanto quiser doar. A doação é única, feita por PIX, e se transforma em cesta básica, fraldas e medicamentos para famílias atendidas pela AAPV.',
  galeria_eyebrow: 'Nossas ações em imagens',
  galeria_title: 'Galeria',
  galeria_subtitle: 'Cada foto é um registro real do trabalho voluntário da AAPV — cestas básicas, fraldas e medicamentos chegando às famílias carentes com crianças e adultos com necessidades especiais atendidas pela associação.',
  equipe_eyebrow: 'Estrutura organizacional',
  equipe_title: 'Nossa Equipe',
  equipe_subtitle: 'A AAPV é movida por voluntários. Conheça a estrutura que organiza o trabalho — da presidência às equipes que fazem a doação chegar a quem precisa.',
  phone_display: '(86) 99456-5299',
  whatsapp_number: '5586994565299',
  whatsapp_message: 'Olá, quero ajudar a AAPV',
  pix_key: '01391598350',
  pix_key_label: 'CPF',
  pix_static_code: '',
  monthly_amount: 30,
  monthly_pix_code: '',
  volunteer_whatsapp_message: 'Olá! Quero ser voluntário(a) da AAPV.',
  address_text: 'Residencial Francisca Trindade, CS 33, QD I — Santa Maria, Teresina/PI',
  contact_email: '',
  footer_text: 'Associação Amor pela Vida — cuidamos de famílias carentes com crianças e adultos com necessidades especiais, levando alimento, higiene e saúde a quem mais precisa.',
};

export const DEFAULT_NEEDS = [
  { icon: 'ShoppingBasket', title: 'Cesta básica', description: 'Arroz, feijão, óleo e itens essenciais entregues diretamente às famílias carentes cadastradas.', order: 0 },
  { icon: 'Baby', title: 'Fraldas', description: 'Fraldas infantis e geriátricas para crianças e adultos com necessidades especiais.', order: 1 },
  { icon: 'Pill', title: 'Medicamentos', description: 'Remédios de uso contínuo e itens de cuidado para crianças e adultos especiais que não podem comprar.', order: 2 },
];

export const DEFAULT_PIX_AMOUNTS = [
  { amount: 25, impact_text: 'um pacote de fraldas para um idoso acamado', order: 0 },
  { amount: 50, impact_text: 'apoio direto às famílias atendidas pela AAPV', order: 1 },
  { amount: 100, impact_text: 'uma cesta básica completa para uma família', order: 2 },
  { amount: 200, impact_text: 'medicamentos de uso contínuo por um mês', order: 3 },
];

export const DEFAULT_GALLERY = [
  { image_url: '/gallery/aapv-01.jpg', alt_text: 'Cestas de doações da AAPV prontas para entrega', caption: 'Doações preparadas para entrega' },
  { image_url: '/gallery/aapv-02.jpg', alt_text: 'Voluntária da AAPV entregando doações a uma família', caption: 'Entrega às famílias cadastradas' },
  { image_url: '/gallery/aapv-03.jpg', alt_text: 'Criança especial sorrindo em ação da AAPV', caption: 'Alegria de quem é atendido' },
  { image_url: '/gallery/aapv-04.jpg', alt_text: 'Voluntárias da AAPV entregando cesta a família', caption: 'Ação solidária da AAPV' },
  { image_url: '/gallery/aapv-11.jpg', alt_text: 'Equipe da AAPV em ação de acolhimento com fraldas', caption: 'Acolhimento às famílias' },
  { image_url: '/gallery/aapv-14.jpg', alt_text: 'Fraldas doadas pela AAPV organizadas para entrega', caption: 'Fraldas prontas para doação' },
  { image_url: '/gallery/aapv-19.jpg', alt_text: 'Cesta básica entregue pela AAPV a uma família', caption: 'Cesta básica entregue' },
  { image_url: '/gallery/aapv-21.jpg', alt_text: 'Voluntárias da AAPV com doações de fraldas e leite', caption: 'Doações de fraldas e leite' },
  { image_url: '/gallery/aapv-05.jpg', alt_text: 'Ação da AAPV com crianças e adultos especiais', caption: 'Cuidado com crianças e adultos especiais' },
  { image_url: '/gallery/aapv-06.jpg', alt_text: 'Voluntária da AAPV entregando cesta básica', caption: 'Entrega de cesta básica' },
  { image_url: '/gallery/aapv-09.jpg', alt_text: 'Criança especial sorrindo em evento da AAPV', caption: 'Momento de alegria' },
  { image_url: '/gallery/aapv-12.jpg', alt_text: 'Voluntárias da AAPV com fraldas doadas', caption: 'Fraldas doadas às famílias' },
  { image_url: '/gallery/aapv-13.jpg', alt_text: 'Equipe da AAPV durante ação solidária', caption: 'Equipe durante a ação' },
  { image_url: '/gallery/aapv-15.jpg', alt_text: 'Criança especial acompanhada por voluntária da AAPV', caption: 'Acompanhamento de crianças especiais' },
  { image_url: '/gallery/aapv-16.jpg', alt_text: 'Voluntárias da AAPV entregando fraldas', caption: 'Entrega de fraldas' },
  { image_url: '/gallery/aapv-17.jpg', alt_text: 'Entrega de doações pela AAPV', caption: 'Mais uma entrega realizada' },
  { image_url: '/gallery/aapv-18.jpg', alt_text: 'Registro de ação solidária da AAPV', caption: 'Registro de uma ação da AAPV' },
  { image_url: '/gallery/aapv-20.jpg', alt_text: 'Ação da AAPV levando cuidado às famílias', caption: 'Cuidado levado às famílias' },
];

export const DEFAULT_TEAM = [
  { icon: 'Crown', role_title: 'Presidência', name_label: 'Diretoria Executiva', description: 'Representa a associação, define diretrizes e responde pela AAPV perante doadores e parceiros.', level: 0, order: 0 },
  { icon: 'Users', role_title: 'Coordenação Geral', name_label: 'Coordenadores', description: 'Planejam as ações, organizam a agenda de entregas e supervisionam as equipes de campo.', level: 1, order: 0 },
  { icon: 'HeartHandshake', role_title: 'Assistência Social', name_label: 'Assistentes Sociais', description: 'Cadastram famílias carentes, avaliam necessidades de crianças e adultos especiais e garantem que a ajuda chegue a quem mais precisa.', level: 2, order: 0 },
  { icon: 'Package', role_title: 'Logística & Doações', name_label: 'Equipe de Logística', description: 'Recebem, separam e distribuem cestas básicas, fraldas e medicamentos às famílias atendidas.', level: 2, order: 1 },
  { icon: 'Stethoscope', role_title: 'Saúde & Medicamentos', name_label: 'Equipe de Saúde', description: 'Orienta o uso correto dos medicamentos e cuida dos casos de crianças e adultos com necessidades especiais.', level: 2, order: 2 },
  { icon: 'Megaphone', role_title: 'Comunicação & Captação', name_label: 'Equipe de Comunicação', description: 'Divulga as ações, mobiliza doadores e mantém a transparência sobre o uso das doações.', level: 2, order: 3 },
];

export function useSiteContent() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [needs, setNeeds] = useState(DEFAULT_NEEDS);
  const [pixAmounts, setPixAmounts] = useState(DEFAULT_PIX_AMOUNTS);
  const [gallery, setGallery] = useState(DEFAULT_GALLERY);
  const [team, setTeam] = useState(DEFAULT_TEAM);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const [settingsRes, needsRes, pixRes, galleryRes, teamRes] = await Promise.all([
          supabase.from('site_settings').select('*').limit(1),
          supabase.from('needs').select('*').order('order', { ascending: true }),
          supabase.from('pix_amounts').select('*').eq('active', true).order('order', { ascending: true }),
          supabase.from('gallery_items').select('*').eq('active', true).order('order', { ascending: true }),
          supabase.from('team_members').select('*').order('order', { ascending: true }),
        ]);

        if (cancelled) return;

        if (settingsRes.data?.[0]) setSettings({ ...DEFAULT_SETTINGS, ...settingsRes.data[0] });
        if (needsRes.data?.length) setNeeds(needsRes.data);
        if (pixRes.data?.length) setPixAmounts(pixRes.data);
        if (galleryRes.data?.length) setGallery(galleryRes.data);
        if (teamRes.data?.length) setTeam(teamRes.data);
      } catch (e) {
        console.error('Erro ao carregar conteúdo do site:', e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, []);

  return { settings, needs, pixAmounts, gallery, team, loading };
}
