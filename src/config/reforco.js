// Reforço Universitário 2027 — conteúdos.
//
// Como no resto do site, nada disto está escrito dentro das páginas: para
// publicar ou corrigir, edita-se aqui e faz-se um build novo.
//
// Veio do protótipo em HTML (Projetos/Reforço Universitário/
// Prototipo-Site-Reforco), onde estas listas viviam no <script> da página.

// ── A oferta ─────────────────────────────────────────────────────────────
// Só se anuncia uma cadeira quando ela existe mesmo nesta edição E tem
// tutor confirmado. A frase que diz quantas são é calculada a partir daqui
// e de TUTORES — nunca se escreve um número à mão, para não ficar
// desactual quando entrar um tutor novo.
//
// 13/12/2026: eram nove, e seis delas estavam anunciadas com "tutor a
// anunciar" a 28 dias da primeira aula. Decisão do Henrique: só fica no
// site a cadeira que tem tutor confirmado. As outras voltam à medida que
// os tutores forem fechados — basta pôr a cadeira nesta lista e o tutor
// em TUTORES, e a página trata do resto (a frase do número, os cartões e
// a busca ajustam-se sozinhos).
//
// As que saíram, para voltarem a entrar: Análise Matemática II, Cálculo II,
// Contabilidade Geral II, Física e Biologia.
//
// 16/12/2026: volta Cálculo I, com o Marcelino Sanana.
export const CADEIRAS_OFERTA = [
  'Análise Matemática I',
  'Cálculo I',
  'Contabilidade Geral I',
  'Química',
];

// As que aparecem em cartão, antes da busca. Hoje são todas — e enquanto
// forem todas, a página esconde a busca, que não teria onde procurar.
export const DESTAQUE = [
  'Análise Matemática I', 'Cálculo I', 'Contabilidade Geral I', 'Química',
];

// ── Os tutores ───────────────────────────────────────────────────────────
// São estudantes mais avançados ou colaboradores com experiência de ensino,
// não docentes universitários. Nunca lhes chamar "professores".
//
// Um tutor sem cadeira fica de fora das listas: o `cadeira` vazio é o que
// faz o filtro.
export const TUTORES = [
  {
    nome: 'Roberto Costa',
    cadeira: 'Contabilidade Geral I',
    quem: 'Estudante do 2.º ano de Contabilidade e Finanças · ISAF',
    foto: '/reforco-tutor-roberto.webp',
  },
  {
    nome: 'Manuel Kimbari',
    cadeira: 'Análise Matemática I',
    quem: 'Estudante de Economia · Faculdade de Economia da UAN',
    foto: '/reforco-tutor-manuel.webp',
  },
  {
    nome: 'Cornélio Catuca',
    cadeira: 'Química',
    quem: 'Técnico Superior de Agronomia pelo ISPOCA · Educador de Química há 5 anos',
    foto: '/reforco-tutor-cornelio.webp',
  },
  {
    // Entrou a 16/12/2026; autorizou à parte a publicação do nome e da foto.
    // Os materiais dele dizem "Professor de Matemática e Física" e "ISPITEC":
    // aqui fica como os outros — o que estuda e onde — e com a sigla certa.
    nome: 'Marcelino Sanana',
    cadeira: 'Cálculo I',
    quem: 'Estudante do 2.º ano de Engenharia Electrotécnica · ISPTEC',
    foto: '/reforco-tutor-marcelino.webp',
  },
];

// Cada cadeira com os tutores que lhe pertencem.
export const OFERTA = CADEIRAS_OFERTA.map((nome) => ({
  nome,
  tutores: TUTORES.filter((t) => t.cadeira === nome),
}));

