import React from 'react';
import AdminCrudPage from '@/components/admin/AdminCrudPage';

const ICON_OPTIONS = [
  'ShoppingBasket', 'Baby', 'Pill', 'Heart', 'HeartHandshake', 'Package',
  'Stethoscope', 'Users', 'Home', 'Utensils', 'Shirt', 'BookOpen',
];

const fields = [
  { name: 'title', label: 'Título', type: 'text', placeholder: 'Cesta básica' },
  { name: 'description', label: 'Texto', type: 'textarea', placeholder: 'Arroz, feijão, óleo e itens essenciais entregues diretamente às famílias cadastradas.' },
  { name: 'icon', label: 'Ícone', type: 'select', options: ICON_OPTIONS },
  { name: 'order', label: 'Ordem de exibição', type: 'number' },
];

export default function AdminNeeds() {
  return (
    <AdminCrudPage
      tableName="needs"
      title="Ações — Destino das Doações"
      description='Cards exibidos na seção "Todas as doações são destinadas a...".'
      fields={fields}
      itemLabel="card"
    />
  );
}
