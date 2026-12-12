import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Inscricao.css';
import { CONTACTO } from '../config/contactos';

// Inscrição no Reforço Universitário 2027.
//
// O IBAN e o Multicaixa Express aparecem em público, com o nome da titular.
// Foi uma escolha da direcção: sem back-office, é assim que o estudante
// paga. Está aqui dito para quem mexer nisto a seguir saber que não é
// descuido.
const PAGAMENTO = {
  iban: 'AO06 0040 0000 0517 8169 1015 0',
  ibanNota: 'Banco BAI · titular Mariana Baptista',
  express: '928 448 775',
  expressNota: 'Titular Mariana Baptista',
};

// Os dois formulários do Google. O primeiro não pede conta nenhuma; o
// segundo anexa o comprovativo, e para isso o Google pede conta Google.
const FORMULARIO_SEM_CONTA = 'https://forms.gle/Wpwri7SkHwJoHcWr9';
const FORMULARIO_COM_ANEXO = 'https://forms.gle/52LcNsgevB7XroUX8';

// 10 de Janeiro de 2027, 21h de Angola (UTC+1).
const PRIMEIRA_AULA = new Date('2027-01-10T21:00:00+01:00');

function Copiar({ valor, rotulo }) {
  const [copiado, setCopiado] = useState(false);
  const temporizador = useRef(null);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(valor);
      setCopiado(true);
      temporizador.current = setTimeout(() => setCopiado(false), 2000);
    } catch {
      // Sem permissão de área de transferência (acontece em http simples e
      // em alguns navegadores embutidos): o número está à vista e pode ser
      // seleccionado à mão, por isso não vale a pena um alerta.
    }
  }

  return (
    <button type="button" className="insc-copiar" onClick={copiar} aria-label={rotulo}>
      {copiado ? 'Copiado' : 'Copiar'}
    </button>
  );
}

// Quanto falta para a primeira aula. Acompanha o estudante enquanto ele
// percorre os dois passos.
function Contagem() {
  const [agora, setAgora] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setAgora(Date.now()), 60000);
    return () => clearInterval(t);
  }, []);

  const falta = PRIMEIRA_AULA.getTime() - agora;
  if (falta <= 0) {
    return <p className="insc-barra__conta">As aulas já começaram. As inscrições continuam abertas.</p>;
  }

  const minutos = Math.floor(falta / 60000);
  const dias = Math.floor(minutos / 1440);
  const horas = Math.floor((minutos % 1440) / 60);
  const mins = minutos % 60;

  return (
    <p className="insc-barra__conta">
      Faltam <b>{dias}</b> dias <b>{horas}</b> h <b>{mins}</b> min para a primeira aula
    </p>
  );
}

