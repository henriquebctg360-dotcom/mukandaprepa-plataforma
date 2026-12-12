import { Link } from 'react-router-dom';
import './TermosReforco.css';
import TextoRico, { TextoLinha } from '../components/TextoRico';
import { VERSAO, PONTOS_CHAVE, AVISO, SECCOES } from '../config/termosReforco';

// Termos e Política de Privacidade do Reforço Universitário.
//
// O texto vive em config/termosReforco.js e não se altera aqui. Esta
// página só o apresenta: o índice, a numeração e as tabelas saem dos
// dados, para não haver um número escrito à mão que deixe de bater certo.

function Tabela({ cabecalho, linhas }) {
  return (
    <div className="tr-tabela-env">
      <table className="tr-tabela">
        <thead>
          <tr>{cabecalho.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {linhas.map((l) => (
            <tr key={l.join('|')}>
              {l.map((c, j) => (
                j === 0
                  ? <th key={c} scope="row">{c}</th>
                  : <td key={c}><TextoLinha texto={c} /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function TermosReforco() {
  return (
    <>
      <div className="container">
        <nav className="rf-migalhas" aria-label="Caminho">
          <Link to="/">Início</Link> › Termos e Privacidade
        </nav>
      </div>

      <section className="tr-topo">
        <div className="container">
          <span className="rf-etq">Documentos</span>
          <h1>Termos e Política de Privacidade</h1>
          <p className="tr-entrada">
            O que combinamos contigo quando te inscreves no Reforço
            Universitário, e o que fazemos com os teus dados.
          </p>
          <p className="tr-versao"><TextoLinha texto={VERSAO} /></p>
        </div>
      </section>

      <section className="rf-sec rf-sec--cinza">
        <div className="container tr-medida">

          <ul className="tr-chaves">
            {PONTOS_CHAVE.map((p) => <li key={p}>{p}</li>)}
          </ul>

          <div className="tr-aviso">
            <b>{AVISO.titulo}</b>
            {AVISO.corpo.map((p) => <TextoRico key={p} texto={p} />)}
          </div>

          <nav className="tr-indice" aria-label="Índice">
            <b>Índice</b>
            <ol>
              {SECCOES.map((s) => (
                <li key={s.n}>
                  <a href={`#ponto-${s.n}`}>{s.n}. {s.titulo}</a>
                </li>
              ))}
            </ol>
          </nav>

          <h2 className="tr-parte">A · Termos de Utilização</h2>

          {SECCOES.map((s) => (
            <div key={s.n}>
              <section className="tr-ponto" id={`ponto-${s.n}`}>
                <h3>{s.n}. {s.titulo}</h3>
                {s.blocos.map((b, i) => (
                  typeof b === 'string'
                    ? <TextoRico key={i} texto={b} />
                    : <Tabela key={i} cabecalho={b.cabecalho} linhas={b.linhas} />
                ))}
              </section>
              {/* O título da Parte B aparece DEPOIS do ponto 12. */}
              {s.parteSeguinte && <h2 className="tr-parte">{s.parteSeguinte}</h2>}
            </div>
          ))}

          <p className="tr-fim">
            <Link to="/inscricao" className="btn btn-primary">Voltar à inscrição</Link>
          </p>

        </div>
      </section>
    </>
  );
}
