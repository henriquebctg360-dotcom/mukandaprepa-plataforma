// Título e descrição de cada página — fonte única (ESP-22).
//
// Até aqui as doze páginas partilhavam o mesmo título e a mesma descrição:
// no Google apareciam todas como "MUKANDA PREPA — Preparação para o acesso
// à universidade", sem se distinguirem umas das outras.
//
// Regras que seguimos:
//   - o título começa pelo que a pessoa escreveu na pesquisa e acaba em
//     "· MUKANDA PREPA" (ESP-42). Antes começava pela marca, e isso só nos
//     encontra a quem já nos conhece: quem procura escreve "exame de acesso
//     à universidade", não "MUKANDA PREPA";
//   - Angola ou Luanda entram onde são verdade e fazem falta — na página
//     inicial, no Sobre, na Equipa e nos Contactos. Não em todas: repetir o
//     país em treze títulos é enchimento, e o Google já sabe onde estamos
//     pelos dados estruturados do index.html;
//   - a descrição tem entre 120 e 160 caracteres — acima disso o Google corta;
//   - nada de repetir a mesma frase em páginas diferentes.
//
// As páginas de notícia e de artigo não estão aqui: usam o título e o resumo
// do próprio conteúdo (ver src/pages/ConteudoDetalhe.jsx).

// Avisado por useMeta sempre que o título e a descrição de uma página ficam
// escritos (ESP-39). Quem precisa de saber o título certo — hoje só o
// Analytics — espera por isto em vez de adivinhar o momento.
//
// Era preciso porque as páginas são carregadas à parte: na primeira visita a
// uma delas, o <head> ainda tem o título da página anterior quando o resto da
// aplicação já reagiu à mudança de rota.
export const EVENTO_META = 'mukandaprepa:meta';

export const SITE_NOME = 'MUKANDA PREPA';

// A imagem que vai no cartão do WhatsApp e das redes. Era fixa para o site
// todo, escrita à mão no useMeta; agora é esta por omissão e cada página
// pode trazer a sua em `imagem`.
//
// Formato: 1200x630, e JPG ou PNG. WebP não — é metade do peso, mas o
// leitor do WhatsApp e do Facebook não o lê de forma fiável e o cartão sai
// sem imagem nenhuma.
export const IMAGEM_PADRAO = '/og-mukandaprepa-v2.png';
export const SITE_URL = 'https://www.mukandaprepa.com';

// Dez/2026, com os dados do Search Console à frente: o título anterior era
// só "Exame de acesso à universidade em Angola" e não mencionava o Reforço.
// Não havia posição a perder em mudá-lo — 11 cliques em 8 dias, nenhuma
// busca listada, nove deles de França; a posição 1,25 da inicial é busca de
// marca, não busca genérica.
//
// "Exame de acesso" fica à frente na mesma, e não por inércia: é a única
// expressão aqui que alguém escreve no Google sem conhecer a casa. "Reforço
// Universitário" é o nome do produto, e quem o procura já nos conhece.
// Saiu "em Angola", que o domínio e o conteúdo já dizem.
//
// A descrição acompanha: um título que promete o Reforço em cima de um
// texto que só fala das maratonas de 2026 desmente-se a si próprio na
// mesma caixa do Google.
export const META_PADRAO = {
  titulo: 'Exame de acesso e Reforço Universitário · MUKANDA PREPA',
  descricao: 'Preparação para o exame de acesso ao ensino superior em Angola, e reforço nas cadeiras do 1.º ano: maratonas, aulas online e uma comunidade de estudantes.',
};

