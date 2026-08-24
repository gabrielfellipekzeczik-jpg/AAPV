import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Heart, Copy, Check, MessageCircle, ArrowRight, Menu, X, Wallet, ChevronDown, Lock, Calendar, Users } from 'lucide-react';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import PixModal from '@/components/PixModal';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
import { useSiteContent } from '@/hooks/useSiteContent';
import { getIcon } from '@/lib/icons';

const NAV = [
    { label: 'A Associação', href: '#associacao' },
    { label: 'Nossas Ações', href: '#acoes' },
    { label: 'Doar', href: '#doacao' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Equipe', href: '#equipe' },
    { label: 'Contato', href: '#contato' },
];

function Header({ settings }) {
    const [open, setOpen] = useState(false);
    return (
        <header className="sticky top-0 z-40 border-b border-border/70 bg-white/90 backdrop-blur">
            <div className="mx-auto flex max-w-[80rem] items-center gap-3 px-5 py-2.5">
                <a href="#top" className="flex items-center gap-2.5">
                    <img src={settings.logo_url} alt="Logo da AAPV, coração vermelho com as letras AAPV" className="h-10 w-auto" />
                    <span className="leading-tight">
                        <span className="block font-display text-base font-extrabold tracking-tight text-primary">AAPV</span>
                        <span className="block text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Amor pela Vida</span>
                    </span>
                </a>
                <nav className="ml-auto hidden items-center gap-6 md:flex">
                    {NAV.map((n) => (
                        <a key={n.href} href={n.href} className="text-sm font-medium text-foreground/70 transition-colors hover:text-primary">
                            {n.label}
                        </a>
                    ))}
                    <a
                        href="/admin/login"
                        className="flex items-center gap-1.5 text-sm font-medium text-foreground/50 transition-colors hover:text-primary"
                        title="Área administrativa"
                    >
                        <Lock className="h-3.5 w-3.5" /> Admin
                    </a>
                    <a
                        href="#doacao"
                        className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_10px_24px_-10px_hsl(355_78%_56%)] transition-transform hover:-translate-y-px active:scale-[0.98]"
                    >
                        Quero doar
                    </a>
                </nav>
                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Abrir menu"
                    className="ml-auto rounded-full border border-border p-2 text-primary md:hidden"
                >
                    {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
            </div>
            {open && (
                <nav className="border-t border-border bg-white px-5 pb-4 pt-2 md:hidden">
                    {NAV.map((n) => (
                        <a
                            key={n.href}
                            href={n.href}
                            onClick={() => setOpen(false)}
                            className="block border-b border-border/60 py-3 text-sm font-medium text-foreground/80"
                        >
                            {n.label}
                        </a>
                    ))}
                    <a
                        href="/admin/login"
                        className="flex items-center gap-1.5 py-3 text-sm font-medium text-foreground/50"
                    >
                        <Lock className="h-3.5 w-3.5" /> Admin
                    </a>
                </nav>
            )}
        </header>
    );
}

function DonationCard({ settings, pixAmounts, whatsappLink }) {
    const { toast } = useToast();
    const defaultAmount = pixAmounts[0]?.amount ?? 50;
    const [selected, setSelected] = useState(defaultAmount);
    const [free, setFree] = useState(false);
    const [custom, setCustom] = useState('');
    const [modalOpen, setModalOpen] = useState(false);

    const value = free ? Number(String(custom).replace(',', '.')) : selected;
    const valid = Number.isFinite(value) && value > 0;

    const selectedAmountRow = !free ? pixAmounts.find((a) => Number(a.amount) === Number(selected)) : null;

    const openDonation = () => {
        if (!valid) {
            toast({ title: 'Informe um valor válido', description: 'Escolha um valor sugerido ou digite quanto deseja doar.' });
            return;
        }
        setModalOpen(true);
    };

    const singleBenefits = [
        'Apoio imediato aos projetos',
        '100% revertido em cesta básica, fraldas e medicamentos',
        'Doação segura via PIX',
        'Transparência total na aplicação',
    ];

    return (
        <div className="relative flex h-full flex-col rounded-3xl bg-[linear-gradient(155deg,hsl(355_78%_50%),hsl(348_70%_38%))] p-7 pt-9 text-white shadow-2xl shadow-primary/25 lg:-translate-y-4">
            <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-primary shadow-lg">
                <Heart className="h-3 w-3" fill="currentColor" /> Mais escolhido
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                <Heart className="h-[22px] w-[22px] text-white" fill="currentColor" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold">Doação Única</h3>
            <p className="mt-1 text-sm text-white/70">Escolha o valor da sua contribuição</p>

            <div className="mt-4">
                <p className="text-xs text-white/70">a partir de</p>
                <p className="flex items-baseline gap-1">
                    <span className="font-display text-4xl font-extrabold">R$ {valid ? value.toLocaleString('pt-BR') : '—'}</span>
                    <span className="text-xs text-white/70">ou mais</span>
                </p>
                {!free && selectedAmountRow?.impact_text && (
                    <p className="mt-1 text-sm text-white/85">{selectedAmountRow.impact_text}</p>
                )}
            </div>

            <div className="mt-4">
                <div className="mb-2 grid grid-cols-4 gap-2">
                    {pixAmounts.map((a) => {
                        const active = !free && Number(selected) === Number(a.amount);
                        return (
                            <button
                                key={a.id ?? a.amount}
                                type="button"
                                onClick={() => { setSelected(a.amount); setFree(false); }}
                                className={`min-h-[38px] rounded-lg text-sm font-bold transition-all active:scale-[0.98] ${
                                    active ? 'bg-white text-primary' : 'bg-white/15 text-white hover:bg-white/25'
                                }`}
                            >
                                R$ {a.amount}
                            </button>
                        );
                    })}
                </div>
                <button
                    type="button"
                    onClick={() => setFree(true)}
                    className={`min-h-[38px] w-full rounded-lg text-sm font-bold transition-all active:scale-[0.98] ${
                        free ? 'bg-white text-primary' : 'bg-white/15 text-white hover:bg-white/25'
                    }`}
                >
                    Valor Livre
                </button>

                {free && (
                    <div className="mt-3">
                        <label htmlFor="valor-livre" className="mb-1.5 block text-xs font-medium text-white/80">
                            Digite o valor da sua doação (R$)
                        </label>
                        <input
                            id="valor-livre"
                            inputMode="decimal"
                            value={custom}
                            onChange={(e) => setCustom(e.target.value.replace(/[^0-9.,]/g, ''))}
                            placeholder="Ex: 75"
                            className="w-full rounded-lg border border-white/40 bg-white/95 px-4 py-2.5 text-base font-semibold text-primary placeholder:text-primary/40 focus:outline-none focus:ring-2 focus:ring-white"
                        />
                        {!valid && custom.length > 0 && (
                            <p className="mt-1.5 text-xs text-white">Informe um valor maior que zero.</p>
                        )}
                    </div>
                )}
            </div>

            <ul className="mt-5 flex-1 space-y-2.5 text-sm text-white/90">
                {singleBenefits.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} /> <span>{t}</span>
                    </li>
                ))}
            </ul>

            <button
                type="button"
                onClick={openDonation}
                disabled={!valid}
                className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-bold text-primary shadow-xl transition-transform hover:-translate-y-0.5 active:scale-[0.99] disabled:opacity-60"
            >
                <Wallet className="h-4 w-4" />
                Doar R$ {valid ? value.toLocaleString('pt-BR') : ''} via PIX
            </button>
            <p className="mt-2.5 text-center text-xs text-white/75">
                Chave PIX ({settings.pix_key_label || 'telefone'}): <span className="font-semibold text-white">{settings.pix_key}</span>
            </p>
            <p className="mt-1 text-center text-xs text-white/70">
                Enviou? <a href={whatsappLink} target="_blank" rel="noreferrer" className="underline">Nos avise pelo WhatsApp</a> para acompanhar a entrega da sua doação.
            </p>

            <PixModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title={free ? `Doação de R$ ${valid ? value.toLocaleString('pt-BR') : ''}` : `Doação Única — R$ ${selected}`}
                description="Apoio imediato aos projetos da AAPV."
                pixCode={free ? settings.pix_static_code : selectedAmountRow?.pix_code}
                pixKey={settings.pix_key}
                pixKeyLabel={settings.pix_key_label}
            />
        </div>
    );
}

