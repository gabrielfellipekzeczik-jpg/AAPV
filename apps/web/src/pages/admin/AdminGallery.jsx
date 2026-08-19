import React from 'react';
import AdminCrudPage from '@/components/admin/AdminCrudPage';

const fields = [
  { name: 'caption', label: 'Legenda (aparece sobre a foto)', type: 'text', placeholder: 'Entrega de cestas básicas' },
  { name: 'image_url', label: 'Foto', type: 'image' },
  { name: 'alt_text', label: 'Descrição da imagem (acessibilidade / SEO)', type: 'text' },
  { name: 'order', label: 'Ordem de exibição', type: 'number' },
  { name: 'active', label: 'Exibir no site', type: 'boolean' },
];

export default function AdminGallery() {
  return (
    <AdminCrudPage
      tableName="gallery_items"
      title="Galeria"
      description="Fotos exibidas na seção Galeria do site."
      fields={fields}
      itemLabel="foto"
    />
  );
}
