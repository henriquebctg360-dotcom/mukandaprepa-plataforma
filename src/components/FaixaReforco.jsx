import { Link } from 'react-router-dom';
import './FaixaReforco.css';

// Faixa de anúncio do Reforço Universitário 2027, no topo de todas as
// páginas. Substituiu a barra de texto laranja que havia antes.
//
// Duas versões da mesma imagem: a de 1440x80 (servida a 2880x160, para ficar
// nítida em ecrã retina) e, até 760 px, a de 375x104 em duas linhas. Ambas
// saíram do mesmo modelo, em Faixa-Horizontal-Site/Modelo.
//
// O alt fica vazio de propósito: quem lê o ecrã ouve o aria-label da
// ligação, que diz o mesmo sem o repetir duas vezes.
export default function FaixaReforco() {
  return (
    <Link
      to="/reforco-universitario"
      className="faixa-reforco"
      aria-label="Inscrições abertas no Reforço Universitário 2027. Início a 10 de Janeiro, 7.000 Kz por cadeira"
    >
      <picture>
        <source
          media="(max-width: 760px)"
          srcSet="/reforco-faixa-topo-telemovel.webp"
          width="750"
          height="208"
        />
        <img
          src="/reforco-faixa-topo.webp"
          width="2880"
          height="160"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          alt=""
        />
      </picture>
    </Link>
  );
}
