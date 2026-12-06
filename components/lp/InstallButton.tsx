'use client';

import { useEffect, useState } from 'react';

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };

/** Botão "Instalar app". Aparece só onde dá para instalar; no iPhone mostra o caminho manual. */
export function InstallButton() {
  const [evt, setEvt] = useState<InstallEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) { setInstalled(true); return; }
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    const onPrompt = (e: Event) => { e.preventDefault(); setEvt(e as InstallEvent); };
    const onInstalled = () => { setInstalled(true); setEvt(null); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => { window.removeEventListener('beforeinstallprompt', onPrompt); window.removeEventListener('appinstalled', onInstalled); };
  }, []);

  if (installed || (!evt && !ios)) return null;

  const install = async () => {
    if (!evt) { setHint((v) => !v); return; }
    await evt.prompt();
    await evt.userChoice.catch(() => undefined);
    setEvt(null);
  };

  return (
    <span className="install">
      <button type="button" onClick={install} aria-expanded={evt ? undefined : hint}>Instalar o app</button>
      {hint && <span className="install-hint" role="status">No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.</span>}
    </span>
  );
}
