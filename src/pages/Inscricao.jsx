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

// Um formulário só, desde 15/12/2026, por decisão da direcção: dois botões
// atrapalhavam. O comprovativo é opcional dentro dele — quem não o anexa
// recebe um email com 48 horas para o fazer (o script está em
// docs/apps-script-inscricao.js). Por ter um campo de anexo, o Google pede
// a conta Google a toda a gente; a página di-lo antes do clique.
//
// É o endereço de resposta formado a partir do ID do formulário: o Google
// encaminha-o para o formulário publicado.
const FORMULARIO = 'https://docs.google.com/forms/d/1CgOJHA49NHtSamXAp9Q4VnLU3P2k6_yekCA3C71c81Y/viewform';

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
    <button
      type="button"
      className={`insc-copiar${copiado ? ' insc-copiar--feito' : ''}`}
      onClick={copiar}
      aria-label={rotulo}
    >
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
          {/* O mesmo botão do passo 2, logo a seguir ao vídeo. Decisão da
              direcção a 16/12/2026: quem acaba de ver o vídeo quer
              inscrever-se já, e ter de ler a página toda até ao botão
              fazia-o perder o interesse. Quem quiser ler, tem-no lá em baixo. */}
          <div className="insc-topo__accao">
            <a className="btn btn-primary" href={FORMULARIO} target="_blank" rel="noreferrer">
              Começar a inscrição
            </a>
            <p className="rf-mini">Os dados para pagar estão logo abaixo.</p>
          </div>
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
                nos deixas os teus dados e anexas o comprovativo.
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
                  fotografia legível. Se não o tiveres à mão, podes enviar o
                  formulário sem ele e fazê-lo chegar depois, <b>até 48 horas</b>
                </li>
                <li>Nome completo, email e número de WhatsApp</li>
                <li>Universidade, curso e <b>a cadeira</b> em que te inscreves</li>
              </ul>

              <div className="insc-accao">
                <a className="btn btn-primary" href={FORMULARIO} target="_blank" rel="noreferrer">
                  Começar a inscrição
                </a>
              </div>

              <p className="rf-mini">
                O formulário abre em separador novo e pede-te para <b>entrares na
                tua conta Google</b> — é o Google que o exige, porque o comprovativo
                fica guardado no Drive.
              </p>
              <p className="rf-mini">
                <b>Com o comprovativo</b>, recebes um email a dizer que recebemos
                tudo. Confirmamos o pagamento e mandamos-te o horário.
              </p>
              <p className="rf-mini">
                <b>Sem o comprovativo</b>, a inscrição ainda não está feita. Recebes
                um email com o que falta e tens <b>48 horas</b> para o anexar, pelo
                link que vem no email, ou para o mandar pelo{' '}
                <a href={CONTACTO.whatsappLink} target="_blank" rel="noreferrer">
                  WhatsApp {CONTACTO.telefoneLegivel}
                </a>
                . Passado esse prazo, a inscrição deixa de contar.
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
