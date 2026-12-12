import { useEffect, useRef } from 'react';
import './Janela.css';

// Janela modal do Reforço: serve a galeria de slides, o vídeo da resolução
// e a escolha de rede social.
//
// No protótipo isto era um <div hidden> manipulado à mão, com delegação de
// eventos global. Aqui é um componente com estado, mas as três coisas que
// o tornavam utilizável mantêm-se e não se tiram:
//   - Escape fecha;
//   - o foco entra na janela e volta a quem a abriu quando ela fecha;
//   - clicar fora fecha.
export default function Janela({ aberta, titulo, etiqueta, larga, aoFechar, children }) {
  const caixaRef = useRef(null);
  const quemAbriuRef = useRef(null);

  useEffect(() => {
    if (!aberta) return undefined;

    quemAbriuRef.current = document.activeElement;
    const aoTeclar = (e) => { if (e.key === 'Escape') aoFechar(); };
    document.addEventListener('keydown', aoTeclar);

    // O corpo deixa de rolar por trás da janela.
    const rolamentoAntes = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    caixaRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', aoTeclar);
      document.body.style.overflow = rolamentoAntes;
      // Devolve o foco a quem abriu: sem isto, quem navega por teclado
      // volta ao princípio da página a cada janela que fecha.
      if (quemAbriuRef.current instanceof HTMLElement) quemAbriuRef.current.focus();
    };
  }, [aberta, aoFechar]);

  if (!aberta) return null;

  return (
    <div
      className="rf-janela"
      role="dialog"
      aria-modal="true"
      aria-label={titulo}
      onClick={(e) => { if (e.target === e.currentTarget) aoFechar(); }}
    >
      <div
        className={`rf-janela__caixa${larga ? ' rf-janela__caixa--larga' : ''}`}
        ref={caixaRef}
        tabIndex={-1}
      >
        <div className="rf-janela__topo">
          <div>
            {etiqueta && <span className="rf-janela__etq">{etiqueta}</span>}
            <h2>{titulo}</h2>
          </div>
          <button type="button" className="rf-janela__fechar" onClick={aoFechar} aria-label="Fechar">
            ×
          </button>
        </div>
        <div className="rf-janela__corpo">{children}</div>
      </div>
    </div>
  );
}
