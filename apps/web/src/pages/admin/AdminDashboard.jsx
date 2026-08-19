import React from 'react';
import { Link } from 'react-router-dom';
import { Settings, Wallet, Images, Users, Package, ExternalLink } from 'lucide-react';

const cards = [
  { title: 'Configurações', desc: 'Logo, textos das seções, contato, WhatsApp e chave PIX', path: '/admin/settings', icon: Settings },
  { title: 'Valores do PIX', desc: 'Valores sugeridos de doação e códigos PIX copia e cola', path: '/admin/pix', icon: Wallet },
  { title: 'Ações', desc: 'Cards da seção "destino das doações" (cesta básica, fraldas...)', path: '/admin/needs', icon: Package },
  { title: 'Galeria', desc: 'Fotos exibidas na galeria do site', path: '/admin/gallery', icon: Images },
  { title: 'Equipe', desc: 'Estrutura organizacional exibida no site', path: '/admin/team', icon: Users },
];

export default function AdminDashboard() {
  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      <h1 className="font-display text-2xl font-bold text-foreground mb-2">Painel Administrativo</h1>
      <p className="text-muted-foreground mb-8">Gerencie todo o conteúdo do site da AAPV. As alterações aparecem imediatamente no site público.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        {cards.map((card) => (
          <Link key={card.path} to={card.path} className="bg-white rounded-2xl shadow-sm p-6 border border-border hover:shadow-lg hover:border-primary/30 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <card.icon className="text-primary" size={24} />
            </div>
            <h2 className="font-bold text-foreground text-lg mb-1">{card.title}</h2>
            <p className="text-sm text-muted-foreground">{card.desc}</p>
          </Link>
        ))}
      </div>
      <Link to="/" target="_blank" className="mt-6 inline-flex items-center gap-2 text-primary text-sm font-medium hover:underline">
        <ExternalLink size={16} /> Ver site público
      </Link>
    </div>
  );
}
