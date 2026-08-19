import React from 'react';
import AdminCrudPage from '@/components/admin/AdminCrudPage';

const fields = [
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

export default function AdminPix() {
  return (
    <AdminCrudPage
      tableName="pix_amounts"
      title="Valores do PIX"
      description='Valores sugeridos de doação exibidos na seção "Doação". O código PIX de cada valor é usado para gerar o QR Code e o botão de copiar. Para o "Valor Livre", configure o código estático em Configurações → PIX.'
      fields={fields}
      itemLabel="valor"
    />
  );
}