function MonthlySupportCard({ settings }) {
    const [modalOpen, setModalOpen] = useState(false);
    const amount = Number(settings.monthly_amount) || 30;

    const monthlyBenefits = [
        'Apoio contínuo aos projetos da AAPV',
        'Ajuda mensal às famílias atendidas',
        'Acompanhe o impacto da sua contribuição',
        'Cancele quando quiser',
    ];

    return (
        <div className="relative flex h-full flex-col rounded-3xl border border-border bg-white p-7 shadow-sm transition-shadow hover:shadow-xl">
            <Heart className="absolute right-5 top-5 h-8 w-8 text-primary/[0.08]" fill="currentColor" />
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
                <Calendar className="h-[22px] w-[22px] text-primary" strokeWidth={1.8} />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-foreground">Apoiador Mensal</h3>
            <p className="mt-1 text-sm text-muted-foreground">Apoio contínuo e recorrente</p>

            <div className="mt-4">
                <p className="text-xs text-muted-foreground">a partir de</p>
                <p className="flex items-baseline gap-1">
                    <span className="font-display text-4xl font-extrabold text-foreground">R$ {amount}</span>
                    <span className="text-xs text-muted-foreground">/mês</span>
                </p>
            </div>

            <ul className="mt-5 flex-1 space-y-2.5 text-sm text-foreground/75">
                {monthlyBenefits.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} /> <span>{t}</span>
                    </li>
                ))}
            </ul>

            <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-primary text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
            >
                <Wallet className="h-4 w-4" />
                Doar via PIX
            </button>

            <PixModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title={`Apoio Mensal — R$ ${amount}/mês`}
                description="Sua doação recorrente mantém as ações da AAPV ativas todo mês."
                pixCode={settings.monthly_pix_code}
                pixKey={settings.pix_key}
                pixKeyLabel={settings.pix_key_label}
            />
        </div>
    );
}

