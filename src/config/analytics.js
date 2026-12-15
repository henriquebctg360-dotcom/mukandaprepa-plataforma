// Medição de visitantes (ESP-39).
//
// Até aqui o site não media nada: sabíamos quem chegava pela pesquisa da
// Google, pelo Search Console, e mais nada — nem quantas pessoas entram, nem
// que páginas lêem, nem de onde vêm. A direcção decidiu a 14 Nov 2026 passar
// a medir, com o Google Analytics.
//
// ── Onde se põe o identificador ────────────────────────────────────────────
// O GA4 dá um identificador com o formato G-XXXXXXXXXX. Escreve-se AQUI, e
// só aqui. Enquanto estiver vazio o site não carrega nada da Google e não
// mostra o aviso de cookies — fica exactamente como estava.
//
// Não é um segredo: vai parar ao JavaScript que o navegador descarrega, como
// tudo o que é VITE_* neste projecto. Identifica a conta, não dá acesso a ela.
// Propriedade “MUKANDA PREPA”, fluxo “mukandaprepa” → https://www.mukandaprepa.com
export const GA_ID = 'G-KFDX162BCV';

// ── Meta Pixel ─────────────────────────────────────────────────────────────
// Conjunto de dados "Mukanda Prepa - Pixel", dado pelo Henrique a 15 Dez
// 2026, para medir os anúncios no Facebook e no Instagram. Como o GA_ID,
// não é segredo: identifica o pixel, não dá acesso à conta.
//
// Fica debaixo do mesmo "Aceitar" que o Analytics: o aviso de cookies diz
// que há publicidade, e quem recusa não carrega nada de nenhum dos dois.
export const META_PIXEL_ID = '4550844798565301';

// ── Consentimento ──────────────────────────────────────────────────────────
// O Analytics guarda cookies no computador de quem visita, por isso só entra
// depois de a pessoa dizer que sim. Enquanto não disser, não se carrega uma
// única linha de código da Google — não basta não enviar dados, não se chama
// sequer o servidor deles.
//
// A escolha fica no navegador da própria pessoa, em localStorage. Não é uma
// definição do site: cada visitante tem a sua, e muda-a quando quiser.
// Mudou a 15 Dez 2026, quando entrou o Meta Pixel: quem tinha aceitado só
// a contagem de visitas não aceitou os anúncios, e tem de voltar a ver o
// aviso. Com a chave nova, a resposta antiga deixa de contar.
export const CHAVE_CONSENTIMENTO = 'mukandaprepa:cookies-2';

// O aviso de cookies e o Analytics vivem em sítios diferentes da árvore de
// componentes e não se conhecem. Quando a pessoa aceita, o aviso dispara
// este evento no navegador e o Analytics acorda. Sem isto, quem aceitasse só
// começava a ser contado na página seguinte.
export const EVENTO_CONSENTIMENTO = 'mukandaprepa:consentimento';

// A escolha desta visita, fora do localStorage. Serve para a janela privada
// e para quem bloqueia os dados do sítio: aí o `setItem` rebenta, e sem isto
// a pessoa carregava em "Aceitar" e nada acontecia. Assim vale para esta
// visita; na próxima, como nada ficou guardado, o aviso volta a aparecer.
let escolhaDestaVisita = null;

// Em janela privada, com os dados do sítio bloqueados ou apagados, o
// localStorage pode rebentar à leitura. Daí os try/catch: um site não pode
// deixar de funcionar porque não conseguiu ler uma preferência.
export function lerConsentimento() {
  if (escolhaDestaVisita) return escolhaDestaVisita;
  try {
    const v = localStorage.getItem(CHAVE_CONSENTIMENTO);
    return v === 'sim' || v === 'nao' ? v : null;
  } catch {
    return null;
  }
}

export function guardarConsentimento(valor) {
  escolhaDestaVisita = valor;
  try {
    localStorage.setItem(CHAVE_CONSENTIMENTO, valor);
  } catch {
    // Sem onde guardar, fica só a escolha desta visita e o aviso volta a
    // aparecer da próxima vez. É incómodo, mas é o comportamento certo:
    // na dúvida, perguntar.
  }
  // Fora do try de propósito: a escolha vale mesmo que não se consiga
  // guardar, e o Analytics tem de saber dela já.
  window.dispatchEvent(new Event(EVENTO_CONSENTIMENTO));
}

// Cada um só entra se houver identificador E consentimento.
export const podeMedir = () => Boolean(GA_ID) && lerConsentimento() === 'sim';
export const podeMedirMeta = () => Boolean(META_PIXEL_ID) && lerConsentimento() === 'sim';

// Há alguma coisa a pedir autorização? Se não, o aviso nem aparece.
export const haMedicao = Boolean(GA_ID || META_PIXEL_ID);
