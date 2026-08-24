import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Plus, Pencil, Trash2, X, Loader2, Save } from 'lucide-react';
import ImageUpload from './ImageUpload';

function Field({ field, value, onChange }) {
  const cls = 'w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary';
  switch (field.type) {
    case 'textarea':
      return <textarea value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} rows={3} className={cls} />;
    case 'number':
      return <input type="number" value={value ?? 0} onChange={(e) => onChange(Number(e.target.value))} className={cls} />;
    case 'boolean':
      return (
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={value || false} onChange={(e) => onChange(e.target.checked)} className="w-5 h-5 rounded accent-primary" />
          <span className="text-sm text-foreground">Sim</span>
        </label>
      );
    case 'image':
      return <ImageUpload value={value} onChange={onChange} />;
    case 'select':
      return (
        <select value={value || ''} onChange={(e) => onChange(e.target.value)} className={cls}>
          <option value="">Selecione...</option>
          {field.options.map((opt) => <option key={opt.value ?? opt} value={opt.value ?? opt}>{opt.label ?? opt}</option>)}
        </select>
      );
    default:
      return <input type="text" value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} className={cls} />;
  }
}

// tableName: nome da tabela no Supabase (schema aapv), ex: "gallery_items"
export default function AdminCrudPage({ tableName, title, description, fields, itemLabel = 'item', orderBy = 'order' }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({});

  const load = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from(tableName).select('*').order(orderBy, { ascending: true }).limit(200);
      if (error) throw error;
      setItems(data || []);
    } catch (e) {
      console.error(e);
      setItems([]);
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, [tableName]);

  const startAdd = () => { setForm({ order: items.length, active: true }); setEditing('new'); };
  const startEdit = (item) => { setForm({ ...item }); setEditing(item.id); };
  const cancel = () => { setEditing(null); setForm({}); };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editing === 'new') {
        const { error } = await supabase.from(tableName).insert(form);
        if (error) throw error;
      } else {
        const { error } = await supabase.from(tableName).update(form).eq('id', editing);
        if (error) throw error;
      }
      cancel();
      await load();
    } catch (e) {
      alert('Erro ao salvar: ' + e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Excluir este item?')) return;
    try {
      const { error } = await supabase.from(tableName).delete().eq('id', id);
      if (error) throw error;
      await load();
    } catch (e) {
      alert('Erro ao excluir: ' + e.message);
    }
  };

  const imageField = fields.find((f) => f.type === 'image');
  const titleField = fields.find((f) => f.type !== 'boolean' && f.type !== 'image') || fields[0];

  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          {title && <h1 className="font-display text-2xl font-bold text-foreground">{title}</h1>}
          {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
        </div>
        {editing === null && (
          <button onClick={startAdd} className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
            <Plus size={18} /> Adicionar
          </button>
        )}
      </div>

      {editing !== null && (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-foreground">{editing === 'new' ? `Novo ${itemLabel}` : `Editar ${itemLabel}`}</h2>
            <button onClick={cancel}><X size={20} className="text-muted-foreground hover:text-foreground" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {fields.map((field) => (
              <div key={field.name} className={field.type === 'textarea' || field.type === 'image' ? 'sm:col-span-2' : ''}>
                {field.type !== 'boolean' && (
                  <label className="block text-sm font-medium text-foreground mb-1.5">{field.label}</label>
                )}
                <Field field={field} value={form[field.name]} onChange={(v) => setForm({ ...form, [field.name]: v })} />
                {field.hint && <p className="mt-1 text-xs text-muted-foreground">{field.hint}</p>}
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-60">
              {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />} Salvar e Publicar
            </button>
            <button onClick={cancel} className="px-6 py-2.5 rounded-lg text-sm font-semibold text-foreground border border-border hover:bg-[#F7F8FA]">Cancelar</button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" size={32} /></div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">Nenhum item cadastrado. Clique em "Adicionar".</div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4 border border-border">
              {imageField && item[imageField.name] ? (
                <img src={item[imageField.name]} alt="" className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
              ) : (
                <div className="w-14 h-14 rounded-lg bg-[#F7F8FA] flex items-center justify-center flex-shrink-0 text-primary font-bold">
                  {String(item[titleField.name] || '?').charAt(0).toUpperCase()}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground truncate">{item[titleField.name] || 'Sem título'}</p>
                <p className="text-sm text-muted-foreground truncate">
                  {fields.filter((f) => f !== titleField && f !== imageField && f.type !== 'boolean').slice(0, 2).map((f) => item[f.name]).filter(Boolean).join(' • ')}
                </p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => startEdit(item)} className="p-2 rounded-lg hover:bg-[#F7F8FA] text-foreground"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