function VolunteerCard({ settings }) {
    const message = settings.volunteer_whatsapp_message || 'Olá! Quero ser voluntário(a) da AAPV.';
    const volunteerLink = `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(message)}`;

    const volunteerBenefits = [
        'Participação ativa nas ações da AAPV',
        'Ajude na logística e nas entregas',
        'Conecte-se com quem também quer ajudar',
        'Faça parte da nossa rede de voluntários',
    ];

    return (
        <div className="relative flex h-full flex-col rounded-3xl border border-border bg-white p-7 shadow-sm transition-shadow hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
                <Users className="h-[22px] w-[22px] text-primary" strokeWidth={1.8} />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-foreground">Seja Colaborador(a)</h3>
            <p className="mt-1 text-sm text-muted-foreground">Doe seu tempo para ajudar famílias carentes</p>

            <div className="mt-4">
                <p className="text-xs text-muted-foreground">sua contribuição</p>
                <p className="font-display text-3xl italic font-bold text-foreground">Tempo</p>
            </div>

            <ul className="mt-5 flex-1 space-y-2.5 text-sm text-foreground/75">
                {volunteerBenefits.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} /> <span>{t}</span>
                    </li>
                ))}
            </ul>

            <a
                href={volunteerLink}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-primary text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
            >
                Quero Participar
            </a>
        </div>
    );
}

function FloatingActions({ settings, whatsappLink }) {
    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5">
            <a
                href="#doacao"
                className="flex min-h-[42px] items-center gap-2 rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground shadow-[0_16px_30px_-12px_rgba(180,20,35,0.9)] transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            >
                <Heart className="h-3.5 w-3.5 fill-white" /> Doar agora
            </a>
            <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                aria-label="Falar no WhatsApp"
                title="Falar no WhatsApp"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_16px_30px_-12px_rgba(0,90,40,0.6)] transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            >
                <MessageCircle className="h-5 w-5" />
            </a>
        </div>
    );
}