// Sem acentos e em minúsculas, para "calculo" encontrar "Cálculo".
export function achatar(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

// ── Onde abre ────────────────────────────────────────────────────────────
export const UNIVERSIDADES = [
  { sigla: 'UCAN', nome: 'Universidade Católica de Angola' },
  { sigla: 'UAN', nome: 'Universidade Agostinho Neto' },
  { sigla: 'Lusíada', nome: 'Universidade Lusíada de Angola' },
  { sigla: 'UOR', nome: 'Universidade Óscar Ribas' },
  { sigla: 'Piaget', nome: 'Universidade Jean Piaget de Angola' },
  { sigla: 'INSTIC', nome: 'Instituto de Tecnologias de Informação e Comunicação' },
  { sigla: 'ISPTEC', nome: 'Instituto Superior Politécnico de Tecnologias e Ciências' },
];

// ── Onde publicamos as resoluções ────────────────────────────────────────
// O Instagram era o único destino no protótipo, e em Angola nem toda a
// gente o usa: agora pergunta-se qual.
//
// A lista NÃO se repete aqui: vem de config/contactos.js, que já é a fonte
// única das redes do site. Manter duas listas era garantir que um dia
// divergiam — e já tinha acontecido com o Facebook.
//
// Reexportado para quem só trabalha no Reforço não ter de saber disso.
export { REDES } from './contactos';

// ── As resoluções em slides ──────────────────────────────────────────────
// São os mesmos slides que vão para o Instagram, saídos de 03-Correcao de
// cada desafio, reduzidos para 900 px de largura.
//
// A chave tem de ser a do desafio que está na capa do cartão. Já houve um
// cartão a anunciar o Desafio 4 e a abrir os slides do Desafio 2.
export const RESOLUCOES = {
  '06': {
    cadeira: 'Contabilidade Geral I',
    assunto: 'Compras',
    desafio: 'Desafio n.º 6',
    tutor: 'Roberto Costa',
    enunciado:
      'A EASY, Lda comprou mercadorias por 200.000 Kz + IVA 14 %, com 2 % de ' +
      'desconto comercial e 1 % de desconto financeiro por pagar no momento. ' +
      'Quanto saiu do banco?',
    slides: 6,
  },
  '04': {
    cadeira: 'Análise Matemática I',
    assunto: 'Funções',
    desafio: 'Desafio n.º 4',
    tutor: 'Manuel Kimbari',
    enunciado: 'Sendo f(x) = 3x² − 2, com x ≥ 0, qual é a inversa f⁻¹(x)?',
    slides: 5,
  },
  '08': {
    cadeira: 'Química',
    assunto: 'Massa atómica relativa',
    desafio: 'Desafio n.º 8',
    tutor: 'Cornélio Catuca',
    enunciado:
      'O lítio existe como dois isótopos: 7,42 % de ⁶Li (6,015 u) e ' +
      '92,58 % de ⁷Li (7,016 u). Qual é a massa atómica relativa do lítio?',
    slides: 5,
  },
  '11': {
    cadeira: 'Análise Matemática I',
    assunto: 'Integrais',
    desafio: 'Desafio n.º 11',
    tutor: 'Marcelino Sanana',
    enunciado: 'Qual é a primitiva de x(x + 1)(x + 2)?',
    slides: 5,
  },
};

// ── Os exercícios que a página mostra ────────────────────────────────────
export const EXERCICIOS = [
  {
    // 17/12/2026: entrou no lugar do vídeo do Desafio 1 (Henrique Catraio).
    // Slides de Desafios 06-07 · Roberto Costa, Desafio-06/03-Correcao.
    tipo: 'slides',
    resolucao: '06',
    capa: '/reforco-exercicio-contabilidade.webp',
    capaAlt: 'Primeiro slide do exercício de Contabilidade Geral: «Vamos resolver juntos?», com a compra de mercadorias por 200 000 Kz mais IVA de 14 % e a pergunta «Quanto saiu do banco?»',
    etiqueta: 'Carrossel',
    cadeira: 'Contabilidade Geral I',
    assunto: 'Compras',
    descricao: 'Quatro a seis slides com o enunciado, os passos e uma dica.',
    quem: 'Roberto Costa, estudante de Contabilidade e Finanças no ISAF',
  },
  {
    tipo: 'slides',
    resolucao: '04',
    capa: '/reforco-exercicio-matematica.webp',
    capaAlt: 'Primeiro slide do exercício de Análise Matemática I: «Vamos resolver juntos?», com o enunciado da função inversa de f(x) = 3x² − 2',
    etiqueta: 'Carrossel',
    cadeira: 'Análise Matemática I',
    assunto: 'Funções',
    descricao: 'Quatro a seis slides com o enunciado, os passos e uma dica.',
    quem: 'Manuel Kimbari, estudante de Economia na Faculdade de Economia da UAN',
    data: 'Sex 18/12',
  },
  {
    tipo: 'slides',
    resolucao: '08',
    capa: '/reforco-exercicio-quimica.webp',
    capaAlt: 'Primeiro slide do exercício de Química: «Vamos resolver juntos?», sobre massa atómica relativa',
    etiqueta: 'Carrossel',
    cadeira: 'Química',
    assunto: 'Massa atómica relativa',
    descricao: 'Quatro a seis slides com o enunciado, os passos e uma dica.',
    quem: 'Cornélio Catuca, Técnico Superior de Agronomia pelo ISPOCA',
    data: 'Seg 21/12',
  },
  {
    // O exercício é de Análise Matemática I, embora o Marcelino dê Cálculo I:
    // é o desafio que ele resolveu para o Instagram (pasta
    // Desafios-Marcelino-Sanana, Desafio-11).
    tipo: 'slides',
    resolucao: '11',
    capa: '/reforco-exercicio-matematica-11.webp',
    capaAlt: 'Primeiro slide do exercício de Análise Matemática I: «Vamos resolver juntos?», com a primitiva de x(x + 1)(x + 2)',
    etiqueta: 'Carrossel',
    cadeira: 'Análise Matemática I',
    assunto: 'Integrais',
    descricao: 'Quatro a seis slides com o enunciado, os passos e uma dica.',
    quem: 'Marcelino Sanana, estudante de Engenharia Electrotécnica no ISPTEC',
  },
];

// ── Da inscrição à primeira aula ─────────────────────────────────────────
export const PASSOS = [
  {
    n: '01',
    titulo: 'Paga a cadeira',
    texto: 'Transferência para o nosso IBAN ou por Multicaixa Express: 7.000 Kz por cadeira.',
    ligacao: { para: '/inscricao', texto: 'O IBAN está na página de inscrição' },
    fim: ', com o botão para copiar.',
  },
  {
    n: '02',
    titulo: 'Faz a inscrição no site',
    texto: 'Preenche os teus dados e envia o comprovativo da transferência.',
  },
  {
    n: '03',
    titulo: 'Recebe a confirmação',
    texto: 'Confirmado o pagamento, recebes um email e entras no grupo da tua turma.',
  },
  {
    n: '04',
    titulo: 'Assiste às aulas',
    texto: 'Recebes o horário, o nome do tutor e o link do Google Meet.',
  },
];

// ── Perguntas frequentes ─────────────────────────────────────────────────
// As duas primeiras abrem sozinhas: o preço e a data são o que todos vêm
// perguntar, e numa gaveta fechada ficavam no ecrã 10 de 11.
export const PERGUNTAS = [
  {
    aberta: true,
    pergunta: 'Quanto custa o Reforço Universitário?',
    resposta: [
      '7.000 Kz por cadeira. Cada inscrição é para uma cadeira, com a sua transferência: se queres reforço em duas, fazes duas transferências de 7.000 Kz e preenches o formulário duas vezes.',
    ],
  },
  {
    aberta: true,
    pergunta: 'Quando começam as aulas?',
    resposta: [
      'A 10 de Janeiro de 2027, durante três semanas, com três aulas por semana às 21h (hora de Angola), antes dos exames do 1.º semestre.',
    ],
  },
  {
    pergunta: 'Quem pode inscrever-se?',
    resposta: [
      'Quem tiver cadeiras do 1.º ano por fazer: os caloiros e também os estudantes de anos seguintes que ainda arrastem uma cadeira do 1.º ano. As turmas são formadas por cadeira, não por ano.',
      'Da UCAN, UAN, Universidade Lusíada, Universidade Óscar Ribas, Universidade Jean Piaget de Angola, INSTIC, ISPTEC e de outras universidades.',
    ],
  },
  {
    pergunta: 'Quem dá as aulas?',
    resposta: [
      'Tutores: estudantes mais avançados ou colaboradores com experiência de ensino, que conhecem a cadeira e o tipo de provas que vais ter. Não são docentes universitários. São escolhidos pela MUKANDA PREPA e formados por nós antes do arranque, e acompanhamos as aulas para dar suporte.',
      'As aulas são online: o teu tutor é o da cadeira, não o da tua universidade.',
    ],
  },
  {
    pergunta: 'Como pago?',
    resposta: [
      'Por transferência para o nosso IBAN ou por Multicaixa Express. Para a transferência chegar no mesmo dia, paga a partir de uma conta do mesmo banco que o IBAN.',
    ],
  },
  {
    pergunta: 'Quando entro no grupo do WhatsApp?',
    resposta: [
      'Depois de confirmarmos o pagamento. Recebes o convite por email, com o horário e o link do Google Meet.',
    ],
  },
];
