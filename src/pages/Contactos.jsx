import './Contactos.css';
import {
  CONTACTO,
  MENSAGEM_WHATSAPP_CONTACTO,
  ASSUNTO_EMAIL_CONTACTO,
  COMUNIDADE_URL,
  whatsappCom,
  emailCom,
} from '../config/contactos';
import { IconeComunidade, IconeWhatsApp } from '../components/hero/partes';
import Redes from '../components/Redes';

// ESP-21 — o formulário saiu.
//
// O site passou a ser informativo, sem ligação ao backend: não havia quem
// recebesse as mensagens do formulário sem reacender a API. Por decisão da
// direcção (08 Nov 2026), quem quiser falar connosco usa o WhatsApp — que é
// o canal onde a equipa já responde todos os dias — ou o e-mail.
export default function Contactos() {
  return (
    <>
      <section className="contactos-hero">
        <div className="container">
          <h1>Contacta-nos</h1>
          <p>Tens dúvidas sobre as maratonas, as aulas ou a nova app? Fala connosco.</p>
        </div>
      </section>

      <section className="contactos-conteudo">
        <div className="container contactos-conteudo__grid">
          <div className="contactos-falar">
            <h2>
              Como falar connosco
            </h2>
            <p className="contactos-falar__texto">
              O WhatsApp é o caminho mais rápido — é onde a equipa está todos os dias.
              Se preferires escrever, o e-mail também chega a nós.
            </p>

            <div className="contactos-falar__botoes">
              <a
                href={whatsappCom(MENSAGEM_WHATSAPP_CONTACTO)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary contactos-falar__principal"
              >
                <IconeWhatsApp /> Falar no WhatsApp
              </a>
              <a
                href={emailCom(CONTACTO.emailSuporte, ASSUNTO_EMAIL_CONTACTO)}
                className="btn btn-outline contactos-falar__secundario"
              >
                Enviar e-mail
              </a>
            </div>

            <div className="contactos-falar__comunidade">
              <p>Queres acompanhar tudo em primeira mão?</p>
              <a href={COMUNIDADE_URL} target="_blank" rel="noreferrer">
                <IconeComunidade /> Entrar na MUKANDA Community
              </a>
            </div>
          </div>

          <div className="contactos-info">
            <div className="contactos-info__card">
              <h3>Morada</h3>
              <p>Luanda, Angola</p>
            </div>
            <div className="contactos-info__card">
              <h3>WhatsApp</h3>
              <a href={CONTACTO.whatsappLink} target="_blank" rel="noreferrer">
                {CONTACTO.telefoneLegivel}
              </a>
            </div>
            {/* Um e-mail só nesta página. O cartão "E-mail geral", com o
                mukandaprepa@gmail.com, estava logo ao lado deste: quem vinha
                perguntar do Reforço tinha de escolher entre dois endereços
                sem saber qual. O geral continua no rodapé, como endereço da
                casa; este é o que consta do Edital do Reforço e o que os
                estudantes já receberam. */}
            <div className="contactos-info__card">
              <h3>E-mail</h3>
              <a href={`mailto:${CONTACTO.emailSuporte}`}>{CONTACTO.emailSuporte}</a>
            </div>

            {/* ESP-33 — quem chegava aqui não encontrava nenhuma rede: estavam
                só no rodapé. A lista vem de src/config/contactos.js. */}
            <div className="contactos-info__card contactos-info__card--redes">
              <h3>Segue-nos</h3>
              <Redes variante="lista" />
            </div>

            <div className="contactos-mapa">
              <iframe
                title="Localização MUKANDA PREPA"
                src="https://www.google.com/maps?q=Luanda,Angola&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container contactos-nota">
      </div>
    </>
  );
}
