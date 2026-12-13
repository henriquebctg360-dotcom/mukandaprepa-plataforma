import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { whatsappCom, MENSAGEM_WHATSAPP_HERO } from '../config/contactos';
import './BotaoWhatsApp.css';

// O botão de WhatsApp que acompanha o scroll, em todas as páginas.
//
// Veio do protótipo, com as medidas lidas lá: 56 px de lado, o verde da
// marca (#147A3D, não o verde do WhatsApp), 18 px de cada bordo e a sombra
// a 22 de desfoque.
//
// O z-index é 90, abaixo dos 100 da barra de navegação. Não se chocam — um
// vive em cima e o outro em baixo —, mas no telemóvel o menu abre num painel
// que desce pelo ecrã, e é esse que tem de passar à frente.
//
// A MENSAGEM é a do site inteiro, e não a do Reforço que o protótipo usava:
// este botão aparece também na Missão, na Equipa e nas Notícias, e chegar ao
// WhatsApp a perguntar pelo Reforço a partir da página da equipa não faria
// sentido nenhum.
export default function BotaoWhatsApp() {
  const botao = useRef(null);
  const { pathname } = useLocation();

  // Esconde-se quando já há outra maneira de falar connosco no ecrã: outro
  // link de WhatsApp, ou o rodapé, que tem o contacto todo. Dois botões para
  // a mesma coisa ao mesmo tempo é um a dizer que o outro não chegou.
  //
  // O protótipo conta +1/-1 por cada entrada e saída. Aqui é um Set dos que
  // estão à vista: a conta não se desacerta se o observador disparar duas
  // vezes pelo mesmo elemento, o que acontece quando a rota muda por baixo.
  useEffect(() => {
    const alvo = botao.current;
    if (!alvo || !('IntersectionObserver' in window)) return undefined;

    let obs = null;

    // A rota acabou de mudar e o React ainda pode não ter desenhado a página
    // nova. Sem este adiamento, o observador apanharia os links da página
    // anterior.
    const temporizador = setTimeout(() => {
      const outros = document.querySelectorAll('a[href*="wa.me"]:not(.wa-flutua), footer');
      if (!outros.length) return;

      const aVista = new Set();
      obs = new IntersectionObserver(
        (entradas) => {
          entradas.forEach((e) => {
            if (e.isIntersecting) aVista.add(e.target);
            else aVista.delete(e.target);
          });
          alvo.classList.toggle('wa-flutua--oculto', aVista.size > 0);
        },
        { threshold: 0.2 },
      );
      outros.forEach((o) => obs.observe(o));
    }, 120);

    return () => {
      clearTimeout(temporizador);
      if (obs) obs.disconnect();
      // Sem isto, sair de uma página com o botão escondido deixava-o
      // escondido na seguinte até algo voltar a entrar no ecrã.
      alvo.classList.remove('wa-flutua--oculto');
    };
  }, [pathname]);

  return (
    <a
      ref={botao}
      className="wa-flutua"
      href={whatsappCom(MENSAGEM_WHATSAPP_HERO)}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar connosco no WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.1-.2 0-.4.1-.5l.5-.6c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.8-.6 3a9.4 9.4 0 0 0 4.5 4.8c1.4.6 2.5.7 3.3.4.5-.2 1.2-.8 1.4-1.4.1-.3.1-.6 0-.7l-.3-.2Z" />
      </svg>
    </a>
  );
}