export default function Inscricao() {
  return (
    <>
      <div className="container">
        <nav className="rf-migalhas" aria-label="Caminho">
          <Link to="/">Início</Link> ›{' '}
          <Link to="/reforco-universitario">Reforço Universitário</Link> › Inscrição
        </nav>
      </div>

      <section className="insc-topo">
        <div className="container">
          <span className="rf-etq">Reforço Universitário</span>
          <h1>Inscrição</h1>
          <p className="insc-entrada">
            Pagas, preenches o formulário de inscrição e fazes-nos chegar o
            comprovativo. Nós confirmamos e mandamos o horário.
          </p>
          <video
            className="insc-video"
            controls
            preload="metadata"
            poster="/reforco-video-2-capa.webp"
            width="1280"
            height="720"
            aria-label="Como me inscrevo no Reforço Universitário, um minuto e meio"
          >
            <source src="/videos/reforco-como-me-inscrevo.mp4" type="video/mp4" />
            O teu navegador não mostra vídeo.{' '}
            <a href="/videos/reforco-como-me-inscrevo.mp4">Descarregar o vídeo</a>.
          </video>
        </div>
      </section>

      <div className="insc-barra">
        <div className="container insc-barra__inner">
          <Contagem />
          <ol className="insc-barra__passos" aria-label="Passos da inscrição">
            <li><span>1</span>Pagar</li>
            <li><span>2</span>Formulário</li>
          </ol>
        </div>
      </div>

      <section className="rf-sec rf-sec--cinza">
        <div className="container insc-passos">

          <article className="insc-passo">
            <h2><span className="insc-passo__n">1</span>Paga a cadeira</h2>
            <div className="insc-passo__corpo">
              <p className="rf-apoio">Por transferência para o nosso IBAN ou por Multicaixa Express.</p>

              <div className="insc-pagar">
                <div className="insc-pagar__valor">
                  <span>Valor a pagar</span>
                  <b>7.000 Kz</b>
                  <small>por cadeira</small>
                </div>
                <div className="insc-pagar__dados">
                  <div className="insc-dado">
                    <span className="insc-dado__rot">IBAN · MUKANDA PREPA</span>
                    <code>{PAGAMENTO.iban}</code>
                    <Copiar valor={PAGAMENTO.iban} rotulo="Copiar o IBAN" />
                    <span className="insc-dado__nota">{PAGAMENTO.ibanNota}</span>
                  </div>
                  <div className="insc-dado">
                    <span className="insc-dado__rot">Multicaixa Express</span>
                    <code>{PAGAMENTO.express}</code>
                    <Copiar valor={PAGAMENTO.express} rotulo="Copiar o número do Express" />
                    <span className="insc-dado__nota">{PAGAMENTO.expressNota}</span>
                  </div>
                </div>
              </div>

              <p className="insc-nota">
                Se possível, <b>paga a partir de uma conta do mesmo banco</b> que o
                IBAN — é assim que a transferência chega no mesmo dia.
              </p>
              <p className="insc-nota">
                <b>São 7.000 Kz por cadeira</b>, e cada inscrição leva a sua própria
                transferência. Para duas cadeiras, fazes <b>duas transferências de
                7.000 Kz</b> — não uma de 14.000.
              </p>
            </div>
          </article>

          <article className="insc-passo">
            <h2><span className="insc-passo__n">2</span>Faz a inscrição</h2>
            <div className="insc-passo__corpo">
              <p className="rf-apoio">
                Feita a transferência, preenches o formulário de inscrição — é onde
                nos deixas os teus dados e nos fazes chegar o comprovativo.
              </p>
              <p className="insc-aviso">
                <b>Cada inscrição é para uma cadeira.</b> Se queres reforço em duas
                cadeiras, fazes tudo duas vezes: duas transferências de 7.000 Kz e
                dois formulários, um para cada cadeira.
              </p>
              <p>O que te vai ser pedido, de cada vez:</p>
              <ul className="insc-lista">
                <li>
                  O <b>comprovativo da transferência</b> — o PDF do banco ou uma
                  fotografia legível, anexado no formulário ou enviado pelo WhatsApp
                </li>
                <li>Nome completo, email e número de WhatsApp</li>
                <li>Universidade, curso e <b>a cadeira</b> em que te inscreves</li>
              </ul>

              <div className="insc-accao">
                <a className="btn btn-primary" href={FORMULARIO_SEM_CONTA} target="_blank" rel="noreferrer">
                  Inscrever-me
                </a>
                <a className="btn btn-outline" href={FORMULARIO_COM_ANEXO} target="_blank" rel="noreferrer">
                  Inscrever-me e anexar o comprovativo
                </a>
              </div>

              <p className="rf-mini">
                O primeiro <b>não pede conta nenhuma</b>: inscreves-te e mandas o
                comprovativo para o{' '}
                <a href={CONTACTO.whatsappLink} target="_blank" rel="noreferrer">
                  WhatsApp {CONTACTO.telefoneLegivel}
                </a>. O segundo anexa o comprovativo ao próprio formulário, mas para
                isso o Google <b>pede-te a conta Google</b> — é lá que o ficheiro
                fica guardado.
              </p>
              <p className="rf-mini">
                Os dois abrem em separador novo. Se fechares o formulário a meio,
                perdes o que escreveste — são cinco minutos, faz de uma vez.
              </p>
              <p className="rf-mini">
                Os <Link to="/termos-reforco">Termos e a Política de Privacidade</Link>{' '}
                são aceites dentro do formulário. Podes lê-los aqui antes.
              </p>
            </div>
          </article>

        </div>
      </section>
    </>
  );
}
