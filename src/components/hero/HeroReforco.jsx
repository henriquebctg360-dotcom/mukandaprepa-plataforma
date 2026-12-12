import { Link } from 'react-router-dom';
import './HeroReforco.css';

// Hero da página inicial: o Reforço Universitário 2027.
//
// Substituiu o HeroNumeros ("A fase gratuita em números"), que contava a
// edição 2026 no passado. Com o Reforço a abrir inscrições e as aulas a
// começar a 10 de Janeiro, é isso que tem de estar à entrada.
//
// Os números de 2026 não se perderam: passaram para uma secção logo a
// seguir, com o <NumerosEdicao> que já existia e não estava a ser usado.
// O HeroNumeros continua no projecto, em components/hero/.
export default function HeroReforco() {
  return (
    <section className="hero-reforco">
      <div className="container hero-reforco__inner">
        <div>
          <span className="hero-reforco__selo">
            <span className="hero-reforco__selo-ponto" aria-hidden="true" />
            Inscrições abertas · edição 2027
          </span>
          <h1>Reforço Universitário nas cadeiras do 1.º ano</h1>
          <p className="hero-reforco__entrada">
            <b>Cada cadeira difícil tem uma forma de ser vencida.</b> Aulas
            online na véspera dos exames, com tutores que já fizeram estas
            cadeiras, em turmas pequenas.
          </p>
          <p className="hero-reforco__factos">
            <b>Começa a 10 de Janeiro</b>
            <span className="hero-reforco__sep" aria-hidden="true">·</span>
            <b>7.000 Kz por cadeira</b>
          </p>
          <div className="hero-reforco__botoes">
            <Link to="/inscricao" className="btn btn-primary">Inscrever-me</Link>
            <Link to="/reforco-universitario" className="btn btn-outline">Saber mais</Link>
          </div>
        </div>

        <Link
          to="/inscricao"
          className="hero-reforco__imagem"
          aria-label="Inscrever-me no Reforço Universitário 2027"
        >
          <picture>
            <source
              media="(max-width: 760px)"
              srcSet="/reforco-destaque-inicio-telemovel.webp"
              width="1200"
              height="1200"
            />
            <img
              src="/reforco-destaque-inicio.webp"
              width="2000"
              height="1500"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              alt="Objectivo: passar na cadeira com confiança. Reforço Universitário 2027, por cadeira 7.000 Kz. Início a 10 de Janeiro, em grupo de estudantes, três semanas. Online no Google Meet."
            />
          </picture>
        </Link>
      </div>
    </section>
  );
}
