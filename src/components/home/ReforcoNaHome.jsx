import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './ReforcoNaHome.css';
import { TUTORES } from '../../config/reforco';

// As peças do Reforço Universitário na página inicial.
//
// A inicial não é a página do Reforço: os anúncios apontam directamente
// para /reforco-universitario, e quem chega aqui vem de uma pesquisa, da
// edição de 2026 ou do passa-palavra. Estas três secções servem para
// essa pessoa perceber o que está a abrir e ir ver — não para fechar a
// inscrição aqui.
//
// O texto é o do protótipo, sem alterações.

const RAZOES = [
  {
    titulo: 'Tutores que já fizeram estas cadeiras',
    texto: 'Estudantes mais avançados ou colaboradores com experiência de ensino, que conhecem a cadeira, o estilo das provas e o ritmo de um 1.º ano.',
  },
  {
    titulo: 'Turmas pequenas',
    texto: 'Formadas à medida das inscrições: arrancam com 1 a 3 estudantes e, aos 10 ou 15, abre-se outra turma.',
  },
  {
    titulo: 'Na véspera dos exames',
    texto: 'Três semanas de revisão intensiva, com três aulas por semana às 21h, antes do 1.º semestre terminar.',
  },
  {
    titulo: 'Comunidade no WhatsApp',
    texto: 'Grupo da tua área, para continuar entre aulas.',
  },
];

export function PorqueReforcoHome() {
  return (
    <section className="rh-sec">
      <div className="container rh-duas">
        <div className="rh-cabeca">
          <span className="rh-etq">Porquê</span>
          <h2>Porquê o Reforço Universitário</h2>
          <p className="rh-apoio">
            Chegar ao exame preparado faz toda a diferença. O reforço acontece
            quando mais precisas: nas semanas antes das avaliações do 1.º semestre.
          </p>
        </div>
        <div className="rh-vistos">
          {RAZOES.map((r) => (
            <div className="rh-visto" key={r.titulo}>
              <i aria-hidden="true">✓</i>
              <div>
                <h3>{r.titulo}</h3>
                <p className="rh-apoio">{r.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TutoresHome() {
  // Um tutor sem cadeira não entra: o nome sozinho não diz nada a quem
  // está a escolher onde se inscrever.
  const comCadeira = TUTORES.filter((t) => t.cadeira && t.foto);

  return (
    <section className="rh-sec rh-sec--cinza">
      <div className="container">
        <div className="rh-cabeca rh-cabeca--larga">
          <span className="rh-etq">Quem dá as aulas</span>
          <h2>Os tutores do Reforço</h2>
          <p className="rh-apoio">
            Estudantes mais avançados ou colaboradores com experiência de ensino,
            que conhecem a cadeira e o tipo de provas que vais ter. São escolhidos
            pela MUKANDA PREPA e formados por nós antes do arranque.
          </p>
        </div>

        <div className="rh-tutores">
          {comCadeira.map((t) => (
            <figure className="rh-tutor" key={t.nome}>
              <img
                src={t.foto}
                width="600"
                height="600"
                loading="lazy"
                decoding="async"
                alt={`Retrato de ${t.nome}`}
              />
              <figcaption>
                <b>{t.nome}</b>
                <span className="rh-tutor__cadeira">{t.cadeira}</span>
                <span className="rh-tutor__quem">{t.quem}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="rh-depois">
          {/* Para a secção das cadeiras, onde está cada tutor — e não para o
              topo da página, que obrigava a procurar. */}
          <Link to="/reforco-universitario#cadeiras" className="btn btn-outline">
            Ver todas as cadeiras e tutores
          </Link>
        </p>
        <p className="rh-mini">
          As aulas são online: o teu tutor é o da cadeira, não o da tua
          universidade. O corpo de tutores continua a crescer até ao arranque.
        </p>
      </div>
    </section>
  );
}

// 10 de Janeiro de 2027, 21h de Angola (UTC+1).
const PRIMEIRA_AULA = new Date('2027-01-10T21:00:00+01:00');

export function ContagemHome() {
  const [agora, setAgora] = useState(() => Date.now());

  // De minuto a minuto. De segundo a segundo só daria um número a mexer
  // no fundo da página, e um render por segundo em toda a gente.
  useEffect(() => {
    const t = setInterval(() => setAgora(Date.now()), 60000);
    return () => clearInterval(t);
  }, []);

  const falta = PRIMEIRA_AULA.getTime() - agora;
  const minutos = Math.max(0, Math.floor(falta / 60000));
  const pecas = [
    { n: Math.floor(minutos / 1440), rot: 'dias' },
    { n: Math.floor((minutos % 1440) / 60), rot: 'horas' },
    { n: minutos % 60, rot: 'minutos' },
  ];

  return (
    <section className="rh-remate">
      <div className="container rh-remate__inner">
        <div>
          <h2>As aulas começam a 10 de Janeiro</h2>
          <p className="rh-apoio">
            7.000 Kz por cadeira. Pagas apenas as cadeiras em que te inscreves.
          </p>
        </div>

        {falta > 0 ? (
          <div className="rh-conta">
            {pecas.map((p) => (
              <div className="rh-conta__peca" key={p.rot}>
                <strong>{p.n}</strong>
                <span>{p.rot}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="rh-conta__ja">
            A edição 2027 está a decorrer e as inscrições continuam abertas.
          </p>
        )}

        <Link to="/inscricao" className="btn btn-primary">Inscrever-me</Link>
      </div>
    </section>
  );
}