export const META_PAGINAS = {
  '/': META_PADRAO,

  '/sobre': {
    titulo: 'Sobre a MUKANDA PREPA · Preparação em Angola',
    descricao: 'Quem somos, o problema que nos fez nascer e como juntamos maratonas, aulas online e comunidade para preparar os estudantes angolanos para o exame de acesso.',
  },

  '/missao': {
    titulo: 'A nossa missão · MUKANDA PREPA',
    descricao: 'Preparação de qualidade para o exame de acesso ao alcance de qualquer estudante angolano, viva onde viver. A missão, os valores e a visão da MUKANDA PREPA.',
  },

  '/equipa': {
    titulo: 'A nossa equipa · MUKANDA PREPA, Luanda',
    descricao: 'As 17 pessoas que constroem a MUKANDA PREPA em Luanda: fundadores, gestão, suporte informático, marketing e o corpo docente que prepara os estudantes.',
  },

  '/maratonas': {
    titulo: 'Maratonas de exercícios de exames · MUKANDA PREPA',
    descricao: 'Quinze questões de exames reais, 48 horas para responder e uma aula de correcção com professor: as maratonas da edição 2026, em Angola.',
  },

  '/aulas-online': {
    titulo: 'Aulas online de correcção de exames · MUKANDA PREPA',
    descricao: 'Correcção e explicação de cada maratona, ao vivo, com os professores da MUKANDA PREPA. As aulas online da edição 2026 para o exame de acesso em Angola.',
  },

  '/recursos': {
    titulo: 'Exames passados e materiais de estudo · MUKANDA PREPA',
    descricao: 'Exames de acesso passados, materiais de estudo e fichas de apoio para a preparação ao ensino superior em Angola. Acesso gratuito, sem conta.',
  },

  '/noticias': {
    titulo: 'Notícias · MUKANDA PREPA',
    descricao: 'As novidades da MUKANDA PREPA: o balanço da edição 2026, a manutenção da app web e o que vem a seguir para os estudantes angolanos.',
  },


  '/blog': {
    titulo: 'Blog · MUKANDA PREPA',
    descricao: 'Notícias da MUKANDA PREPA e artigos dos professores, num só lugar, para acompanhares o projecto e estudares para o exame de acesso.',
  },

  '/contactos': {
    titulo: 'Contactos · MUKANDA PREPA, Luanda, Angola',
    descricao: 'Fala connosco pelo WhatsApp ou por e-mail, e entra na Comunidade MUKANDA. Estamos em Luanda e respondemos todos os dias.',
  },

  // Reforço Universitário 2027. O título começa pelo que a pessoa
  // escreve na pesquisa — ninguém procura "MUKANDA PREPA" para encontrar
  // explicações de Análise Matemática I.
  '/reforco-universitario': {
    // Sem o "2027": a 64 o Google cortava o fim, e o ano é o que menos
    // falta faz num título de pesquisa — está na descrição e na página.
    // "cadeiras do 1.º ano" fica, que é o que o estudante escreve.
    titulo: 'Reforço Universitário · cadeiras do 1.º ano · MUKANDA PREPA',
    // O cartaz do Reforço, em vez da imagem genérica da casa. É por
    // WhatsApp que a maior parte destes links circula, e o cartaz diz a
    // data, o preço e o que é sem ser preciso ler o texto ao lado.
    imagem: '/og-reforco-2027.jpg',
    imagemAlt: 'Reforço Universitário 2027: início a 10 de Janeiro, 7.000 Kz por cadeira, três semanas, online no Google Meet',
    // 174 caracteres eram 16 a mais do que o Google mostra. Saiu "do 1.º
    // semestre", que é redundante logo a seguir a "cadeiras do 1.º ano",
    // e "intensiva". "Em grupo" passa a "em turmas pequenas", que é como o
    // resto do site lhe chama. Fica o Google Meet, que é concreto.
    descricao: 'Três semanas de revisão nas cadeiras do 1.º ano, antes dos exames. Online no Google Meet, em turmas pequenas. 7.000 Kz por cadeira, desde 10 de Janeiro.',
  },

  '/inscricao': {
    titulo: 'Inscrição no Reforço Universitário 2027 · MUKANDA PREPA',
    // O mesmo cartaz: quem recebe este link vem inscrever-se.
    imagem: '/og-reforco-2027.jpg',
    imagemAlt: 'Reforço Universitário 2027: início a 10 de Janeiro, 7.000 Kz por cadeira, três semanas, online no Google Meet',
    descricao: 'Inscreve-te no Reforço Universitário: 7.000 Kz por cadeira, pagamento por IBAN ou Multicaixa Express. As aulas começam a 10 de Janeiro de 2027.',
  },

  '/termos-reforco': {
    // 73 caracteres eram 13 a mais do que o Google mostra. "Termos e
    // Privacidade" é como o próprio site lhe chama no menu e no "Continua
    // por aqui"; o <h1> da página mantém o nome inteiro.
    titulo: 'Termos e Privacidade do Reforço 2027 · MUKANDA PREPA',
    descricao: 'As condições de inscrição no Reforço Universitário 2027 e o tratamento dos dados pessoais, ao abrigo da Lei 22/11 da República de Angola.',
  },

  '/entrar-na-app': {
    titulo: 'A app está em manutenção · MUKANDA PREPA',
    descricao: 'A app web da MUKANDA PREPA está em manutenção enquanto preparamos a próxima fase. As maratonas e as aulas online retomam brevemente.',
  },

};

export const META_NAO_ENCONTRADA = {
  titulo: 'Página não encontrada · MUKANDA PREPA',
  descricao: 'A página que procuras não existe ou mudou de endereço. Volta à página inicial da MUKANDA PREPA e continua a preparar o exame de acesso.',
};

// As páginas que entram no sitemap.xml.
export const PAGINAS_PUBLICAS = [
  '/', '/sobre', '/missao', '/equipa', '/maratonas', '/aulas-online',
  '/recursos', '/noticias', '/blog', '/contactos', '/entrar-na-app',
];