export default function HomePage() {
    const { settings, needs, pixAmounts, gallery, team } = useSiteContent();
    const { toast } = useToast();
    const [copied, setCopied] = useState(false);

    const whatsappLink = `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(settings.whatsapp_message || '')}`;
    const marqueeWords = (settings.marquee_words || '').split(',').map((w) => w.trim()).filter(Boolean);

    const copyPixKey = async () => {
        try {
            await navigator.clipboard.writeText(settings.pix_key);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
            toast({ title: 'Chave PIX copiada', description: `Chave: ${settings.pix_key}` });
        } catch {
            toast({ title: 'Não foi possível copiar', description: `Use a chave PIX: ${settings.pix_key}` });
        }
    };

    const [galleryExpanded, setGalleryExpanded] = useState(false);
    const GALLERY_PAGE_SIZE = 8;
    const visibleGallery = galleryExpanded ? gallery : gallery.slice(0, GALLERY_PAGE_SIZE);

    const teamLevel0 = team.filter((t) => Number(t.level) === 0);
    const teamLevel1 = team.filter((t) => Number(t.level) === 1);
    const teamLevel2 = team.filter((t) => Number(t.level) === 2);

    return (
        <div id="top" className="min-h-screen bg-background text-foreground">
            <Helmet>
                <title>AAPV - Associação Amor pela Vida | Doe cesta básica, fraldas e medicamentos</title>
                <meta
                    name="description"
                    content="A AAPV (Associação Amor pela Vida) transforma doações em cesta básica, fraldas e medicamentos para famílias carentes com crianças e adultos com necessidades especiais. Doe via PIX ou fale conosco no WhatsApp."
                />
            </Helmet>

            <Header settings={settings} />

            {/* HERO */}
            <section className="relative overflow-hidden bg-secondary">
                <div className="mx-auto grid max-w-[80rem] items-center gap-10 px-5 py-10 lg:grid-cols-[1.05fr_1fr] lg:py-14">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                            {settings.hero_badge_text}
                        </span>
                        <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
                            {settings.hero_title_line1}{' '}
                            <span className="relative whitespace-nowrap text-primary">
                                {settings.hero_title_highlight}
                                <svg viewBox="0 0 300 14" className="absolute -bottom-1.5 left-0 h-2.5 w-full" preserveAspectRatio="none" aria-hidden="true">
                                    <path d="M2 9 C60 2, 140 12, 298 4" fill="none" stroke="hsl(355 78% 56%)" strokeWidth="4" strokeLinecap="round" />
                                </svg>
                            </span>{' '}
                            {settings.hero_title_line2}
                        </h1>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                            {settings.hero_subtitle}
                        </p>
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <a
                                href="#doacao"
                                className="flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-[0_18px_36px_-16px_hsl(355_78%_45%)] transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
                            >
                                Fazer uma doação <ArrowRight className="h-3.5 w-3.5" />
                            </a>
                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noreferrer"
                                className="flex min-h-[46px] items-center gap-2 rounded-full border-2 border-primary/25 px-6 text-sm font-semibold text-primary transition-colors hover:bg-white"
                            >
                                <MessageCircle className="h-3.5 w-3.5" /> {settings.phone_display}
                            </a>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute -left-6 -top-6 hidden h-24 w-24 rounded-full bg-primary/10 lg:block" />
                        <img
                            src={settings.hero_image}
                            alt="Voluntárias da AAPV acolhendo famílias com fraldas doadas"
                            className="relative aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top shadow-[0_30px_60px_-35px_rgba(120,20,30,0.45)] sm:aspect-[5/4]"
                        />
                        <div className="relative -mt-8 ml-auto w-fit rounded-2xl bg-white px-5 py-3 shadow-xl">
                            <p className="font-display text-2xl font-extrabold text-primary">
                                <CountUp value={Number(settings.hero_stat_number) || 0} suffix={settings.hero_stat_suffix} />
                            </p>
                            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{settings.hero_stat_label}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* MARQUEE */}
            <div className="overflow-hidden border-y border-border bg-primary py-2.5">
                <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
                    {Array.from({ length: 2 }).map((_, dup) => (
                        <div key={dup} className="flex gap-8">
                            {marqueeWords.map((w, i) => (
                                <span key={`${dup}-${w}-${i}`} className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-white/90">
                                    {w} <span className="text-white/50">•</span>
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* ASSOCIAÇÃO */}
            <section id="associacao" className="mx-auto max-w-[68rem] px-5 py-14">
                <div className="grid gap-10 md:grid-cols-2">
                    <Reveal>
                        <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                            {settings.quem_somos_title}
                        </h2>
                        <p className="mt-3 text-xs uppercase tracking-[0.16em] text-primary">{settings.quem_somos_eyebrow}</p>
                        {settings.quem_somos_image && (
                            <img
                                src={settings.quem_somos_image}
                                alt="Equipe da AAPV acolhendo uma família atendida"
                                className="mt-6 aspect-[4/5] w-full max-w-sm rounded-[1.5rem] object-cover object-top shadow-[0_24px_50px_-30px_rgba(120,20,30,0.4)]"
                            />
                        )}
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                            <p>{settings.quem_somos_p1}</p>
                            <p className="text-foreground">
                                <span className="font-semibold">{settings.quem_somos_missao_label}</span>{' '}
                                {settings.quem_somos_missao_texto}
                            </p>
                            <p>{settings.quem_somos_p3}</p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* AÇÕES / DESTINO DAS DOAÇÕES */}
            <section id="acoes" className="bg-secondary py-14">
                <div className="mx-auto max-w-[76rem] px-5">
                    <Reveal>
                        <h2 className="max-w-2xl font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                            {settings.acoes_title}
                        </h2>
                    </Reveal>
                    <div className="mt-8 divide-y divide-primary/15 border-t border-primary/15">
                        {needs.map((n, i) => {
                            const Icon = getIcon(n.icon);
                            return (
                                <Reveal key={n.id ?? n.title} delay={0.05 * i}>
                                    <div className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:gap-8">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                                            <Icon className="h-5 w-5" strokeWidth={1.8} />
                                        </div>
                                        <h3 className="font-display text-xl font-bold sm:w-56">{n.title}</h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground sm:flex-1">{n.description}</p>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </div>
                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                        <img
                            src={settings.acoes_image_1}
                            alt="Fraldas doadas pela AAPV organizadas para entrega"
                            className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top"
                        />
                        <img
                            src={settings.acoes_image_2}
                            alt="Cesta básica entregue pela AAPV a uma família"
                            className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top"
                        />
                    </div>
                </div>
            </section>

            {/* DOAÇÃO */}
            <section id="doacao" className="mx-auto max-w-[76rem] scroll-mt-24 px-5 py-14">
                <Reveal>
                    <div className="mx-auto max-w-xl text-center">
                        <p className="text-xs uppercase tracking-[0.16em] text-primary">Junte-se a nós</p>
                        <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                            {settings.doacao_title}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                            {settings.doacao_subtitle}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-secondary px-4 py-1.5 text-xs font-semibold text-primary">
                            <Wallet className="h-3.5 w-3.5" /> Pagamento via PIX — rápido e seguro
                        </span>
                    </div>
                </Reveal>
                <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
                    <Reveal delay={0.05}>
                        <MonthlySupportCard settings={settings} />
                    </Reveal>
                    <Reveal delay={0.1}>
                        <DonationCard settings={settings} pixAmounts={pixAmounts} whatsappLink={whatsappLink} />
                    </Reveal>
                    <Reveal delay={0.15}>
                        <VolunteerCard settings={settings} />
                    </Reveal>
                </div>
            </section>

            {/* GALERIA */}
            <section id="galeria" className="bg-secondary py-14">
                <div className="mx-auto max-w-[80rem] px-5">
                    <Reveal>
                        <p className="text-xs uppercase tracking-[0.16em] text-primary">{settings.galeria_eyebrow}</p>
                        <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                            {settings.galeria_title}
                        </h2>
                        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                            {settings.galeria_subtitle}
                        </p>
                    </Reveal>
                    <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                        {visibleGallery.map((g, i) => (
                            <Reveal key={g.id ?? g.image_url} delay={0.05 * i}>
                                <figure className="group relative overflow-hidden rounded-[1.25rem] bg-white shadow-[0_20px_40px_-28px_rgba(120,20,30,0.4)]">
                                    <div className="aspect-[4/3] overflow-hidden bg-secondary">
                                        <img
                                            src={g.image_url}
                                            alt={g.alt_text || g.caption || ''}
                                            loading="lazy"
                                            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                                        />
                                    </div>
                                    {g.caption && (
                                        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 via-foreground/40 to-transparent p-3 pt-8">
                                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                                                <Heart className="h-3.5 w-3.5 fill-primary text-primary" /> {g.caption}
                                            </span>
                                        </figcaption>
                                    )}
                                </figure>
                            </Reveal>
                        ))}
                    </div>
                    {gallery.length > GALLERY_PAGE_SIZE && (
                        <div className="mt-8 flex justify-center">
                            <button
                                type="button"
                                onClick={() => setGalleryExpanded((v) => !v)}
                                className="flex min-h-[42px] items-center gap-2 rounded-full border-2 border-primary/25 bg-white px-6 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
                            >
                                {galleryExpanded ? 'Ver menos' : `Ver mais fotos (${gallery.length - GALLERY_PAGE_SIZE})`}
                                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${galleryExpanded ? 'rotate-180' : ''}`} />
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* ORGANOGRAMA / EQUIPE */}
            <section id="equipe" className="mx-auto max-w-[80rem] px-5 py-14">
                <Reveal>
                    <p className="text-xs uppercase tracking-[0.16em] text-primary">{settings.equipe_eyebrow}</p>
                    <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                        {settings.equipe_title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                        {settings.equipe_subtitle}
                    </p>
                </Reveal>

                {/* Topo da hierarquia */}
                {(teamLevel0.length > 0 || teamLevel1.length > 0) && (
                    <div className="mt-8 flex flex-col items-center gap-3">
                        {teamLevel0.map((t) => {
                            const Icon = getIcon(t.icon);
                            return (
                                <Reveal key={t.id ?? t.name_label}>
                                    <div className="w-full max-w-xs rounded-2xl border-2 border-primary bg-white p-4 text-center shadow-[0_18px_36px_-26px_rgba(180,20,35,0.5)]">
                                        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-white">
                                            <Icon className="h-5 w-5" strokeWidth={1.8} />
                                        </div>
                                        <p className="mt-2.5 text-[10px] uppercase tracking-[0.14em] text-primary">{t.role_title}</p>
                                        <h3 className="mt-0.5 font-display text-base font-extrabold">{t.name_label}</h3>
                                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{t.description}</p>
                                    </div>
                                </Reveal>
                            );
                        })}

                        {teamLevel1.length > 0 && <div className="h-6 w-px bg-primary/30" aria-hidden="true" />}

                        {teamLevel1.map((t, i) => {
                            const Icon = getIcon(t.icon);
                            return (
                                <Reveal key={t.id ?? t.name_label} delay={0.1 + 0.05 * i}>
                                    <div className="w-full max-w-[15rem] rounded-xl border border-primary/30 bg-secondary p-3 text-center">
                                        <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                                            <Icon className="h-4 w-4" strokeWidth={1.8} />
                                        </div>
                                        <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-primary">{t.role_title}</p>
                                        <h3 className="mt-0.5 font-display text-sm font-bold">{t.name_label}</h3>
                                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t.description}</p>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </div>
                )}

                {/* Conector para as equipes */}
                {teamLevel2.length > 0 && (
                    <>
                        <div className="mx-auto mt-4 h-5 w-px bg-primary/30" aria-hidden="true" />
                        <div className="mx-auto hidden h-px max-w-[50rem] bg-primary/25 sm:block" aria-hidden="true" />
                    </>
                )}

                {/* Equipes operacionais */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {teamLevel2.map((t, i) => {
                        const Icon = getIcon(t.icon);
                        return (
                            <Reveal key={t.id ?? t.name_label} delay={0.06 * i}>
                                <div className="flex h-full flex-col rounded-xl border border-border bg-white p-4 shadow-[0_12px_28px_-24px_rgba(120,20,30,0.35)] transition-transform hover:-translate-y-1">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                                    </div>
                                    <p className="mt-2.5 text-[10px] uppercase tracking-[0.12em] text-primary">{t.role_title}</p>
                                    <h3 className="mt-1 font-display text-sm font-bold leading-tight">{t.name_label}</h3>
                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t.description}</p>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
            </section>

            {/* CONTATO / FOOTER */}
            <footer id="contato" className="border-t border-border bg-foreground py-10 text-white/70">
                <div className="mx-auto grid max-w-[76rem] gap-8 px-5 md:grid-cols-3">
                    <div>
                        <div className="flex items-center gap-2.5">
                            <img src={settings.logo_url} alt="Logo AAPV" className="h-10 w-auto rounded-lg bg-white p-1" />
                            <span className="font-display text-base font-extrabold text-white">AAPV</span>
                        </div>
                        <p className="mt-3 max-w-xs text-sm leading-relaxed">
                            {settings.footer_text}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-white/50">Navegue</p>
                        <ul className="mt-3 space-y-1.5 text-sm">
                            {NAV.map((n) => (
                                <li key={n.href}>
                                    <a href={n.href} className="transition-colors hover:text-white">{n.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-white/50">Contato</p>
                        <ul className="mt-3 space-y-1.5 text-sm">
                            <li>
                                <a href={whatsappLink} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                                    WhatsApp {settings.phone_display}
                                </a>
                            </li>
                            <li>
                                <button type="button" onClick={copyPixKey} className="inline-flex items-center gap-1.5 text-left transition-colors hover:text-white">
                                    Chave PIX: {settings.pix_key} {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                                </button>
                            </li>
                            <li>{settings.address_text}</li>
                        </ul>
                    </div>
                </div>
                <p className="mx-auto mt-8 flex max-w-[76rem] flex-wrap items-center gap-x-2 px-5 text-xs text-white/45">
                    <span>© {new Date().getFullYear()} Associação Amor pela Vida (AAPV). Todos os direitos reservados.</span>
                    <span aria-hidden="true">·</span>
                    <a href="/admin/login" className="transition-colors hover:text-white/80">Admin</a>
                </p>
            </footer>

            <FloatingActions settings={settings} whatsappLink={whatsappLink} />
            <Toaster />
        </div>
    );
}
