import Link from 'next/link';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import { CookieNoticeTrigger } from '@/components/CookieNotice';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { PcPagesLogo } from '@/components/PcPagesLogo';
import './lp.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--f-display' });
const body = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--f-body' });

const wa = (msg: string) => `https://wa.me/5585991376560?text=${encodeURIComponent(msg)}`;
const whatsapp = wa('Olá, Pedro! Vim pelo site e quero uma landing page.');

const included = [
  ['Design feito para a sua marca', 'Nada de template comprado. Cada página nasce do seu público, da sua oferta e do seu jeito de falar.'],
  ['Texto que leva até o clique', 'A ordem das seções responde às dúvidas do visitante antes que ele desista: o que é, por que confiar, quanto custa, como começar.'],
  ['Rápida no 4G', 'Código leve, imagens otimizadas. Página que abre rápido custa menos por clique e perde menos gente no caminho.'],
  ['Pensada primeiro para o celular', 'É de lá que vem quase todo o tráfego do Instagram. O desktop é adaptado depois, não o contrário.'],
  ['Pronta para anunciar', 'Pixel da Meta e evento de conversão no botão do WhatsApp já instalados. Você sabe qual anúncio trouxe cada conversa.'],
  ['No ar com o seu domínio', 'Publicação, domínio, metadados para o Google e prévia bonita quando o link é compartilhado.'],
];

const work = [
  { name: 'PlotTher', what: 'Site institucional com SEO e domínio próprio', url: 'https://plotther.com.br' },
  { name: 'Jr. Zezinho', what: 'Landing page de serviços com contato direto', url: 'https://devpedrocrisostomo.github.io/lpjrzezinho/' },
  { name: 'SalesMind', what: 'Página de produto para um SaaS de atendimento com IA', url: 'https://devpedrocrisostomo.github.io/salesmind/' },
];

const steps = [
  ['Conversa', 'Uns 20 minutos no WhatsApp ou em chamada para entender sua oferta e quem compra de você.'],
  ['Estrutura e texto', 'Você recebe o roteiro da página, seção por seção, para aprovar antes do design.'],
  ['Design e código', 'Primeira versão em poucos dias, com link de prévia para ver no seu celular.'],
  ['Publicação', 'Domínio, pixel e WhatsApp configurados. A página fica pronta para receber anúncios.'],
];

const plans = [
  { name: 'Essencial', price: '497', for: 'Para quem precisa sair do link na bio.', items: ['Até 5 seções', 'Você envia os textos', 'Botão de WhatsApp', 'Publicação inclusa', 'Entrega em 5 dias úteis'] },
  { name: 'Premium', price: '797', for: 'Para quem vai anunciar e quer cada clique contando.', items: ['Até 10 seções', 'Texto de vendas escrito por nós', 'Identidade visual exclusiva', 'Pixel da Meta e conversões', 'SEO e domínio', '2 rodadas de ajustes', 'Entrega em 7 dias úteis'], featured: true },
  { name: 'Premium+', price: '1.197', for: 'Para quem já anuncia e quer testar e escalar.', items: ['Tudo do Premium', 'Segunda versão para teste A/B', 'Página de obrigado rastreada', 'Integração com CRM', '30 dias de suporte'] },
];

const faq = [
  ['Quanto tempo leva?', 'De 5 a 7 dias úteis, conforme o plano, contados a partir do momento em que recebo as informações do seu negócio.'],
  ['Preciso ter os textos prontos?', 'No Essencial, sim. No Premium e no Premium+ eu escrevo a partir da nossa conversa e você aprova antes do design.'],
  ['Hospedagem e domínio estão inclusos?', 'A publicação está inclusa, numa hospedagem moderna sem mensalidade. O domínio fica registrado no seu nome, com custo anual à parte (um .com.br sai por cerca de R$40 por ano).'],
  ['Como é o pagamento?', 'Metade para começar e metade na entrega, por Pix. Também dá para parcelar no cartão.'],
  ['E se eu quiser mudar algo depois?', 'Os planos incluem rodadas de ajuste. Depois da entrega, mudanças pontuais saem com orçamento rápido pelo WhatsApp.'],
];

