// Para onde cada página manda a seguir (ESP-43).
//
// Fonte única das ligações do bloco "Continua por aqui", no fim das páginas.
// Estão aqui e não espalhadas pelas páginas por duas razões: vê-se de uma vez
// se alguma página ficou sem saída, e mudar um destino não obriga a abrir
// cinco ficheiros.
//
// Regras que seguimos ao escolher:
//   - duas ou três por página, nunca mais. Uma lista de dez não é uma
//     escolha, é um menu — e quem chega ao fim de uma página já tem menu;
//   - só páginas que continuam o assunto. Quem acabou de ler as Maratonas
//     quer saber das Aulas Online, não da Equipa;
//   - nunca a própria página, e nunca /artigos: os artigos saíram do site
//     institucional por decisão da equipa SI (ESP-44).

export const LIGACOES = {
  '/reforco-universitario': [
    {
      para: '/inscricao',
      nome: 'Inscrição no Reforço',
      resumo: 'O IBAN, o Multicaixa Express e o formulário de inscrição.',
    },
    {
      para: '/recursos',
      nome: 'Recursos gratuitos',
      resumo: 'Exames passados e material de estudo, sem conta nem registo.',
    },
    {
      para: '/contactos',
      nome: 'Falar connosco',
      resumo: 'WhatsApp e e-mail, e a Comunidade MUKANDA.',
    },
  ],

  '/inscricao': [
    {
      para: '/reforco-universitario',
      nome: 'Reforço Universitário 2027',
      resumo: 'As cadeiras, os tutores e como as aulas funcionam.',
    },
    {
      para: '/termos-reforco',
      nome: 'Termos e Privacidade',
      resumo: 'O que combinamos contigo e o que fazemos com os teus dados.',
    },
  ],

  '/termos-reforco': [
    {
      para: '/inscricao',
      nome: 'Inscrição no Reforço',
      resumo: 'Pagar, preencher o formulário e enviar o comprovativo.',
    },
    {
      para: '/contactos',
      nome: 'Falar connosco',
      resumo: 'Qualquer dúvida sobre os teus dados trata-se por aqui.',
    },
  ],

  '/maratonas': [
    {
      para: '/aulas-online',
      nome: 'Aulas Online 2026',
      resumo: 'A correcção de cada maratona, ao vivo, com um professor.',
    },
    {
      para: '/recursos',
      nome: 'Recursos gratuitos',
      resumo: 'Exames passados e material de estudo, sem conta nem registo.',
    },
    {
      para: '/noticias',
      nome: 'Notícias',
      resumo: 'O balanço da edição 2026 e o que vem a seguir.',
    },
  ],

  '/aulas-online': [
    {
      para: '/maratonas',
      nome: 'Maratonas MUKANDA 2026',
      resumo: 'Quinze questões de exames reais e 48 horas para responder.',
    },
    {
      para: '/recursos',
      nome: 'Recursos gratuitos',
      resumo: 'Exames passados e material de estudo, sem conta nem registo.',
    },
    {
      para: '/equipa',
      nome: 'Os professores',
      resumo: 'Quem dá as aulas e quem constrói a MUKANDA PREPA.',
    },
  ],

  '/recursos': [
    {
      para: '/maratonas',
      nome: 'Maratonas MUKANDA 2026',
      resumo: 'Treinar com questões de exames de acesso reais.',
    },
    {
      para: '/aulas-online',
      nome: 'Aulas Online 2026',
      resumo: 'Ver a correcção explicada por um professor.',
    },
    {
      para: '/contactos',
      nome: 'Falar connosco',
      resumo: 'Pedir um material que não esteja aqui.',
    },
  ],

  '/noticias': [
    {
      para: '/maratonas',
      nome: 'Maratonas MUKANDA 2026',
      resumo: 'Como funcionaram, e os números da edição.',
    },
    {
      para: '/sobre',
      nome: 'Sobre nós',
      resumo: 'O problema que nos fez nascer e o que estamos a construir.',
    },
    {
      para: '/entrar-na-app',
      nome: 'A app',
      resumo: 'Em que ponto está a app web e o que vem a seguir.',
    },
  ],

  '/equipa': [
    {
      para: '/sobre',
      nome: 'Sobre nós',
      resumo: 'O problema que nos fez nascer e o que estamos a construir.',
    },
    {
      para: '/missao',
      nome: 'A nossa missão',
      resumo: 'Os valores e a visão que guiam o trabalho desta equipa.',
    },
  ],

  '/missao': [
    {
      para: '/sobre',
      nome: 'Sobre nós',
      resumo: 'Como juntamos maratonas, aulas e comunidade.',
    },
    {
      para: '/equipa',
      nome: 'A nossa equipa',
      resumo: 'As 17 pessoas que fazem isto acontecer, em Luanda.',
    },
    {
      para: '/maratonas',
      nome: 'Maratonas MUKANDA 2026',
      resumo: 'A missão posta em prática, na edição deste ano.',
    },
  ],

  '/contactos': [
    {
      para: '/sobre',
      nome: 'Sobre nós',
      resumo: 'Quem somos, antes de falares connosco.',
    },
    {
      para: '/recursos',
      nome: 'Recursos gratuitos',
      resumo: 'Talvez o que procuras já esteja aqui.',
    },
  ],
};

// As páginas de notícia e de artigo não têm caminho fixo — são
// /noticias/<nome> e /artigos/<nome> — e são precisamente as que o Google
// mais usa para deixar lá gente: quem procura "maratona nacional" cai numa
// notícia, não na página inicial. Sem isto, essa pessoa lê a notícia e não
// tem para onde ir a não ser o menu.
const POR_PREFIXO = [
  ['/noticias/', [
    {
      para: '/maratonas',
      nome: 'Maratonas MUKANDA 2026',
      resumo: 'Quinze questões de exames reais e 48 horas para responder.',
    },
    {
      para: '/recursos',
      nome: 'Recursos gratuitos',
      resumo: 'Exames passados e material de estudo, sem conta nem registo.',
    },
    {
      para: '/noticias',
      nome: 'Todas as notícias',
      resumo: 'O que mais se passou na MUKANDA PREPA.',
    },
  ]],
];

export const ligacoesDe = (caminho) => {
  if (LIGACOES[caminho]) return LIGACOES[caminho];
  const prefixo = POR_PREFIXO.find(([p]) => caminho.startsWith(p));
  return prefixo ? prefixo[1] : [];
};
