import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export const DEFAULT_SETTINGS = {
  logo_url: 'https://horizons-cdn.hostinger.com/a3d8b2e4-b9c0-4e7c-97c1-ed108018869a/409c760e15f8358949ecf02bdf32910e.png',
  hero_badge_text: 'Associação sem fins lucrativos',
  hero_title_line1: 'Sua doação vira',
  hero_title_highlight: 'comida, cuidado',
  hero_title_line2: 'e saúde.',
  hero_subtitle: 'A Associação Amor pela Vida atua no Piauí levando cesta básica, fraldas e medicamentos para famílias, idosos e pessoas acamadas que precisam de ajuda hoje — não amanhã.',
  hero_image: 'https://images.hostinger.com/f4036fb9-33ee-4534-b094-e0d9dacfe89b.png',
  hero_stat_number: 100,
  hero_stat_suffix: '+',
  hero_stat_label: 'entregas realizadas',
  marquee_words: 'Cesta básica,Fraldas,Medicamentos,Amor pela vida,Doe via PIX,AAPV',
  quem_somos_eyebrow: 'Associação Amor pela Vida',
  quem_somos_title: 'Quem somos',
  quem_somos_p1: 'A AAPV nasceu do trabalho voluntário de moradores que decidiram não esperar por soluções distantes. Começamos entregando marmitas em um único bairro e hoje mantemos uma rede de doadores, voluntários e famílias cadastradas.',
  quem_somos_missao_label: 'Nossa missão:',
  quem_somos_missao_texto: 'garantir dignidade a quem vive em situação de vulnerabilidade, atendendo primeiro o que não pode esperar — alimento, higiene e medicamento.',
  quem_somos_p3: 'Cada doação recebida é convertida em itens, entregue por voluntários e registrada. Nada fica no caminho: quem doa sabe exatamente para onde o recurso foi.',
  acoes_title: 'Todas as doações são destinadas a cesta básica, fraldas e medicamentos',
  acoes_image_1: 'https://images.hostinger.com/82ddfd06-98e1-45b8-b3ec-564d0f08add5.png',
  acoes_image_2: 'https://images.hostinger.com/c521db58-8e2c-4211-87ab-427fdd77f2ad.png',
  doacao_title: 'Doe hoje. A entrega acontece esta semana.',
  doacao_subtitle: 'Escolha um valor sugerido ou informe quanto quiser doar. A doação é única, feita por PIX, e se transforma em cesta básica, fraldas e medicamentos para famílias atendidas pela AAPV.',
  galeria_eyebrow: 'Nossas ações em imagens',
  galeria_title: 'Galeria',
  galeria_subtitle: 'Cada foto é um registro real do trabalho voluntário da AAPV — cestas básicas, fraldas e medicamentos chegando às famílias, idosos e crianças atendidas pela associação.',
  equipe_eyebrow: 'Estrutura organizacional',
  equipe_title: 'Nossa Equipe',
  equipe_subtitle: 'A AAPV é movida por voluntários. Conheça a estrutura que organiza o trabalho — da presidência às equipes que fazem a doação chegar a quem precisa.',
  phone_display: '(86) 99456-5299',
  whatsapp_number: '5586994565299',
  whatsapp_message: 'Olá, quero ajudar a AAPV',
  pix_key: '(86) 99456-5299',
  pix_key_label: 'telefone',
  pix_static_code: '',
  address_text: 'Teresina, Piauí — Brasil',
  contact_email: '',
  footer_text: 'Associação Amor pela Vida — trabalho voluntário para levar alimento, higiene e saúde a quem mais precisa.',
};

export const DEFAULT_NEEDS = [
  { icon: 'ShoppingBasket', title: 'Cesta básica', description: 'Arroz, feijão, óleo e itens essenciais entregues diretamente às famílias cadastradas.', order: 0 },
  { icon: 'Baby', title: 'Fraldas', description: 'Fraldas infantis e geriátricas para bebês, idosos e pessoas acamadas.', order: 1 },
  { icon: 'Pill', title: 'Medicamentos', description: 'Remédios de uso contínuo e itens de primeiros socorros para quem não pode comprar.', order: 2 },
];

export const DEFAULT_PIX_AMOUNTS = [
  { amount: 25, impact_text: 'um pacote de fraldas para um idoso acamado', order: 0 },
  { amount: 50, impact_text: 'apoio direto às famílias atendidas pela AAPV', order: 1 },
  { amount: 100, impact_text: 'uma cesta básica completa para uma família', order: 2 },
  { amount: 200, impact_text: 'medicamentos de uso contínuo por um mês', order: 3 },
];

export const DEFAULT_GALLERY = [
  { image_url: 'https://images.hostinger.com/81b0cd99-a2cd-4282-8506-7513e6285cca.png', alt_text: 'Voluntários entregando cestas básicas a famílias cadastradas', caption: 'Entrega de cestas básicas' },
  { image_url: 'https://images.hostinger.com/54b9ff4e-7af0-48fc-a9b5-ed9fcc46a26b.png', alt_text: 'Voluntária entregando fraldas a uma senhora idosa', caption: 'Distribuição de fraldas' },
  { image_url: 'https://images.hostinger.com/4c5562dd-f592-4092-af27-8f99ec77bb53.png', alt_text: 'Mesa com medicamentos organizados para doação', caption: 'Medicamentos para doação' },
  { image_url: 'https://images.hostinger.com/76fc8391-c2e7-4778-ab6e-86ca18e27b32.png', alt_text: 'Grupo de voluntários em praça organizando doações', caption: 'Ação em praça do bairro' },
  { image_url: 'https://images.hostinger.com/2ccf3dcf-768a-4d40-8839-165b8e2e3703.png', alt_text: 'Crianças recebendo alimentos e itens de higiene', caption: 'Apoio às crianças' },
  { image_url: 'https://images.hostinger.com/40fb7949-bf90-4661-9665-881bbcfde7d4.png', alt_text: 'Voluntários carregando caixas de doações em van', caption: 'Logística de entrega' },
];

export const DEFAULT_TEAM = [
  { icon: 'Crown', role_title: 'Presidência', name_label: 'Diretoria Executiva', description: 'Representa a associação, define diretrizes e responde pela AAPV perante doadores e parceiros.', level: 0, order: 0 },
  { icon: 'Users', role_title: 'Coordenação Geral', name_label: 'Coordenadores', description: 'Planejam as ações, organizam a agenda de entregas e supervisionam as equipes de campo.', level: 1, order: 0 },
  { icon: 'HeartHandshake', role_title: 'Assistência Social', name_label: 'Assistentes Sociais', description: 'Cadastram famílias, avaliam necessidades e garantem que a ajuda chegue a quem mais precisa.', level: 2, order: 0 },
  { icon: 'Package', role_title: 'Logística & Doações', name_label: 'Equipe de Logística', description: 'Recebem, separam e distribuem cestas básicas, fraldas e medicamentos às famílias atendidas.', level: 2, order: 1 },
  { icon: 'Stethoscope', role_title: 'Saúde & Medicamentos', name_label: 'Equipe de Saúde', description: 'Orienta o uso correto dos medicamentos e cuida dos casos de idosos e pessoas acamadas.', level: 2, order: 2 },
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
