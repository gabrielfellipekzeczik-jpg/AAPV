import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Loader2, Save } from 'lucide-react';
import AdminCrudPage from '@/components/admin/AdminCrudPage';

const amountFields = [
  { name: 'amount', label: 'Valor (R$)', type: 'number', placeholder: '50' },
  { name: 'impact_text', label: 'O que esse valor representa (aparece na seção Doação)', type: 'textarea', placeholder: 'uma cesta básica completa para uma família' },
  {
    name: 'pix_code',
    label: 'Código PIX copia e cola para este valor',
    type: 'textarea',
    hint: 'Gere no app do seu banco um "Pix Copia e Cola" já com este valor definido, e cole o código aqui. Ele é usado para gerar o QR Code e o botão de copiar no site.',
  },
  { name: 'order', label: 'Ordem de exibição', type: 'number' },
  { name: 'active', label: 'Exibir no site', type: 'boolean' },
];

function GeneralPixSettings() {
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
      alert('✓ Alterações publicadas!');
    } catch (e) {
      alert('Erro ao salvar: ' + (e?.message || 'Erro desconhecido'));
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return <div className="p-6 sm:p-8 max-w-5xl flex justify-center"><Loader2 className="animate-spin text-primary" size={28} /></div>;
  }

  return (
    <div className="p-6 sm:p-8 max-w-5xl pb-0">
      <h1 className="font-display text-2xl font-bold text-foreground mb-1">Valores do PIX</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Todos os códigos PIX do site (apoio mensal, doação única e valor livre) ficam aqui. A chave PIX em si fica em Configurações.
      </p>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-border mb-6">
        <h2 className="font-bold text-foreground mb-4">Apoio Mensal (recorrente)</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Valor sugerido do apoio mensal (R$)</label>
            <input
              type="number" min="0" step="1"
              value={settings.monthly_amount ?? 30}
              onChange={(e) => update('monthly_amount', Math.max(0, Number(e.target.value) || 0))}
              className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-foreground mb-1.5">Código PIX copia e cola para o apoio mensal</label>
            <textarea
              value={settings.monthly_pix_code || ''}
              onChange={(e) => update('monthly_pix_code', e.target.value)}
              rows={3}
              className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
            />
            <p className="mt-1 text-xs text-muted-foreground">Gere no seu banco um "Pix Copia e Cola" com o valor mensal sugerido e cole aqui. Usado para o QR Code e o botão de copiar do card "Apoiador Mensal".</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-border mb-6">
        <h2 className="font-bold text-foreground mb-4">Valor Livre</h2>
        <label className="block text-sm font-medium text-foreground mb-1.5">Código PIX estático (copia e cola sem valor fixo)</label>
        <textarea
          value={settings.pix_static_code || ''}
          onChange={(e) => update('pix_static_code', e.target.value)}
          rows={3}
          className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
        />
        <p className="mt-1 text-xs text-muted-foreground">Gere no seu banco um "Pix Copia e Cola" sem valor definido (chave estática). Usado quando a pessoa escolhe "Valor Livre" no site.</p>
      </div>

      <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-60">
        {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />} Salvar
      </button>

      <h2 className="font-display text-xl font-bold text-foreground mt-10">Valores da Doação Única</h2>
      <p className="text-sm text-muted-foreground mb-2">
        Valores sugeridos exibidos no card "Doação Única". O código PIX de cada valor é usado para gerar o QR Code e o botão de copiar.
      </p>
    </div>
  );
}

export default function AdminPix() {
  return (
    <>
      <GeneralPixSettings />
      <AdminCrudPage
        tableName="pix_amounts"
        title=""
        fields={amountFields}
        itemLabel="valor"
      />
    </>
  );
}
