import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Loader2, Save } from 'lucide-react';
import ImageUpload from '@/components/admin/ImageUpload';

const sections = [
  {
    title: 'Identidade Visual',
    fields: [
      { name: 'logo_url', label: 'Logo do site', type: 'image' },
    ],
  },
  {
    title: 'Topo do site (Hero)',
    fields: [
      { name: 'hero_badge_text', label: 'Selo acima do título', type: 'text' },
      { name: 'hero_title_line1', label: 'Título — primeira parte', type: 'text' },
      { name: 'hero_title_highlight', label: 'Título — trecho destacado (sublinhado)', type: 'text' },
      { name: 'hero_title_line2', label: 'Título — parte final', type: 'text' },
      { name: 'hero_subtitle', label: 'Texto abaixo do título', type: 'textarea' },
      { name: 'hero_image', label: 'Imagem do topo', type: 'image' },
      { name: 'hero_stat_number', label: 'Número do selo de destaque (ex: 100)', type: 'number' },
      { name: 'hero_stat_suffix', label: 'Sufixo do número (ex: +)', type: 'text' },
      { name: 'hero_stat_label', label: 'Legenda do selo (ex: entregas realizadas)', type: 'text' },
    ],
  },
  {
    title: 'Quem Somos',
    fields: [
      { name: 'quem_somos_eyebrow', label: 'Texto pequeno acima do título', type: 'text' },
      { name: 'quem_somos_title', label: 'Título da seção', type: 'text' },
      { name: 'quem_somos_p1', label: 'Parágrafo 1', type: 'textarea' },
      { name: 'quem_somos_missao_label', label: 'Rótulo em negrito (ex: Nossa missão:)', type: 'text' },
      { name: 'quem_somos_missao_texto', label: 'Texto da missão (continua depois do rótulo acima)', type: 'textarea' },
      { name: 'quem_somos_p3', label: 'Parágrafo 3', type: 'textarea' },
      { name: 'quem_somos_image', label: 'Foto', type: 'image' },
    ],
  },
  {
    title: 'Ações (destino das doações)',
    fields: [
      { name: 'acoes_title', label: 'Título da seção', type: 'textarea' },
      { name: 'acoes_image_1', label: 'Imagem 1', type: 'image' },
      { name: 'acoes_image_2', label: 'Imagem 2', type: 'image' },
    ],
  },
  {
    title: 'Doação',
    fields: [
      { name: 'doacao_title', label: 'Título da seção', type: 'textarea' },
      { name: 'doacao_subtitle', label: 'Texto abaixo do título', type: 'textarea' },
    ],
  },
  {
    title: 'Galeria',
    fields: [
      { name: 'galeria_eyebrow', label: 'Texto pequeno acima do título', type: 'text' },
      { name: 'galeria_title', label: 'Título da seção', type: 'text' },
      { name: 'galeria_subtitle', label: 'Texto abaixo do título', type: 'textarea' },
    ],
  },
  {
    title: 'Equipe',
    fields: [
      { name: 'equipe_eyebrow', label: 'Texto pequeno acima do título', type: 'text' },
      { name: 'equipe_title', label: 'Título da seção', type: 'text' },
      { name: 'equipe_subtitle', label: 'Texto abaixo do título', type: 'textarea' },
    ],
  },
  {
    title: 'Contato & WhatsApp',
    fields: [
      { name: 'phone_display', label: 'Telefone exibido no site', type: 'text', placeholder: '(86) 99456-5299' },
      { name: 'whatsapp_number', label: 'Número de WhatsApp (só números, com DDI 55)', type: 'text', placeholder: '5586994565299' },
      { name: 'whatsapp_message', label: 'Mensagem automática do WhatsApp', type: 'text' },
      { name: 'contact_email', label: 'E-mail de contato', type: 'text' },
      { name: 'address_text', label: 'Endereço / cidade exibida no site', type: 'text' },
    ],
  },
  {
    title: 'PIX — Doações',
    fields: [
      { name: 'pix_key', label: 'Chave PIX', type: 'text', placeholder: '(86) 99456-5299' },
      { name: 'pix_key_label', label: 'Tipo da chave (ex: telefone, e-mail, CPF, aleatória)', type: 'text', placeholder: 'telefone' },
      {
        name: 'pix_static_code',
        label: 'Código PIX estático (copia e cola sem valor fixo)',
        type: 'textarea',
        hint: 'Gere no seu banco um "Pix Copia e Cola" sem valor definido (chave estática). Ele é usado quando a pessoa escolhe "Valor Livre" no site. Os valores fixos (R$ 25, R$ 50...) são configurados em "Valores do PIX".',
      },
    ],
  },
  {
    title: 'Apoiador Mensal',
    fields: [
      { name: 'monthly_amount', label: 'Valor sugerido do apoio mensal (R$)', type: 'number', placeholder: '30' },
      {
        name: 'monthly_pix_code',
        label: 'Código PIX copia e cola para o apoio mensal',
        type: 'textarea',
        hint: 'Gere no seu banco um "Pix Copia e Cola" com o valor mensal sugerido e cole aqui. Usado para o QR Code e o botão de copiar do card "Apoiador Mensal".',
      },
    ],
  },
  {
    title: 'Seja Colaborador(a)',
    fields: [
      { name: 'volunteer_whatsapp_message', label: 'Mensagem de WhatsApp ao clicar em "Quero Participar"', type: 'text', placeholder: 'Olá! Quero ser voluntário(a) da AAPV.' },
    ],
  },
  {
    title: 'Rodapé',
    fields: [
      { name: 'footer_text', label: 'Texto de descrição do rodapé', type: 'textarea' },
    ],
  },
];

