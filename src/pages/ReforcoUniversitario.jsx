import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './ReforcoUniversitario.css';
import Janela from '../components/reforco/Janela';
import GaleriaSlides from '../components/reforco/GaleriaSlides';
import {
  OFERTA, DESTAQUE, UNIVERSIDADES, REDES, RESOLUCOES,
  EXERCICIOS, PASSOS, PERGUNTAS, achatar,
} from '../config/reforco';
import { whatsappCom } from '../config/contactos';

const WA_SABER_MAIS = 'Olá, quero saber mais sobre o Reforço Universitário';
const WA_OUTRA_CADEIRA = 'Olá, quero saber se vão abrir outra cadeira';
const WA_OUTRA_UNI = 'Olá, estudo noutra universidade e quero saber do Reforço';

function IconeLugar() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="rf-uni__icone">
      <path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

// A ordem das secções não é a de origem: foi mudada depois de medir onde é
// que cada facto aparecia no telemóvel. A data e o preço estavam no ecrã
// 10,6 de 11,3, dentro de uma pergunta fechada — agora estão no primeiro.
export default function ReforcoUniversitario() {
  const [busca, setBusca] = useState('');
  const [janela, setJanela] = useState(null);

  const encontradas = useMemo(() => {
    const q = achatar(busca.trim());
    return q ? OFERTA.filter((c) => achatar(c.nome).includes(q)) : OFERTA;
  }, [busca]);

  // A frase conta as cadeiras e quantas já têm tutor. É o código que a
  // escreve, para nunca dizer um número que deixou de ser verdade.
  const comTutor = OFERTA.filter((c) => c.tutores.length).length;
  const fraseOferta = comTutor === OFERTA.length
    ? `São ${OFERTA.length} cadeiras nesta edição, todas com tutor.`
    : `São ${OFERTA.length} cadeiras nesta edição. ${comTutor} já têm tutor; nas outras estamos a fechar o nome.`;

  const destaque = DESTAQUE.map((n) => OFERTA.find((c) => c.nome === n)).filter(Boolean);

  // A busca só faz sentido enquanto houver cadeiras que não cabem nos
  // cartões. Desde 13/12/2026 são três, todas em cartão, e pedir a alguém
  // que escreva o nome de uma cadeira que tem debaixo dos olhos é fazer
  // parecer que há mais atrás dela. Quando entrar a quarta, volta sozinha.
  const haCadeirasForaDosCartoes = OFERTA.length > destaque.length;
  const fechar = () => setJanela(null);

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="rf-hero">
        <div className="container rf-hero__inner">
          <div>
            <span className="rf-selo">
              <span className="rf-selo__ponto" aria-hidden="true" />
              Edição 2027 · inscrições abertas
            </span>
            <h1>Reforço Universitário</h1>
            <p className="rf-entrada">
              Três semanas de revisão intensiva nas <b>cadeiras do 1.º ano</b>,
              antes dos exames do 1.º semestre. Online, no Google Meet, em
              grupo até 10 estudantes.
            </p>
            {/* A faixa do topo diz a data e o preço, mas desaparece ao
                primeiro gesto e nunca mais volta. */}
            <p className="rf-factos">
              <b>Começa a 10 de Janeiro</b>
              <span className="rf-factos__sep" aria-hidden="true">·</span>
              <b>7.000 Kz por cadeira</b>
            </p>
            <div className="rf-botoes">
              <Link to="/inscricao" className="btn btn-primary">Inscrever-me</Link>
              <a
                className="btn btn-outline"
                href={whatsappCom(WA_SABER_MAIS)}
                target="_blank"
                rel="noreferrer"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
          <picture>
            <source media="(max-width: 700px)" srcSet="/reforco-banner-telemovel.webp" width="760" height="950" />
            <img
              className="rf-hero__banner"
              src="/reforco-banner.webp"
              width="1200"
              height="900"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              alt="Reforço Universitário, edição 2027: aulas online no Google Meet, três semanas com três aulas por semana, turmas pequenas. 7.000 Kz por cadeira. As aulas começam a 10 de Janeiro de 2027, às 21h de Angola."
            />
          </picture>
        </div>
      </section>

      {/* ── As cadeiras ───────────────────────────────────────────────── */}
      <section className="rf-sec" id="cadeiras">
        <div className="container">
          <div className="rf-cabeca">
            <span className="rf-etq">Cadeiras</span>
            <h2>As cadeiras desta edição</h2>
            <p className="rf-apoio">
              {fraseOferta} Cada inscrição é para <b>uma</b> cadeira — podes
              inscrever-te em mais do que uma.
            </p>
          </div>

          {/* O cartão é um botão: abre a ficha de quem dá a cadeira. A
              credencial do tutor não cabe aqui sem desalinhar os quatro
              cartões — é por isso que vai para a janela. */}
          <div className="rf-destaque">
            {destaque.map((c) => (
              <button
                type="button"
                className="rf-cadeira"
                key={c.nome}
                onClick={() => setJanela({ tipo: 'cadeira', nome: c.nome })}
              >
                <b>{c.nome}</b>
                {c.tutores.length > 0 ? (
                  <span className="rf-cadeira__quem">{c.tutores[0].nome}</span>
                ) : (
                  <span className="rf-cadeira__quem por-anunciar">tutor a anunciar</span>
                )}
                <span className="rf-cadeira__ver">Ver quem dá →</span>
              </button>
            ))}
          </div>

          {/* Sem busca, o convite para pedir outra cadeira não pode
              desaparecer com ela: é por aqui que sabemos quais abrir a
              seguir, e com seis cadeiras de fora conta mais do que contava. */}
          {!haCadeirasForaDosCartoes && (
            <p className="rf-apoio rf-busca__vazia">
              Não vês a tua cadeira?{' '}
              <a href={whatsappCom(WA_OUTRA_CADEIRA)} target="_blank" rel="noreferrer">
                Diz-nos qual é no WhatsApp
              </a>{' '}
              — é assim que decidimos as que abrem a seguir.
            </p>
          )}

          {/* A lista começa vazia. Todas de uma vez são uma parede que
              ninguém lê; quem procura uma cadeira escreve o nome dela. */}
          {haCadeirasForaDosCartoes && (
          <div className="rf-busca">
            <label htmlFor="busca-cadeira">Procura a tua cadeira</label>
            <input
              type="search"
              id="busca-cadeira"
              placeholder="Por exemplo: cálculo"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              autoComplete="off"
              spellCheck="false"
            />

            {busca.trim() === '' && (
              <p className="rf-apoio rf-peq">
                São {OFERTA.length} cadeiras nesta edição. Escreve o nome para
                veres quem a dá.
              </p>
            )}

            {busca.trim() !== '' && encontradas.length > 0 && (
              <ul className="rf-lista" aria-live="polite">
                {encontradas.map((c) => (
                  <li key={c.nome}>
                    <button type="button" onClick={() => setJanela({ tipo: 'cadeira', nome: c.nome })}>
                      <b>{c.nome}</b>
                      <span className={c.tutores.length ? '' : 'por-anunciar'}>
                        {c.tutores.length ? c.tutores[0].nome : 'tutor a anunciar'}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {busca.trim() !== '' && encontradas.length === 0 && (
              <p className="rf-apoio" aria-live="polite">
                Não temos essa cadeira nesta edição.{' '}
                <a href={whatsappCom(WA_OUTRA_CADEIRA)} target="_blank" rel="noreferrer">
                  Diz-nos qual é no WhatsApp
                </a>{' '}
                — é assim que decidimos as que abrem a seguir.
              </p>
            )}
          </div>
          )}
        </div>
      </section>

      {/* ── As universidades ──────────────────────────────────────────── */}
      <section className="rf-sec rf-sec--cinza">
        <div className="container">
          <div className="rf-cabeca">
            <span className="rf-etq">Onde abre</span>
            <h2>As universidades desta edição</h2>
            <p className="rf-apoio">O Reforço Universitário abre nestas universidades de Luanda.</p>
          </div>
          <div className="rf-unis">
            {UNIVERSIDADES.map((u) => (
              <div className="rf-uni" key={u.sigla}>
                <span className="rf-uni__selo">{u.sigla}</span>
                <div>
                  <b>{u.sigla}</b>
                  <span className="rf-uni__nome">{u.nome}</span>
                  <span className="rf-uni__pe"><IconeLugar />Luanda</span>
                </div>
              </div>
            ))}
            <div className="rf-uni rf-uni--outras">
              <span className="rf-uni__selo">+</span>
              <div>
                <b>E outras</b>
                <span className="rf-uni__nome">Estudas noutra universidade de Luanda? Fala connosco.</span>
                <a className="rf-uni__pe rf-uni__pe--link" href={whatsappCom(WA_OUTRA_UNI)} target="_blank" rel="noreferrer">
                  Perguntar no WhatsApp →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── A prova ───────────────────────────────────────────────────── */}
      <section className="rf-sec">
        <div className="container">
          <div className="rf-cabeca">
            <span className="rf-etq">A prova</span>
            <h2>Exercícios resolvidos pela nossa equipa</h2>
            <p className="rf-apoio">
              O mesmo que fazemos nas aulas: o enunciado, os passos e a
              resposta, sem saltar nenhum.
            </p>
          </div>

          <div className="rf-exercicios">
            {EXERCICIOS.map((e) => {
              const abrir = () =>
                setJanela(e.tipo === 'video' ? { tipo: 'video' } : { tipo: 'slides', chave: e.resolucao });
              return (
                <article className="rf-exe" key={e.capa}>
                  <button type="button" className="rf-exe__capa" onClick={abrir} aria-label={`Ver a resolução de ${e.cadeira} · ${e.assunto}`}>
                    <img src={e.capa} width="760" height="950" loading="lazy" decoding="async" alt={e.capaAlt} />
                  </button>
                  <span className="rf-etiqueta">{e.etiqueta}</span>
                  <h3>Exercício resolvido</h3>
                  <p className="rf-apoio rf-peq">Cadeira <b>{e.cadeira}</b> · {e.assunto}</p>
                  <p className="rf-apoio rf-peq">{e.descricao} Resolvido por <b>{e.quem}</b>.</p>
                  <button type="button" className="rf-exe__link" onClick={abrir}>
                    {e.tipo === 'video' ? 'Ver o vídeo da resolução →' : 'Ver a resolução →'}
                  </button>
                  {e.data && <p className="rf-mini">{e.data}</p>}
                </article>
              );
            })}
          </div>

          <p className="rf-depois">
            <button type="button" className="btn btn-outline" onClick={() => setJanela({ tipo: 'redes' })}>
              Ver mais exercícios resolvidos
            </button>
          </p>
        </div>
      </section>

      {/* ── O vídeo ───────────────────────────────────────────────────── */}
      <section className="rf-sec rf-sec--cinza">
        <div className="container">
          <div className="rf-cabeca">
            <span className="rf-etq">Vê como explicamos</span>
            <h2>Como funciona o Reforço</h2>
            <p className="rf-apoio">Um vídeo curto a explicar o que acontece nas três semanas de reforço.</p>
          </div>
          <video
            className="rf-video"
            controls
            preload="metadata"
            poster="/reforco-video-1-capa.webp"
            width="1280"
            height="720"
            aria-label="Como funciona o Reforço Universitário, pouco mais de um minuto"
          >
            <source src="/videos/reforco-como-funciona.mp4" type="video/mp4" />
            O teu navegador não mostra vídeo.{' '}
            <a href="/videos/reforco-como-funciona.mp4">Descarregar o vídeo</a>.
          </video>
        </div>
      </section>

      {/* ── Professor particular ou Reforço ───────────────────────────── */}
      {/* O banner como a direcção o fez, sem título nem texto à volta. A
          imagem é uma ligação porque tem um botão desenhado lá dentro. */}
      <section className="rf-sec">
        <div className="container">
          <Link className="rf-comparacao" to="/inscricao">
            <img
              src="/reforco-comparacao.webp"
              width="1200"
              height="630"
              loading="lazy"
              decoding="async"
              alt="Professor particular ou Reforço? O professor particular paga-se por hora ou por mês, nem sempre conhece a tua faculdade, há deslocação até casa ou ao centro, estudas sozinho e o material depende do professor. O Reforço Universitário custa 7.000 Kz por cadeira durante três semanas, com tutores que já fizeram a cadeira, online no Google Meet, em grupo de até 10 estudantes, com exames resolvidos passo a passo. Começa a 10 de Janeiro, inscrições abertas."
            />
          </Link>
        </div>
      </section>

      {/* ── Os 4 passos ───────────────────────────────────────────────── */}
      <section className="rf-sec rf-sec--cinza">
        <div className="container">
          <div className="rf-cabeca">
            <span className="rf-etq">Como funciona</span>
            <h2>Da inscrição à primeira aula, em 4 passos</h2>
          </div>
          <div className="rf-passos">
            {PASSOS.map((p) => (
              <div className="rf-passo" key={p.n}>
                <span className="rf-passo__n">{p.n}</span>
                <h3>{p.titulo}</h3>
                <p className="rf-apoio rf-peq">
                  {p.texto}
                  {p.ligacao && <> <Link to={p.ligacao.para}>{p.ligacao.texto}</Link>{p.fim}</>}
                </p>
              </div>
            ))}
          </div>
          <p className="rf-depois rf-depois--esquerda">
            <Link to="/inscricao" className="btn btn-primary">Começar a inscrição</Link>
          </p>
        </div>
      </section>

      {/* ── Perguntas frequentes ──────────────────────────────────────── */}
      <section className="rf-sec">
        <div className="container rf-faq">
          <div className="rf-cabeca">
            <span className="rf-etq">Perguntas frequentes</span>
            <h2>Tens dúvidas? Começa por aqui</h2>
            <p className="rf-apoio">As perguntas que mais recebemos sobre o Reforço Universitário.</p>
          </div>
          <div>
            {PERGUNTAS.map((p) => (
              <details className="rf-pergunta" key={p.pergunta} open={p.aberta}>
                <summary>{p.pergunta}</summary>
                <div className="rf-apoio">
                  {p.resposta.map((r) => <p key={r}>{r}</p>)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Remate ────────────────────────────────────────────────────── */}
      <section className="rf-remate">
        <div className="container rf-remate__inner">
          <h2>Pronto para começar?</h2>
          <Link to="/inscricao" className="btn btn-primary">Inscrever-me</Link>
        </div>
      </section>

      {/* ── As janelas ────────────────────────────────────────────────── */}
      <Janela
        aberta={janela?.tipo === 'slides'}
        larga
        etiqueta={janela?.tipo === 'slides' ? RESOLUCOES[janela.chave].desafio : ''}
        titulo={janela?.tipo === 'slides'
          ? `${RESOLUCOES[janela.chave].cadeira} · ${RESOLUCOES[janela.chave].assunto}`
          : ''}
        aoFechar={fechar}
      >
        {janela?.tipo === 'slides' && (
          <GaleriaSlides chave={janela.chave} resolucao={RESOLUCOES[janela.chave]} />
        )}
      </Janela>

      <Janela
        aberta={janela?.tipo === 'video'}
        larga
        etiqueta="Desafio n.º 1 · Análise Matemática I"
        titulo="Exercício resolvido"
        aoFechar={fechar}
      >
        <p className="rf-apoio">O tutor <b>Henrique Catraio</b> resolve o desafio passo a passo.</p>
        <video
          className="rf-video"
          controls
          autoPlay
          preload="metadata"
          poster="/reforco-video-3-capa.webp"
          width="1280"
          height="720"
          aria-label="Resolução do desafio n.º 1 de Análise Matemática I"
        >
          <source src="/videos/reforco-desafio-1-resolvido.mp4" type="video/mp4" />
          O teu navegador não mostra vídeo.{' '}
          <a href="/videos/reforco-desafio-1-resolvido.mp4">Descarregar o vídeo</a>.
        </video>
      </Janela>

      {/* Quem dá a cadeira: o retrato, o nome e a credencial. */}
      <Janela
        aberta={janela?.tipo === 'cadeira'}
        etiqueta="Cadeira"
        titulo={janela?.tipo === 'cadeira' ? janela.nome : ''}
        aoFechar={fechar}
      >
        {janela?.tipo === 'cadeira' && (() => {
          const c = OFERTA.find((x) => x.nome === janela.nome);
          return (
            <>
              <p className="rf-apoio">
                {c.tutores.length ? 'Quem dá esta cadeira:' : 'Ainda estamos a fechar o nome de quem dá esta cadeira.'}
              </p>
              {c.tutores.length > 0 && (
                <div className="rf-tutores">
                  {c.tutores.map((t) => (
                    <figure className="rf-tutor" key={t.nome}>
                      <img
                        src={t.foto}
                        width="600"
                        height="600"
                        loading="eager"
                        decoding="async"
                        alt={`Retrato de ${t.nome}`}
                      />
                      <figcaption>
                        <b>{t.nome}</b>
                        <span className="rf-tutor__cadeira">{t.cadeira}</span>
                        <span className="rf-tutor__quem">{t.quem}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
              <p className="rf-mini">
                As aulas são online, em Google Meet, em turmas pequenas.
                7.000 Kz por cadeira.
              </p>
              <div className="rf-janela__accoes">
                <Link to="/inscricao" className="btn btn-primary" onClick={fechar}>
                  Inscrever-me nesta cadeira
                </Link>
                <a
                  className="btn btn-outline"
                  href={whatsappCom(`Olá, quero saber mais sobre o Reforço em ${janela.nome}`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Perguntar no WhatsApp
                </a>
              </div>
            </>
          );
        })()}
      </Janela>

      <Janela
        aberta={janela?.tipo === 'redes'}
        titulo="Onde queres ver?"
        etiqueta="Mais exercícios resolvidos"
        aoFechar={fechar}
      >
        <p className="rf-apoio">
          Publicamos as resoluções nestas quatro redes. Escolhe a que usas.
        </p>
        <div className="rf-redes">
          {REDES.map((r) => (
            <a key={r.nome} className="btn btn-outline" href={r.url} target="_blank" rel="noreferrer">
              {r.nome}
            </a>
          ))}
        </div>
      </Janela>
    </>
  );
}
