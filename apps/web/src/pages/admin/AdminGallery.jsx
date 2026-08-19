import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Upload, Pencil, Trash2, X, Loader2, Save, ImagePlus } from 'lucide-react';

const BUCKET_NAME = 'aapv-site-images';

export default function AdminGallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({});
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('gallery_items').select('*').order('order', { ascending: true }).limit(300);
      if (error) throw error;
      setItems(data || []);
    } catch (e) {
      console.error(e);
      setItems([]);
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleBulkUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    setUploading(true);
    setUploadProgress({ done: 0, total: files.length });
    try {
      const uploadedUrls = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileExtension = file.name.split('.').pop()?.toLowerCase() || 'jpg';
        const filePath = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExtension}`;
        const { error: uploadError } = await supabase.storage
          .from(BUCKET_NAME)
          .upload(filePath, file, { cacheControl: '3600', upsert: false, contentType: file.type || 'image/jpeg' });
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
        uploadedUrls.push(data.publicUrl);
        setUploadProgress({ done: i + 1, total: files.length });
      }

      const baseOrder = items.length;
      const rows = uploadedUrls.map((url, i) => ({
        image_url: url,
        order: baseOrder + i,
        active: true,
      }));
      const { error: insertError } = await supabase.from('gallery_items').insert(rows);
      if (insertError) throw insertError;

      await load();
    } catch (err) {
      alert('Erro ao enviar fotos: ' + (err.message || JSON.stringify(err)));
    } finally {
      setUploading(false);
      setUploadProgress(null);
    }
  };

  const startEdit = (item) => { setForm({ ...item }); setEditing(item.id); };
  const cancel = () => { setEditing(null); setForm({}); };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { error } = await supabase.from('gallery_items').update({
        caption: form.caption,
        alt_text: form.alt_text,
        order: form.order,
        active: form.active,
      }).eq('id', editing);
      if (error) throw error;
      cancel();
      await load();
    } catch (e) {
      alert('Erro ao salvar: ' + e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Excluir esta foto?')) return;
    try {
      const { error } = await supabase.from('gallery_items').delete().eq('id', id);
      if (error) throw error;
      await load();
    } catch (e) {
      alert('Erro ao excluir: ' + e.message);
    }
  };

  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Galeria</h1>
          <p className="text-sm text-muted-foreground mt-1">Fotos exibidas na seção Galeria do site. Você pode selecionar várias fotos de uma vez.</p>
        </div>
        <label className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer">
          {uploading ? <Loader2 size={18} className="animate-spin" /> : <ImagePlus size={18} />}
          {uploading ? `Enviando ${uploadProgress?.done ?? 0}/${uploadProgress?.total ?? 0}...` : 'Enviar fotos'}
          <input type="file" accept="image/*" multiple className="hidden" onChange={handleBulkUpload} disabled={uploading} />
        </label>
      </div>

      {editing !== null && (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-foreground">Editar foto</h2>
            <button onClick={cancel}><X size={20} className="text-muted-foreground hover:text-foreground" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <img src={form.image_url} alt="" className="max-h-40 rounded-lg object-contain" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-1.5">Legenda (aparece sobre a foto)</label>
              <input type="text" value={form.caption || ''} onChange={(e) => setForm({ ...form, caption: e.target.value })} className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-1.5">Descrição da imagem (acessibilidade / SEO)</label>
              <input type="text" value={form.alt_text || ''} onChange={(e) => setForm({ ...form, alt_text: e.target.value })} className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Ordem de exibição</label>
              <input type="number" value={form.order ?? 0} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary" />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.active ?? true} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="w-5 h-5 rounded accent-primary" />
                <span className="text-sm text-foreground">Exibir no site</span>
              </label>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-60">
              {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />} Salvar
            </button>
            <button onClick={cancel} className="px-6 py-2.5 rounded-lg text-sm font-semibold text-foreground border border-border hover:bg-[#F7F8FA]">Cancelar</button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" size={32} /></div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground flex flex-col items-center gap-2">
          <Upload size={28} className="text-muted-foreground/50" />
          Nenhuma foto cadastrada. Clique em "Enviar fotos" (dá pra selecionar várias de uma vez).
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {items.map((item) => (
            <div key={item.id} className="relative group rounded-xl overflow-hidden border border-border bg-white">
              <img src={item.image_url} alt="" className="w-full aspect-square object-cover" />
              {!item.active && (
                <span className="absolute top-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full">Oculta</span>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <button onClick={() => startEdit(item)} className="p-2 rounded-lg bg-white/90 hover:bg-white text-foreground" title="Editar">
                  <Pencil size={16} />
                </button>
                <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg bg-white/90 hover:bg-white text-red-500" title="Excluir">
                  <Trash2 size={16} />
                </button>
              </div>
              {item.caption && (
                <p className="p-2 text-xs text-muted-foreground truncate">{item.caption}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
