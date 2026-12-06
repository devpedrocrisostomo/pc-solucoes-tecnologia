'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Space_Grotesk } from 'next/font/google';
import { CookieNoticeTrigger } from '@/components/CookieNotice';
import { ArrowUpRight, Check, Plus, Minus, Zap, Smartphone, Target, PenTool, Search, BarChart3, MessageCircle, Star, Sparkles } from 'lucide-react';
import './lp.css';

const display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-display' });

const whatsappNumber = '5585991376560';
const wa = (msg: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
const whatsapp = wa('Olá, Pedro! Vim pelo site e quero uma landing page premium.');

const pains = [
  'Você paga anúncio e manda o clique para o link da bio.',
  'Seu site é lento, feio no celular ou feito em template genérico.',
  'O visitante entra, não entende a oferta e vai embora.',
];

const benefits = [
  { icon: PenTool, color: 'pink', title: 'Design exclusivo', text: 'Zero template. Visual criado para a sua marca, que passa autoridade no primeiro segundo.' },
  { icon: Target, color: 'lime', title: 'Copy que converte', text: 'Título, prova, oferta e CTA na ordem certa para levar o visitante até o WhatsApp.' },
  { icon: Zap, color: 'violet', title: 'Absurdamente rápida', text: 'Código moderno e leve. Página rápida = anúncio mais barato e menos desistência.' },
  { icon: Smartphone, color: 'orange', title: 'Feita para o celular', text: 'Mais de 80% do tráfego da Meta é mobile. Desenhamos primeiro para a tela pequena.' },
  { icon: BarChart3, color: 'pink', title: 'Pronta para anúncios', text: 'Pixel da Meta e eventos de conversão instalados. Você mede cada lead.' },
  { icon: Search, color: 'lime', title: 'SEO e domínio', text: 'Publicação, domínio próprio e configuração para aparecer no Google.' },
];

const niches = ['Infoprodutores', 'Mentores', 'Advogados', 'Clínicas', 'Psicólogos', 'Estúdios', 'SaaS', 'Consultorias', 'Restaurantes', 'Personal trainers'];

const plans = [
  { name: 'Essencial', price: '697', tag: 'Para começar', items: ['Até 5 seções', 'Design responsivo premium', 'Botão de WhatsApp', 'Publicação inclusa', 'Entrega em 5 dias úteis'], featured: false },
  { name: 'Premium', price: '1.197', tag: '🔥 Mais escolhido', items: ['Até 10 seções', 'Copy estratégica inclusa', 'Animações e identidade exclusiva', 'Pixel da Meta + eventos', 'SEO + domínio', '2 rodadas de ajustes', 'Entrega em 7 dias úteis'], featured: true },
  { name: 'Premium+', price: '1.497', tag: 'Para escalar', items: ['Tudo do Premium', 'Versão A/B para testes', 'Página de obrigado rastreada', 'Integração com CRM', '30 dias de suporte'], featured: false },
];

const portfolio = [
  { name: 'PlotTher', type: 'Site institucional', url: 'https://plotther.com.br', color: 'violet' },
  { name: 'Jr. Zezinho', type: 'Landing page de serviços', url: 'https://devpedrocrisostomo.github.io/lpjrzezinho/', color: 'pink' },
  { name: 'SalesMind', type: 'Página de produto SaaS', url: 'https://devpedrocrisostomo.github.io/salesmind/', color: 'lime' },
];

const faq = [
  ['Quanto tempo leva?', 'De 5 a 7 dias úteis, conforme o plano, a partir do recebimento das informações do seu negócio.'],
  ['Preciso ter os textos prontos?', 'Não. Nos planos Premium e Premium+ a copy é feita por nós a partir de uma conversa sobre sua oferta.'],
  ['Hospedagem e domínio estão inclusos?', 'A publicação está inclusa, em hospedagem moderna e gratuita. O domínio (.com.br) fica no seu nome, com custo anual à parte.'],
  ['Como funciona o pagamento?', '50% para começar e 50% na entrega, via Pix. Também dá para parcelar no cartão.'],
  ['E se eu quiser mudar algo depois?', 'Os planos têm rodadas de ajustes. Depois da entrega, alterações pontuais saem com orçamento rápido.'],
];

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return <main className={`lp ${display.variable}`}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>

    <header className="lp-header"><div className="lp-wrap lp-nav">
      <a href="#inicio" className="lp-logo" aria-label="PC Solutions, início">PC<span>.</span>pages</a>
      <nav aria-label="Navegação principal"><a href="#beneficios">Benefícios</a><a href="#portfolio">Portfólio</a><a href="#planos">Planos</a><a href="#duvidas">Dúvidas</a></nav>
      <a className="lp-btn lp-btn-small" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-nav">Orçamento <ArrowUpRight size={16} /></a>
    </div></header>

    <section className="lp-hero" id="inicio">
      <div className="lp-blob lp-blob-1" aria-hidden="true" /><div className="lp-blob lp-blob-2" aria-hidden="true" /><div className="lp-blob lp-blob-3" aria-hidden="true" />
      <div className="lp-wrap lp-hero-grid">
        <div id="conteudo" tabIndex={-1}>
          <span className="lp-badge"><Sparkles size={14} /> Agenda aberta para dezembro</span>
          <h1>Landing pages que <mark>vendem</mark> enquanto você dorme.</h1>
          <p className="lp-lead">Páginas premium, rápidas e prontas para anúncios na Meta. Design exclusivo, copy estratégica e entrega em até 7 dias.</p>
          <div className="lp-actions">
            <a className="lp-btn lp-btn-big" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-hero">Quero minha landing page <ArrowUpRight size={20} /></a>
            <a className="lp-link" href="#planos">A partir de <strong>R$697</strong> →</a>
          </div>
          <ul className="lp-checks"><li><Check size={16} /> Entrega em 7 dias</li><li><Check size={16} /> Sem template</li><li><Check size={16} /> Pagamento 50/50</li></ul>
        </div>

        <div className="lp-mock" aria-hidden="true">
          <div className="lp-mock-window">
            <div className="lp-mock-bar"><i /><i /><i /><span>seunegocio.com.br</span></div>
            <div className="lp-mock-body">
              <b className="lp-mock-pill" />
              <b className="lp-mock-title" /><b className="lp-mock-title short" />
              <b className="lp-mock-text" /><b className="lp-mock-text" />
              <b className="lp-mock-cta" />
              <div className="lp-mock-cards"><b /><b /><b /></div>
            </div>
          </div>
          <div className="lp-float lp-float-1"><MessageCircle size={18} /> <span><strong>+38</strong> conversas hoje</span></div>
          <div className="lp-float lp-float-2"><Zap size={18} /> <span>Carrega em <strong>0,9s</strong></span></div>
          <div className="lp-float lp-float-3"><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /></div>
        </div>
      </div>
    </section>

    <div className="lp-marquee" aria-label="Nichos atendidos"><div className="lp-marquee-track">{[...niches, ...niches].map((n, i) => <span key={i}>{n} <i>✦</i></span>)}</div></div>

    <section className="lp-section lp-pain"><div className="lp-wrap lp-pain-grid">
      <div><span className="lp-kicker">O problema</span><h2>Anúncio bom + página ruim = <mark className="pink">dinheiro jogado fora.</mark></h2></div>
      <ul>{pains.map(p => <li key={p}><span>✕</span>{p}</li>)}</ul>
    </div></section>

    <section className="lp-section" id="beneficios"><div className="lp-wrap">
      <span className="lp-kicker">A solução</span>
      <h2 className="lp-h2">Uma página feita para <mark>converter</mark>, não só para ser bonita.</h2>
      <div className="lp-benefits">{benefits.map(({ icon: Icon, color, title, text }) => <article key={title} className={`lp-card c-${color}`}><span className="lp-icon"><Icon size={24} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>

    <section className="lp-section lp-dark" id="portfolio"><div className="lp-wrap">
      <span className="lp-kicker">Portfólio</span>
      <h2 className="lp-h2">Projetos no ar. <mark className="lime">Clique e confira.</mark></h2>
      <div className="lp-portfolio">{portfolio.map(p => <a key={p.name} className={`lp-work c-${p.color}`} href={p.url} target="_blank" rel="noopener noreferrer"><span>{p.type}</span><h3>{p.name}</h3><ArrowUpRight size={28} /></a>)}</div>
    </div></section>

    <section className="lp-section"><div className="lp-wrap">
      <span className="lp-kicker">Como funciona</span>
      <h2 className="lp-h2">Do WhatsApp à página no ar em <mark>4 passos.</mark></h2>
      <ol className="lp-steps">{[['Briefing', '15 minutos de conversa sobre sua oferta e seu cliente.'], ['Estrutura e copy', 'Montamos a jornada da página e os textos de venda.'], ['Design e código', 'Você recebe a prévia e pede os ajustes.'], ['No ar', 'Domínio, pixel e WhatsApp configurados. É só anunciar.']].map(([t, d], i) => <li key={t}><span>0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </div></section>

    <section className="lp-section lp-plans-section" id="planos"><div className="lp-wrap">
      <span className="lp-kicker">Planos</span>
      <h2 className="lp-h2">Preço fechado. <mark className="pink">Sem surpresa.</mark></h2>
      <div className="lp-plans">{plans.map(plan => <article key={plan.name} className={`lp-plan ${plan.featured ? 'is-featured' : ''}`}>
        <span className="lp-plan-tag">{plan.tag}</span>
        <h3>{plan.name}</h3>
        <p className="lp-price"><small>R$</small>{plan.price}</p>
        <ul>{plan.items.map(i => <li key={i}><Check size={16} />{i}</li>)}</ul>
        <a className="lp-btn" href={wa(`Olá, Pedro! Tenho interesse no plano ${plan.name} de landing page.`)} target="_blank" rel="noopener noreferrer" data-track={`whatsapp-plan-${plan.name}`}>Quero o {plan.name}</a>
      </article>)}</div>
      <p className="lp-note">Pix 50% no início e 50% na entrega · Parcelamento no cartão</p>
    </div></section>

    <section className="lp-section"><div className="lp-wrap lp-about">
      <div className="lp-avatar" aria-hidden="true">PC</div>
      <div><span className="lp-kicker">Quem faz</span><h2 className="lp-h2">Você fala direto com <mark>quem desenvolve.</mark></h2><p>Sou Pedro Crisóstomo, desenvolvedor e consultor de TI em Fortaleza, formado em Análise e Desenvolvimento de Sistemas. Sem intermediário, sem repasse: eu cuido da sua página do briefing até o ar.</p></div>
    </div></section>

    <section className="lp-section" id="duvidas"><div className="lp-wrap lp-faq">
      <div><span className="lp-kicker">Dúvidas</span><h2 className="lp-h2">Perguntas <mark className="lime">frequentes.</mark></h2></div>
      <div>{faq.map(([q, a], i) => <div className="lp-faq-item" key={q}><h3><button type="button" aria-expanded={activeFaq === i} aria-controls={`faq-${i}`} onClick={() => setActiveFaq(activeFaq === i ? null : i)}>{q}{activeFaq === i ? <Minus size={20} /> : <Plus size={20} />}</button></h3><div id={`faq-${i}`} hidden={activeFaq !== i}><p>{a}</p></div></div>)}</div>
    </div></section>

    <section className="lp-cta"><div className="lp-wrap">
      <h2>Bora colocar sua oferta <br />em uma página à altura?</h2>
      <p>Mande uma mensagem e receba sua proposta em até 24 horas.</p>
      <a className="lp-btn lp-btn-big lp-btn-dark" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-footer"><MessageCircle size={22} /> Chamar no WhatsApp</a>
    </div></section>

    <footer className="lp-footer"><div className="lp-wrap lp-footer-grid">
      <span className="lp-logo">PC<span>.</span>pages</span>
      <span>© 2026 PC Solutions · Fortaleza, CE</span>
      <nav aria-label="Informações legais"><Link href="/privacidade">Privacidade</Link><Link href="/cookies">Cookies</Link><Link href="/seguranca">Segurança</Link><CookieNoticeTrigger /></nav>
    </div></footer>

    <a className="lp-wa-float" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp" data-track="whatsapp-float"><MessageCircle size={28} /></a>
  </main>;
}
