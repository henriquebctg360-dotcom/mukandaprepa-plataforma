/**
 * Inscrição no Reforço Universitário 2027 — o email depois de cada envio.
 *
 * Corre dentro do Google Forms de inscrição, não no site. Depois de cada
 * envio, manda ao estudante um de dois emails:
 *
 *   - COM comprovativo: "Recebemos tudo, vamos confirmar".
 *   - SEM comprovativo: falta o comprovativo; 48 horas para o anexar (pelo
 *     link de edição da própria resposta) ou mandar pelo WhatsApp.
 *
 * Quem anexa o comprovativo mais tarde, editando a resposta, recebe então o
 * "Recebemos tudo". Cada estudante recebe no máximo um email de cada tipo
 * por inscrição, por mais vezes que a edite.
 *
 * COMO INSTALAR (uma vez, na conta Google dona do formulário)
 *   1. No formulário: ⋮ (três pontos) → Editor de scripts.
 *   2. Apagar o que lá estiver, colar este ficheiro inteiro e guardar.
 *   3. Na barra de cima, escolher a função `instalar` e carregar em Executar.
 *   4. A Google pede autorização: rever e aceitar. É o próprio dono do
 *      formulário que autoriza; ninguém de fora precisa de acesso.
 *   5. Pronto. Fazer uma inscrição de teste sem comprovativo e outra com.
 *
 * NO FORMULÁRIO, nas Definições:
 *   - "Permitir edição após o envio" LIGADO — sem isto o link do email
 *     não deixa anexar o comprovativo depois.
 *   - Mensagem de confirmação (Apresentação), sugestão:
 *     "Obrigado! Se anexaste o comprovativo, recebemos tudo — vamos
 *     confirmar o pagamento e mandamos-te o horário. Se não anexaste, a
 *     inscrição ainda não está feita: vê o teu email. Tens 48 horas para
 *     nos fazer chegar o comprovativo."
 *
 * LIMITE: uma conta Gmail gratuita manda até 100 emails por dia por script.
 *
 * As perguntas são encontradas pelo tipo (o anexo) e pelo título (nome,
 * email, cadeira), por isso mudar a ordem do formulário não estraga nada.
 * Mudar os títulos para algo sem "nome", "mail" ou "cadeira" estraga.
 */

const WHATSAPP_LEGIVEL = '+244 945 370 874';
const WHATSAPP_LINK = 'https://wa.me/244945370874';
const EMAIL_RESPOSTAS = 'mukandaprepasuporte@gmail.com';
const PRAZO_HORAS = 48;
const FUSO = 'Africa/Luanda';
const ID_FORMULARIO = '1CgOJHA49NHtSamXAp9Q4VnLU3P2k6_yekCA3C71c81Y';

// Correr esta, UMA vez, à mão. Está em primeiro lugar de propósito: é a
// que o editor escolhe por omissão no botão Executar. Pode correr-se de
// novo sem duplicar: apaga o gatilho antigo antes de criar o novo.
function instalar() {
  // getActiveForm só existe quando o script foi criado DENTRO do formulário.
  // Num projecto criado à parte, em script.google.com, vai-se pelo ID.
  const form = FormApp.getActiveForm() || FormApp.openById(ID_FORMULARIO);
  ScriptApp.getProjectTriggers()
    .filter((g) => g.getHandlerFunction() === 'aoEnviar')
    .forEach((g) => ScriptApp.deleteTrigger(g));
  ScriptApp.newTrigger('aoEnviar').forForm(form).onFormSubmit().create();
  Logger.log('Instalado. A partir de agora, cada inscrição enviada manda o email ao estudante.');
}

// Não se corre à mão: é o gatilho que a chama, com a resposta enviada.
function aoEnviar(e) {
  if (!e || !e.response) {
    Logger.log('Esta função não se corre à mão. Escolhe "instalar" na barra de cima e carrega em Executar.');
    return;
  }
  const resposta = e.response;
  const itens = resposta.getItemResponses();
  const porTitulo = (re) => itens.find((r) => re.test(r.getItem().getTitle()));

  const email = resposta.getRespondentEmail() || valor(porTitulo(/mail/i));
  if (!email) return;

  const anexo = itens.find((r) => r.getItem().getType() === FormApp.ItemType.FILE_UPLOAD);
  const temComprovativo = Boolean(anexo && anexo.getResponse() && anexo.getResponse().length);

  const primeiroNome = valor(porTitulo(/nome/i)).split(/\s+/)[0] || '';
  const cadeira = valor(porTitulo(/cadeira/i));
  const editar = resposta.getEditResponseUrl();

  // O que já foi enviado para esta inscrição, e quando chegou pela 1.ª vez.
  // Guardado por ID de resposta, que não muda quando o estudante a edita.
  const memoria = PropertiesService.getScriptProperties();
  const chave = 'r:' + resposta.getId();
  const estado = JSON.parse(memoria.getProperty(chave) || '{}');
  if (!estado.inicio) estado.inicio = resposta.getTimestamp().getTime();

  const ola = primeiroNome ? 'Olá, ' + primeiroNome + '.' : 'Olá.';
  const em = cadeira ? ' em ' + cadeira : '';
  let assunto;
  let corpo;

  if (temComprovativo) {
    if (estado.completo) return;
    assunto = 'Recebemos tudo — Reforço Universitário 2027';
    corpo = [
      ola,
      '',
      'Recebemos tudo: a tua inscrição' + em + ' e o comprovativo da transferência.',
      '',
      'Agora vamos confirmar o pagamento e mandamos-te o horário. Não precisas de fazer mais nada.',
      '',
      'Se precisares de corrigir alguma coisa na inscrição, usa este link:',
      editar,
      '',
      'Dúvidas: WhatsApp ' + WHATSAPP_LEGIVEL + ' (' + WHATSAPP_LINK + ').',
      '',
      'MUKANDA PREPA',
    ].join('\n');
    estado.completo = true;
  } else {
    if (estado.avisado) return;
    const limite = new Date(estado.inicio + PRAZO_HORAS * 3600 * 1000);
    const prazo = Utilities.formatDate(limite, FUSO, "dd/MM/yyyy 'às' HH'h'mm");
    assunto = 'Falta o comprovativo — Reforço Universitário 2027';
    corpo = [
      ola,
      '',
      'Recebemos a tua inscrição' + em + ', mas ainda falta o comprovativo da transferência. Sem ele, a inscrição não está feita.',
      '',
      'Tens até ' + prazo + ' (' + PRAZO_HORAS + ' horas) para no-lo fazer chegar, de uma destas formas:',
      '',
      '1. Anexa-o na tua inscrição, por este link:',
      editar,
      '',
      '2. Ou manda-o pelo WhatsApp ' + WHATSAPP_LEGIVEL + ', com o teu nome completo:',
      WHATSAPP_LINK,
      '',
      'Passado esse prazo, a inscrição deixa de contar e tens de a fazer de novo.',
      '',
      'MUKANDA PREPA',
    ].join('\n');
    estado.avisado = true;
  }

  MailApp.sendEmail({
    to: email,
    subject: assunto,
    body: corpo,
    name: 'MUKANDA PREPA',
    replyTo: EMAIL_RESPOSTAS,
  });
  memoria.setProperty(chave, JSON.stringify(estado));
}

function valor(itemResposta) {
  if (!itemResposta) return '';
  const v = itemResposta.getResponse();
  return Array.isArray(v) ? v.join(', ') : String(v || '').trim();
}
