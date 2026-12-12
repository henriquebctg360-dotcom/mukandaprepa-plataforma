import { useState } from 'react';
import { Link } from 'react-router-dom';
import './NovidadesHome.css';
import { TextoLinha } from '../TextoRico';
import { NOTICIAS_HOME } from '../../config/noticias';
import { DEPOIMENTOS } from '../../config/depoimentos';
import { ESTATISTICAS } from '../../config/estatisticas';
import { slug } from '../../config/conteudos';

// As novidades e os testemunhos, na forma do protótipo.
//
// Substituíram as versões anteriores destas duas secções. O que mudou:
// as novidades passaram a ter o cartaz de cada notícia e a mostrar uma
// de cada estado, e os testemunhos passaram a dois cartões grandes com
// a frase que interessa realçada, em vez de uma fila de citações curtas.

// ── Novidades ──────────────────────────────────────────────────────────
export function NovidadesHome() {
  return (
    <section className="nh-sec">
      <div className="container">
        <div className="nh-cabeca">
          <span className="nh-etq">Notícias</span>
          <h2>Novidades da MUKANDA PREPA</h2>
        </div>

        <div className="nh-cartoes">
          {NOTICIAS_HOME.map((n, i) => (
            <Link
              className={`nh-cartao${i === 0 ? ' nh-cartao--agora' : ''}`}
              to={`/noticias/noticia-${slug(n.titulo)}`}
              key={n.titulo}
            >
              <img
                className="nh-foto"
                src={n.imagem}
                width="1200"
                height="630"
                loading="lazy"
                decoding="async"
                alt={`Cartaz da notícia: ${n.titulo}`}
              />
              <span className={`nh-etiqueta${n.estado === 'Agora' ? ' nh-etiqueta--agora' : ''}`}>
                {n.estado}
              </span>
              <h3>{n.titulo}</h3>
              <p className="nh-apoio">{n.resumo}</p>
              <p className="nh-mini"><TextoLinha texto={n.dataHome || n.data} /></p>
            </Link>
          ))}
        </div>

        <p className="nh-depois">
          <Link to="/noticias">Ver todas as notícias →</Link>
        </p>
      </div>
    </section>
  );
}

// ── Testemunhos ────────────────────────────────────────────────────────
// Dois de cada vez, e o botão roda o par. São quatro: numa grelha de
// quatro, os dois de baixo ficam por ler; numa fila de citações curtas,
// nenhum deles diz o que foi feito.
const POR_ECRA = 2;

// O que o estudante disse não se altera. Isto só põe em relevo o pedaço
// que responde à pergunta de quem está a ler — e, quando a frase não
// aparece tal e qual no texto, não realça nada em vez de adivinhar.
const REALCE = {
  'Luisa Lando Soares': 'ajudaram a esclarecer totalmente as minhas dúvidas',
  'Miguane Lando Soares': 'foram as explicações',
  'Goureth Simão Costa': 'Gostei muito da dinâmica',
  'João Domingos Bamby': 'Muito realista e prática.',
};

function Citacao({ texto, realce }) {
  const i = realce ? texto.indexOf(realce) : -1;
  if (i < 0) return <>«{texto}»</>;
  return (
    <>
      «{texto.slice(0, i)}
      <mark>{realce}</mark>
      {texto.slice(i + realce.length)}»
    </>
  );
}

export function TestemunhosHome() {
  const [desde, setDesde] = useState(0);
  const mostra = Array.from({ length: Math.min(POR_ECRA, DEPOIMENTOS.length) },
    (_, k) => DEPOIMENTOS[(desde + k) % DEPOIMENTOS.length]);

  const registados = ESTATISTICAS.find((e) => e.chave === 'estudantes')?.valor;

  return (
    <section className="nh-sec nh-sec--cinza">
      <div className="container">
        <div className="nh-cabeca">
          <span className="nh-etq">Testemunhos</span>
          <h2>O que dizem os estudantes</h2>
          <p className="nh-apoio">
            Da edição gratuita de 2026, que teve {registados} contas registadas.
          </p>
        </div>

        <div className="nh-depoimentos" aria-live="polite">
          {mostra.map((d, k) => (
            <blockquote className="nh-depoimento" key={d.nome}>
              <div className="nh-dep__topo">
                {/* A inicial, não um retrato: foi decisão da direcção que
                    os depoimentos não levam fotografia. */}
                <span className={`nh-dep__inicial${k % 2 ? ' nh-dep__inicial--azul' : ''}`} aria-hidden="true">
                  {d.nome[0]}
                </span>
                <div className="nh-dep__quem">
                  <b>{d.nome.split(' ')[0]}</b>
                  <span className="nh-dep__sub">{d.provincia} · {d.area}</span>
                  <span className="nh-dep__selo">Maratonas 2026</span>
                </div>
              </div>
              <p className="nh-citacao">
                <Citacao texto={d.texto} realce={REALCE[d.nome]} />
              </p>
              <span className="nh-dep__aspas" aria-hidden="true">”</span>
            </blockquote>
          ))}
        </div>

        <div className="nh-carrossel-pe">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setDesde((n) => (n + POR_ECRA) % DEPOIMENTOS.length)}
          >
            Ver seguinte →
          </button>
          <Link to="/maratonas" className="btn btn-primary">Ver o nosso impacto</Link>
        </div>
      </div>
    </section>
  );
}
