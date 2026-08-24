import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Copy, Check, Smartphone, Wallet } from 'lucide-react';

export default function PixModal({ open, onClose, title, description, pixCode, pixKey, pixKeyLabel }) {
  const [copied, setCopied] = useState(false);
  const isAndroid = typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);

  if (!open) return null;

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const codeToUse = pixCode || pixKey;

  const copyAndOpenBank = async () => {
    await copyToClipboard(codeToUse);

    if (isAndroid) {
      // Não existe um "seletor de bancos" oficial do Pix — isso tenta abrir o
      // app do banco via intent, mas só funciona se o banco tiver registrado
      // esse esquema. Se nenhum app reconhecer, o Android ignora silenciosamente.
      const encoded = encodeURIComponent(codeToUse);
      window.location.href = `intent://#Intent;scheme=pix;action=android.intent.action.VIEW;S.br_code=${encoded};end`;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-foreground/40 hover:text-foreground transition-colors"
        >
          <X size={22} />
        </button>

        <div className="text-center mb-5">
          <div className="w-14 h-14 rounded-2xl bg-primary mx-auto flex items-center justify-center mb-3">
            <Wallet className="text-white" size={26} />
          </div>
          <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
          {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
        </div>

        {codeToUse && (
          <div className="mb-5 flex justify-center">
            <div className="rounded-2xl border border-border p-3 bg-white">
              <QRCodeSVG value={codeToUse} size={188} level="M" marginSize={0} />
            </div>
          </div>
        )}

        {pixKey && (
          <div className="mb-4 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              Chave PIX{pixKeyLabel ? ` (${pixKeyLabel})` : ''}
            </p>
            <p className="text-sm font-medium text-foreground">{pixKey}</p>
          </div>
        )}

        {codeToUse && (
          <div className="mb-5">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Código Copia e Cola</p>
            <div className="bg-secondary border border-border rounded-xl p-3 max-h-28 overflow-y-auto">
              <p className="text-xs text-foreground/70 break-all font-mono leading-relaxed">{codeToUse}</p>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <button
            onClick={copyAndOpenBank}
            className={`w-full font-bold py-3.5 rounded-full transition-all duration-300 flex items-center justify-center gap-2 ${
              copied ? 'bg-green-600 text-white' : 'bg-primary text-primary-foreground hover:opacity-90'
            }`}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? 'Código copiado!' : isAndroid ? 'Copiar e abrir app do banco' : 'Copiar código e ir pro banco'}
          </button>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4 leading-relaxed flex items-center justify-center gap-1.5">
          <Smartphone size={14} className="shrink-0" />
          {isAndroid
            ? 'O código já é copiado — se o seu banco não abrir sozinho, entre no app, escolha "Pix Copia e Cola" e cole o código, ou escaneie o QR Code acima.'
            : 'O código já é copiado automaticamente — abra o app do seu banco, escolha "Pix Copia e Cola" e cole o código, ou escaneie o QR Code acima.'}
        </p>
      </div>
    </div>
  );
}
