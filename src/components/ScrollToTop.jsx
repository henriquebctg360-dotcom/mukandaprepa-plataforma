import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Repõe a posição da página ao navegar.
//
// Numa aplicação de página única o browser não recarrega nada ao mudar de
// rota: só o conteúdo é trocado, e a barra de scroll fica exactamente onde
// estava. Por isso quem clicasse num link do rodapé — já no fundo da página —
// abria a página nova a meio, sem ver o título.
//
// Três casos, tratados de forma diferente:
//  - link com âncora (#calendario): deixa o browser saltar para o elemento;
//  - botões Voltar/Avançar: o browser repõe sozinho a posição anterior, que é
//    o que a pessoa espera ao voltar atrás;
//  - navegação normal: volta ao topo.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const tipoNavegacao = useNavigationType();

  useEffect(() => {
    if (hash) {
      // As páginas são carregadas à parte: na primeira visita, o elemento
      // da âncora ainda não existe quando a rota muda. Procurava-se uma vez
      // só, não se encontrava, e a página abria no topo — foi assim que
      // "Ver todas as cadeiras e tutores" ia parar ao cimo do Reforço.
      // Agora vai-se procurando, até 3 segundos.
      const id = decodeURIComponent(hash.slice(1));
      let espera;
      let tentativas = 0;
      const procurar = () => {
        const alvo = document.getElementById(id);
        if (alvo) {
          alvo.scrollIntoView({ behavior: tentativas ? 'instant' : 'smooth', block: 'start' });
          return;
        }
        if (tentativas === 0 && tipoNavegacao !== 'POP') {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
        if (++tentativas < 60) espera = setTimeout(procurar, 50);
      };
      procurar();
      return () => clearTimeout(espera);
    }
    if (tipoNavegacao === 'POP') return;   // Voltar/Avançar
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash, tipoNavegacao]);

  return null;
}
