import React from 'react';
import AdminCrudPage from '@/components/admin/AdminCrudPage';

const ICON_OPTIONS = [
  'Crown', 'Users', 'HeartHandshake', 'Package', 'Stethoscope', 'Megaphone',
  'Heart', 'ShieldCheck', 'Handshake', 'ClipboardList',
];

const LEVEL_OPTIONS = [
  { value: 0, label: 'Nível 0 — Topo (Presidência)' },
  { value: 1, label: 'Nível 1 — Coordenação' },
  { value: 2, label: 'Nível 2 — Equipes operacionais' },
];

const fields = [
  { name: 'name_label', label: 'Nome do cargo/equipe (título grande no card)', type: 'text', placeholder: 'Diretoria Executiva' },
  { name: 'role_title', label: 'Categoria (texto pequeno acima do nome)', type: 'text', placeholder: 'Presidência' },
  { name: 'description', label: 'Descrição', type: 'textarea' },
  { name: 'icon', label: 'Ícone', type: 'select', options: ICON_OPTIONS },
  { name: 'level', label: 'Nível hierárquico', type: 'select', options: LEVEL_OPTIONS },
  { name: 'order', label: 'Ordem de exibição', type: 'number' },
];

export default function AdminTeam() {
  return (
    <AdminCrudPage
      tableName="team_members"
      title="Equipe / Organograma"
      description='Estrutura organizacional exibida na seção "Nossa Equipe".'
      fields={fields}
      itemLabel="cargo"
    />
  );
}
