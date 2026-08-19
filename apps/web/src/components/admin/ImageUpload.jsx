import React, { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Upload, Loader2, X } from 'lucide-react';

const BUCKET_NAME = 'aapv-site-images';

export default function ImageUpload({ value, onChange, label }) {
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploading(true);
    try {
      const fileExtension = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const filePath = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExtension}`;
      const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(filePath, file, { cacheControl: '3600', upsert: false, contentType: file.type || 'image/jpeg' });
      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
      onChange(data.publicUrl);
    } catch (err) {
      console.error('Erro no upload:', err);
      alert('Erro ao enviar imagem: ' + (err.message || JSON.stringify(err)));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      {label && <p className="text-sm font-medium text-foreground mb-1.5">{label}</p>}

      {value && (
        <div className="relative mb-3 inline-block">
          <img src={value} alt="preview" className="max-w-xs max-h-32 rounded-lg object-contain ring-2 ring-primary/30" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
          >
            <X size={12} />
          </button>
        </div>
      )}

      <label className="flex items-center gap-2 cursor-pointer bg-white border-2 border-border rounded-lg px-4 py-2 text-sm font-medium text-foreground hover:bg-[#F7F8FA] w-fit">
        {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
        {uploading ? 'Enviando...' : value ? 'Trocar imagem' : 'Enviar imagem'}
        <input type="file" accept="image/*" className="hidden" onChange={handleFileSelect} disabled={uploading} />
      </label>
    </div>
  );
}
