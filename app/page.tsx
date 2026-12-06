'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CookieNoticeTrigger } from '@/components/CookieNotice';
import { InteractiveSculpture } from '@/components/InteractiveSculpture';
import { ArrowUpRight, ArrowRight, Menu, X, Github, Check, Plus, Minus, Gauge, Smartphone, Search, MousePointerClick, PenTool, BarChart3, MessageCircle, GraduationCap, Building2, Briefcase, Store } from 'lucide-react';

const whatsappNumber = '5585991376560';
const wa = (msg: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
const whatsapp = wa('Olá, Pedro! Vim pelo site e quero uma landing page premium.');
const email = 'mailto:devpedrocrisostomo@gmail.com';
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

const benefits = [
  { icon: PenTool, title: 'Design premium sob medida', text: 'Nada de template genérico. Layout pensado para a sua marca e para o seu público, com visual que transmite autoridade.' },
  { icon: MousePointerClick, title: 'Copy focada em conversão', text: 'Estrutura de página que conduz o visitante até a ação: título forte, prova, oferta, objeções resolvidas e CTA claro.' },
  { icon: Gauge, title: 'Carregamento rápido', text: 'Código moderno e leve. Página rápida significa anúncio mais barato e menos visitantes desistindo antes de ver a oferta.' },
  { icon: Smartphone, title: 'Perfeita no celular', text: 'A maior parte do tráfego de anúncios vem do celular. Cada seção é desenhada primeiro para a tela pequena.' },
  { icon: Search, title: 'SEO e domínio próprio', text: 'Página pronta para o Google, com configuração de domínio, metadados e publicação inclusos.' },
  { icon: BarChart3, title: 'Pronta para tráfego pago', text: 'Instalação de Pixel da Meta, Google Ads, TikTok e LinkedIn para você medir cada lead e otimizar suas campanhas.' },
];

const audiences = [
  { icon: GraduationCap, title: 'Infoprodutores e experts', text: 'Páginas de vendas, captura e lançamento para cursos, mentorias e eventos.' },
  { icon: Building2, title: 'Empresas B2B e SaaS', text: 'Páginas de produto e demonstração que geram reuniões qualificadas.' },
  { icon: Briefcase, title: 'Profissionais liberais', text: 'Advogados, médicos, psicólogos e consultores com presença que inspira confiança.' },
  { icon: Store, title: 'Negócios locais', text: 'Clínicas, estúdios, restaurantes e serviços recebendo clientes direto no WhatsApp.' },
];

const plans = [
  { name: 'Essencial', price: '697', tag: 'Para começar a vender', items: ['Landing page de até 5 seções', 'Design responsivo premium', 'Botão de WhatsApp e formulário', 'Publicação na hospedagem', 'Entrega em até 5 dias úteis'], featured: false },
  { name: 'Premium', price: '1.197', tag: 'Mais escolhido', items: ['Até 10 seções com copy estratégica', 'Animações e identidade visual exclusiva', 'Pixels de anúncios e eventos de conversão', 'SEO + configuração de domínio', '2 rodadas de ajustes', 'Entrega em até 7 dias úteis'], featured: true },
  { name: 'Premium+', price: '1.497', tag: 'Para escalar campanhas', items: ['Tudo do Premium', 'Versão A/B para testes de anúncio', 'Página de obrigado com rastreamento', 'Integração com CRM ou automação', '30 dias de suporte após a entrega'], featured: false },
];

const projects = [
  { name: 'PlotTher', category: 'SITE INSTITUCIONAL', text: 'Projeto comercial com desenvolvimento, SEO e configuração de domínio.', url: 'https://plotther.com.br' },
  { name: 'Jr. Zezinho', category: 'LANDING PAGE', text: 'Landing page de apresentação de serviços com foco em contato.', url: 'https://devpedrocrisostomo.github.io/lpjrzezinho/' },
  { name: 'SalesMind', category: 'PÁGINA DE PRODUTO SAAS', text: 'Apresentação de interface e recursos de um SaaS de atendimento com IA.', url: 'https://devpedrocrisostomo.github.io/salesmind/' },
];

const faq = [
  ['Quanto tempo leva para ficar pronta?', 'De 5 a 7 dias úteis, dependendo do plano, contados a partir do recebimento dos textos, fotos e informações do seu negócio.'],
  ['Eu preciso ter os textos prontos?', 'Não. Nos planos Premium e Premium+ a copy é estruturada por nós a partir de uma conversa sobre sua oferta e seu público.'],
  ['A hospedagem e o domínio estão inclusos?', 'A publicação está inclusa. Usamos hospedagem moderna e gratuita (como Vercel). O domínio (.com.br) é registrado em seu nome, com custo anual à parte.'],
  ['Como funciona o pagamento?', '50% para iniciar e 50% na entrega, via Pix. Também é possível parcelar no cartão.'],
  ['E se eu quiser alterações depois?', 'Os planos incluem rodadas de ajustes. Depois da entrega, mudanças pontuais podem ser feitas sob orçamento rápido.'],
  ['Vocês fazem os anúncios também?', 'A página sai pronta para tráfego, com pixels e eventos instalados. A gestão das campanhas pode ser contratada à parte.'],
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  useEffect(() => {
    if (!menu) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menu]);

  return <main>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-header"><nav className="container navigation" aria-label="Navegação principal">
      <a href="#inicio" className="brand" aria-label="PC Solutions, início"><img className="brand-logo" src={`${base}/pc-solutions-logo.svg`} alt="" width="52" height="40" /><span className="brand-name">PC Solutions</span></a>
      <div id="navigation-links" className={`navigation-links ${menu ? 'is-open' : ''}`}>
        {[['Benefícios', 'beneficios'], ['Portfólio', 'portfolio'], ['Planos', 'planos'], ['Dúvidas', 'duvidas']].map(([name, id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{name}</a>)}
        <a className="nav-contact" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-nav">Pedir orçamento <ArrowUpRight size={16} /></a>
      </div>
      <button type="button" className="menu-button" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu} aria-controls="navigation-links" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
    </nav></header>

    <section className="hero-shell" id="inicio"><div className="hero container">
      <div className="hero-copy" id="conteudo" tabIndex={-1}>
        <span className="eyebrow"><i /> LANDING PAGES PREMIUM · A PARTIR DE R$697</span>
        <h1>Sua oferta merece<br />uma página que<br /><span>vende.</span></h1>
        <p>Criamos landing pages profissionais, rápidas e prontas para anúncios. Design exclusivo, copy estratégica e entrega em até 7 dias.</p>
        <div className="hero-actions">
          <a className="button primary" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-hero">Quero minha landing page <ArrowUpRight size={19} /></a>
          <a className="text-link" href="#planos">Ver planos e preços <ArrowRight size={17} /></a>
        </div>
        <ul className="hero-proof"><li><Check size={15} /> Entrega em 5 a 7 dias</li><li><Check size={15} /> Pronta para Meta, Google e TikTok Ads</li><li><Check size={15} /> Pagamento 50/50</li></ul>
      </div>
      <div className="hero-art"><div className="art-top"><span>PC SOLUTIONS — LANDING PAGES</span><span className="art-status"><i /> Agenda aberta</span></div><InteractiveSculpture /><div className="art-bottom"><span>Design que gera confiança.<br /><strong>Páginas que geram clientes.</strong></span><span className="scene-index">01 / ∞</span></div></div>
    </div><div className="hero-bottom container"><span>FORTALEZA, BRASIL · ATENDIMENTO EM TODO O PAÍS</span><a href="#beneficios">Veja o que está incluso <ArrowRight size={14} /></a></div></section>

    <div className="capabilities"><div className="container"><span>Feita para converter</span><p>Design <i /> Copy <i /> Velocidade <i /> Rastreamento <i /> SEO</p></div></div>

    <section className="section container" id="beneficios">
      <div className="section-heading"><div><span className="eyebrow">01 / O QUE VOCÊ RECEBE</span><h2>Bonita é o mínimo.<br />Ela precisa vender.</h2></div><p>Uma página bem feita reduz o custo por lead dos seus anúncios e transforma visitantes em conversas no WhatsApp.</p></div>
      <div className="services-grid benefits-grid">{benefits.map(({ icon: Icon, title, text }, i) => <article className="service" key={title}><div className="service-top"><Icon size={25} strokeWidth={1.5} /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="projects-section section" id="para-quem"><div className="container">
      <div className="section-heading"><div><span className="eyebrow">02 / PARA QUEM É</span><h2>Uma página certa<br />para cada negócio.</h2></div><p>A estrutura muda conforme o seu público e o objetivo: vender, captar leads ou agendar atendimentos.</p></div>
      <div className="audience-grid">{audiences.map(({ icon: Icon, title, text }) => <article className="audience-card" key={title}><Icon size={24} strokeWidth={1.5} /><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>

    <section className="section container" id="portfolio">
      <div className="section-heading"><div><span className="eyebrow">03 / PORTFÓLIO</span><h2>Projetos no ar.<br />Abra e confira.</h2></div><p>Páginas reais, desenvolvidas e publicadas. Navegue e avalie a qualidade antes de fechar.</p></div>
      <div className="github-repos-grid">{projects.map(p => <article className="github-repo" key={p.name}><div className="github-repo-top"><span>{p.category}</span></div><h4>{p.name}</h4><p>{p.text}</p><div className="github-repo-links"><a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${p.name}, em nova aba`}>Ver projeto <ArrowUpRight size={16} /></a></div></article>)}</div>
    </section>

    <section className="section container process-section">
      <div className="section-heading"><div><span className="eyebrow">04 / COMO FUNCIONA</span><h2>Do briefing à página<br />no ar em dias.</h2></div><p>Processo simples, com você acompanhando cada etapa pelo WhatsApp.</p></div>
      <div className="process-grid">{[['Briefing', 'Conversa rápida sobre sua oferta, seu público e o objetivo da página.'], ['Estrutura e copy', 'Organizamos as seções e os textos pensando na jornada até o clique.'], ['Design e código', 'Desenvolvemos a página exclusiva, rápida e responsiva. Você revisa e pede ajustes.'], ['Publicação', 'Domínio, pixels e eventos configurados. Página pronta para receber tráfego.']].map(([title, text], i) => <article key={title}><span className="step-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="projects-section section" id="planos"><div className="container">
      <div className="section-heading"><div><span className="eyebrow">05 / PLANOS</span><h2>Investimento claro.<br />Sem surpresas.</h2></div><p>Preço fechado, pagamento 50% no início e 50% na entrega. Parcelamento no cartão disponível.</p></div>
      <div className="plans-grid">{plans.map(plan => <article className={`plan ${plan.featured ? 'is-featured' : ''}`} key={plan.name}>
        <span className="plan-tag">{plan.tag}</span><h3>{plan.name}</h3>
        <p className="plan-price"><small>R$</small>{plan.price}</p>
        <ul>{plan.items.map(item => <li key={item}><Check size={15} />{item}</li>)}</ul>
        <a className={`button ${plan.featured ? 'primary' : 'outline'}`} href={wa(`Olá, Pedro! Tenho interesse no plano ${plan.name} de landing page.`)} target="_blank" rel="noopener noreferrer" data-track={`whatsapp-plan-${plan.name}`}>Quero o {plan.name} <ArrowUpRight size={17} /></a>
      </article>)}</div>
    </div></section>

    <section className="about-section section" id="sobre"><div className="container about-grid">
      <div><span className="eyebrow">06 / QUEM ESTÁ POR TRÁS</span><h2>Você fala direto<br />com quem desenvolve.</h2><p className="about-intro">A PC Solutions é liderada por Pedro Crisóstomo, desenvolvedor e consultor de TI em Fortaleza.</p><p>Sem intermediários e sem repasse para terceiros. Experiência em desenvolvimento, automação, dados e atendimento ao cliente, aplicada para criar páginas que funcionam para o seu negócio.</p><a className="text-link" href={whatsapp} target="_blank" rel="noopener noreferrer">Converse diretamente comigo <ArrowUpRight size={17} /></a></div>
      <aside className="founder"><div className="founder-mark" aria-hidden="true"><img src={`${base}/pc-solutions-logo.svg`} alt="" width="190" height="142" /></div><div className="founder-details"><h3>Pedro Crisóstomo</h3><p>Fundador & Desenvolvedor</p><span>Formado em Análise e Desenvolvimento de Sistemas</span></div><div className="founder-footer"><span>Fortaleza, CE · Brasil</span><a href="https://github.com/devpedrocrisostomo" target="_blank" rel="noopener noreferrer" aria-label="GitHub de Pedro Crisóstomo, abre em nova aba"><Github size={21} /></a></div></aside>
    </div></section>

    <section className="section container faq-section" id="duvidas"><div><span className="eyebrow">DÚVIDAS FREQUENTES</span><h2>Antes de começar.</h2><p>Não encontrou sua dúvida? Chame no WhatsApp.</p></div>
      <div className="faq-list">{faq.map(([question, answer], i) => <div className="faq-item" key={question}><h3><button type="button" aria-expanded={activeFaq === i} aria-controls={`faq-answer-${i}`} onClick={() => setActiveFaq(activeFaq === i ? null : i)}>{question}{activeFaq === i ? <Minus size={20} /> : <Plus size={20} />}</button></h3><div id={`faq-answer-${i}`} hidden={activeFaq !== i}><p>{answer}</p></div></div>)}</div>
    </section>

    <section className="contact-section" id="contato"><div className="container contact-inner">
      <div><span className="eyebrow">VAGAS LIMITADAS POR MÊS</span><h2>Sua próxima venda<br />começa na página certa.</h2><p>Envie uma mensagem e receba uma proposta em até 24 horas.</p><a className="button light" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-footer">Chamar no WhatsApp <MessageCircle size={18} /></a></div>
      <a className="contact-email" href={email}>devpedrocrisostomo@gmail.com <ArrowUpRight size={20} /></a>
    </div></section>

    <footer className="container footer"><a href="#inicio" className="brand"><img className="brand-logo" src={`${base}/pc-solutions-logo.svg`} alt="" width="52" height="40" /><span className="brand-name">PC Solutions</span></a><span>© 2026 PC Solutions</span><nav className="footer-links" aria-label="Informações legais"><Link href="/privacidade">Privacidade</Link><Link href="/cookies">Cookies</Link><Link href="/seguranca">Segurança</Link><CookieNoticeTrigger /></nav><a href="#inicio">Voltar ao início ↑</a></footer>

    <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp" data-track="whatsapp-float"><MessageCircle size={26} /></a>
  </main>;
}
