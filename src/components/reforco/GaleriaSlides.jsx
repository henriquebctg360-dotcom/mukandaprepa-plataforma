import { useEffect, useState } from 'react';
import { REDES } from '../../config/reforco';

// A resolução em slides, dentro da janela.
//
// Até à versão anterior do protótipo, o botão dos cartões de carrossel só
// perguntava em que rede social se queria ver — o estudante tinha de sair
// do site para ver a resolução. Agora vê-a aqui, como já acontecia com o
// vídeo, e as redes ficam para quem quiser ver mais.
export default function GaleriaSlides({ chave, resolucao }) {
  const [agora, setAgora] = useState(1);
  const total = resolucao.slides;

  // As setas do teclado andam nos slides, como num carrossel a sério.
  useEffect(() => {
    const aoTeclar = (e) => {
      if (e.key === 'ArrowLeft') setAgora((n) => Math.max(1, n - 1));
      if (e.key === 'ArrowRight') setAgora((n) => Math.min(total, n + 1));
    };
    document.addEventListener('keydown', aoTeclar);
    return () => document.removeEventListener('keydown', aoTeclar);
  }, [total]);

  return (
    <>
      <p className="rf-slide__enunciado">{resolucao.enunciado}</p>

      <img
        className="rf-slide__img"
        src={`/reforco-resolucao-${chave}-${agora}.webp`}
        width="900"
        height="1125"
        decoding="async"
        alt={`Slide ${agora} de ${total} da resolução do ${resolucao.desafio}, de ${resolucao.cadeira}`}
      />

      <div className="rf-slide__barra">
        <div className="rf-slide__pontos">
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`rf-slide__ponto${i + 1 === agora ? ' rf-slide__ponto--agora' : ''}`}
              aria-hidden="true"
            />
          ))}
          <span className="rf-slide__conta" aria-live="polite">{agora}/{total}</span>
        </div>
        <div className="rf-slide__botoes">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setAgora((n) => Math.max(1, n - 1))}
            disabled={agora === 1}
          >
            ← Anterior
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setAgora((n) => Math.min(total, n + 1))}
            disabled={agora === total}
          >
            Seguinte →
          </button>
        </div>
      </div>

      <p className="rf-slide__pe">
        Resolvido por <b>{resolucao.tutor}</b>. Também publicamos as resoluções
        no{' '}
        {REDES.map((r, i) => (
          <span key={r.nome}>
            {i > 0 && (i === REDES.length - 1 ? ' e no ' : ', no ')}
            <a href={r.url} target="_blank" rel="noreferrer">{r.nome}</a>
          </span>
        ))}
        .
      </p>
    </>
  );
}