export default function Home() {
  return <main className={`lp ${display.variable} ${body.variable}`}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>

    <header className="top"><div className="wrap top-in">
      <a href="#inicio" className="logo" aria-label="PC Pages, início"><PcPagesLogo /></a>
      <nav aria-label="Navegação principal"><a href="#incluso">O que está incluso</a><a href="#trabalhos">Trabalhos</a><a href="#planos">Planos</a><a href="#duvidas">Dúvidas</a></nav>
      <a className="btn btn-sm" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-nav">Pedir orçamento</a>
    </div></header>

    <section className="hero" id="inicio"><div className="wrap">
      <div className="hero-copy" id="conteudo" tabIndex={-1}>
        <h1>Landing pages para quem anuncia e precisa que o clique vire cliente.</h1>
        <div className="hero-side">
          <p>Eu desenho, escrevo e publico páginas sob medida para experts, profissionais liberais e pequenos negócios. Prontas para a Meta, no ar em até 7 dias.</p>
          <div className="hero-actions">
            <a className="btn" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-hero">Conversar no WhatsApp</a>
            <a className="quiet" href="#planos">Ver planos, a partir de R$497</a>
          </div>
        </div>
      </div>

      <figure className="anatomy" aria-label="Ilustração das partes de uma landing page que converte">
        <div className="sheet">
          <div className="sheet-bar"><i /><i /><i /><span>suamarca.com.br</span></div>
          <div className="sheet-hero">
            <div><b className="ln w70 thick" /><b className="ln w50 thick" /><b className="ln w80" /><b className="ln w60" /><b className="pill" /></div>
            <div className="ph" />
          </div>
          <div className="sheet-proof"><b /><b /><b /><b /></div>
          <div className="sheet-offer"><div className="ph sm" /><div><b className="ln w40 thick" /><b className="ln w70" /><b className="ln w55" /><b className="price" /></div></div>
        </div>
        <figcaption className="notes">
          <span className="note n1"><em>Promessa</em>O que você resolve, dito em uma frase que o cliente entende de primeira.</span>
          <span className="note n2"><em>Ação</em>Um único botão, sempre visível, que abre o WhatsApp com a mensagem pronta.</span>
          <span className="note n3"><em>Prova</em>Clientes, números reais e depoimentos logo depois da promessa.</span>
          <span className="note n4"><em>Oferta</em>Preço e condições claros. Quem chega até aqui está decidindo.</span>
        </figcaption>
      </figure>
    </div></section>

    <section className="block" id="incluso"><div className="wrap split">
      <div className="split-head"><h2>O que vem em toda página</h2><p>Bonita é o mínimo. O trabalho de verdade está nas decisões que fazem o visitante continuar rolando e chamar no WhatsApp.</p></div>
      <dl className="list">{included.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
    </div></section>

    <section className="block ink" id="trabalhos"><div className="wrap">
      <div className="row-head"><h2>Trabalhos no ar</h2><p>Abra, navegue no celular, veja a velocidade. É o melhor jeito de avaliar.</p></div>
      <ul className="work">{work.map(w => <li key={w.name}><a href={w.url} target="_blank" rel="noopener noreferrer"><span className="work-name">{w.name}</span><span className="work-what">{w.what}</span><ArrowUpRight size={26} strokeWidth={1.5} aria-hidden="true" /></a></li>)}</ul>
    </div></section>

    <section className="block"><div className="wrap split">
      <div className="split-head"><h2>Como funciona</h2><p>Você acompanha tudo pelo WhatsApp e aprova cada etapa antes da próxima.</p></div>
      <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </div></section>

    <section className="block mist" id="planos"><div className="wrap">
      <div className="row-head"><h2>Planos</h2><p>Preço fechado antes de começar. Metade no início, metade na entrega.</p></div>
      <div className="plans">{plans.map(p => <article key={p.name} className={`plan${p.featured ? ' featured' : ''}`}>
        {p.featured && <span className="flag">O mais pedido</span>}
        <h3>{p.name}</h3>
        <p className="for">{p.for}</p>
        <p className="price"><span>R$</span>{p.price}</p>
        <ul>{p.items.map(i => <li key={i}><Check size={16} strokeWidth={2} aria-hidden="true" />{i}</li>)}</ul>
        <a className={`btn${p.featured ? '' : ' btn-line'}`} href={wa(`Olá, Pedro! Quero o plano ${p.name} de landing page.`)} target="_blank" rel="noopener noreferrer" data-track={`whatsapp-plan-${p.name}`}>Escolher o {p.name}</a>
      </article>)}</div>
    </div></section>

    <section className="block"><div className="wrap about">
      <div className="portrait" aria-hidden="true"><span>PC</span></div>
      <div>
        <h2>Quem faz a sua página</h2>
        <p className="about-lead">Sou Pedro Crisóstomo, desenvolvedor em Fortaleza. Você fala comigo do primeiro áudio até a página no ar, sem atendente e sem repasse para terceiros.</p>
        <p>Formado em Análise e Desenvolvimento de Sistemas, trabalho com sites, sistemas e automação para pequenas empresas. Gosto de páginas simples, rápidas e honestas, que explicam bem a oferta e deixam o cliente decidir.</p>
        <a className="quiet" href="https://github.com/devpedrocrisostomo" target="_blank" rel="noopener noreferrer">Ver meu GitHub</a>
      </div>
    </div></section>

    <section className="block" id="duvidas"><div className="wrap split">
      <div className="split-head"><h2>Dúvidas comuns</h2><p>Se a sua não estiver aqui, é só perguntar no WhatsApp.</p></div>
      <div className="faq">{faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </div></section>

    <section className="closing"><div className="wrap closing-in">
      <h2>Me conte o que você vende. Em até 24 horas você recebe a proposta.</h2>
      <a className="btn btn-light" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-footer"><MessageCircle size={20} aria-hidden="true" /> Conversar no WhatsApp</a>
    </div></section>

    <footer className="foot"><div className="wrap foot-in">
      <span className="logo"><PcPagesLogo size={26} /></span>
      <span>PC Pages é um serviço da PC Solutions. Fortaleza, CE, atendendo todo o Brasil.</span>
      <nav aria-label="Informações legais"><Link href="/privacidade">Privacidade</Link><Link href="/cookies">Cookies</Link><Link href="/seguranca">Segurança</Link><CookieNoticeTrigger /></nav>
    </div></footer>

    <a className="wa-float" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp" data-track="whatsapp-float"><MessageCircle size={26} /></a>
  </main>;
}
