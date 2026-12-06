// Marca PC Pages: um "P" desenhado como uma página com o canto dobrado
// e um botão de ação dentro — a página que leva ao clique.
export function PcPagesMark({ size = 32, title }: { size?: number; title?: string }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
    <rect width="32" height="32" rx="8" fill="#1F3BE0" />
    <path d="M9 6.5h9.2L23.5 11.8V18a2.5 2.5 0 0 1-2.5 2.5h-7.5v5H9z" fill="#fff" />
    <path d="M18.2 6.5v3.8a1.5 1.5 0 0 0 1.5 1.5h3.8z" fill="#AEBBFF" />
    <rect x="13.5" y="14.2" width="6.5" height="2.6" rx="1.3" fill="#F2B630" />
  </svg>;
}

export function PcPagesLogo({ size = 30 }: { size?: number }) {
  return <span className="pcp-logo"><PcPagesMark size={size} /><span>PC Pages</span></span>;
}