export default function AdminSettings() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase.from('site_settings').select('*').limit(1);
        if (error) throw error;
        setSettings(data?.[0] || {});
      } catch (e) {
        setSettings({});
      }
      setLoading(false);
    })();
  }, []);

  const update = (field, value) => setSettings({ ...settings, [field]: value });

  const handleSave = async () => {
    setSaving(true);
    try {
      if (settings.id) {
        const { error } = await supabase.from('site_settings').update(settings).eq('id', settings.id);
        if (error) throw error;
      } else {
        const { data, error } = await supabase.from('site_settings').insert(settings).select().single();
        if (error) throw error;
        setSettings(data);
      }
      alert('✓ Alterações publicadas! O site já está atualizado.');
    } catch (e) {
      alert('Erro ao salvar: ' + (e?.message || 'Erro desconhecido'));
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-primary" size={32} /></div>;
  }

  return (
    <div className="p-6 sm:p-8 max-w-3xl">
      <h1 className="font-display text-2xl font-bold text-foreground mb-6">Configurações do Site — AAPV</h1>
      <div className="space-y-6">
        {sections.map((section) => (
          <div key={section.title} className="bg-white rounded-2xl shadow-sm p-6 border border-border">
            <h2 className="font-bold text-foreground mb-4">{section.title}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {section.fields.map((field) => (
                <div key={field.name} className={field.type === 'textarea' || field.type === 'image' ? 'sm:col-span-2' : ''}>
                  <label className="block text-sm font-medium text-foreground mb-1.5">{field.label}</label>
                  {field.type === 'textarea' ? (
                    <textarea value={settings[field.name] || ''} onChange={(e) => update(field.name, e.target.value)} placeholder={field.placeholder} rows={3} className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary" />
                  ) : field.type === 'image' ? (
                    <ImageUpload value={settings[field.name]} onChange={(v) => update(field.name, v)} />
                  ) : field.type === 'number' ? (
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={settings[field.name] ?? 0}
                      onChange={(e) => update(field.name, Math.max(0, Number(e.target.value) || 0))}
                      placeholder={field.placeholder}
                      className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                    />
                  ) : (
                    <input type="text" value={settings[field.name] || ''} onChange={(e) => update(field.name, e.target.value)} placeholder={field.placeholder} className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary" />
                  )}
                  {field.hint && <p className="mt-1 text-xs text-muted-foreground">{field.hint}</p>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button onClick={handleSave} disabled={saving} className="mt-6 flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg text-sm font-semibold disabled:opacity-60">
        {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />} Salvar e Publicar
      </button>
    </div>
  );
}
