// Termos e Política de Privacidade do Reforço Universitário.
//
// O TEXTO NÃO SE MEXE AQUI. Foi aceite na Reunião Geral de 30/11/2026 e
// analisado pela gestora administrativa; quem o altera é a direcção, no
// .docx de origem, e só depois vem para aqui. Mudar uma palavra numa
// página destas muda o que foi combinado com quem se inscreveu.
//
// Veio do protótipo em HTML, convertido sem tocar numa palavra. A
// marcação é a do TextoRico: linha em branco separa parágrafos,
// '- ' faz lista, **assim** é negrito e [[assim]] marca um ponto que
// ainda depende de uma decisão por tomar.

export const VERSAO = 'Versão 1.4 · 16 de Dezembro de 2026';

// As três coisas que uma pessoa precisa de saber sem ler 25 pontos.
export const PONTOS_CHAVE = [
  'Não vendemos os teus dados a ninguém.',
  'Não garantimos aprovação: o Reforço é apoio ao estudo.',
  'Não somos uma universidade nem estamos ligados às que aparecem no site.'
];

export const AVISO = {
  'titulo': 'Documento analisado pela gestão.',
  'corpo': [
    'Texto aceite na Reunião Geral de 30/11/2026 e **analisado pela gestora administrativa**. Falta confirmar um prazo de conservação no ponto 19, marcado [[a confirmar com a contabilidade]]; o resto está fechado.',
    '**O que mudou da v1.1 para a v1.2 (08/12):** a inscrição passou a fazer-se num formulário, e cada inscrição é para uma cadeira, com a sua transferência. Ver o ponto 6.'
  ]
};

// Cada secção tem o seu número — é por ele que os outros pontos se
// citam uns aos outros ('ver o ponto 6'), por isso a numeração não é
// gerada: vem escrita.
//
// `parteSeguinte` marca onde começa a Parte B: o título aparece DEPOIS
// desta secção.
//
// Um bloco é texto, ou uma tabela { cabecalho, linhas }.
export const SECCOES = [
  {
    'n': '1',
    'titulo': 'Quem somos',
    'blocos': [
      'A MUKANDA PREPA (mukandaprepa.com) é uma **startup angolana de apoio ao estudo**. Trabalhamos 100% à distância e ainda não temos sede; boa parte da equipa está em Luanda.',
      'Falas connosco por mukandaprepasuporte@gmail.com ou pelo WhatsApp +244 945 370 874 (https://wa.me/244945370874). É por aqui que se trata tudo, incluindo os assuntos da Parte B.',
      'Neste documento, **«nós»** é a MUKANDA PREPA e **«tu»** és quem usa o site ou se inscreve no Reforço Universitário.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '2',
    'titulo': 'O que estes Termos cobrem',
    'blocos': [
      'O site mukandaprepa.com e o Reforço Universitário: aulas de reforço na véspera dos exames, dadas por tutores que conhecem a cadeira e as provas da tua universidade.',
      'Ao marcares a caixa na página de inscrição, aceitas estes Termos e a Política de Privacidade. Se não concordares com algum ponto, não te inscrevas — fala connosco primeiro.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '3',
    'titulo': 'Quem dá as aulas',
    'blocos': [
      'As aulas do Reforço são dadas por **tutores: estudantes mais avançados ou colaboradores com experiência de ensino, que conhecem bem a cadeira e as provas da tua universidade** — por lá terem estudado ou por terem experiência suficiente para dirigir o reforço desses estudantes. **Não são professores da universidade.**',
      'Os tutores são escolhidos pela MUKANDA PREPA e formados por nós antes do arranque. A MUKANDA PREPA acompanha as aulas para dar suporte.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '4',
    'titulo': 'Não somos uma universidade',
    'blocos': [
      'A MUKANDA PREPA não é uma instituição de ensino e **não está ligada às universidades que aparecem no site**. Os nomes das universidades, dos cursos e das cadeiras servem para organizar o Reforço e para saberes se há aulas para ti.',
      'Os tutores dão aulas connosco por sua conta, não em nome de nenhuma universidade. O que se passa numa aula do Reforço não compromete a tua universidade nem conta para a tua avaliação lá.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '5',
    'titulo': 'Quem se pode inscrever',
    'blocos': [
      '- **Estudantes com cadeiras do 1.º ano**: os caloiros e os estudantes de anos seguintes que ainda tenham cadeiras do 1.º ano por fazer.\n- Estudantes das universidades listadas na página do Reforço e de outras universidades. As turmas são formadas por disciplina; o nível das aulas segue o das universidades listadas.\n- Tens de ter pelo menos 16 anos. Com menos de 18, precisas da autorização do teu encarregado de educação.\n- Os dados que escreves têm de ser verdadeiros. Uma inscrição com dados falsos pode ser anulada.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '6',
    'titulo': 'Inscrição e pagamento',
    'blocos': [
      '- O preço é de **7.000 Kz por cadeira**, para as 3 semanas de reforço. É o mesmo qualquer que seja a data em que te inscreves.\n- **Cada inscrição é para uma cadeira**, com a sua própria transferência e o seu próprio comprovativo. Se quiseres reforço em mais do que uma cadeira, inscreves-te uma vez por cada: duas cadeiras são duas transferências de 7.000 Kz e dois formulários.\n- As inscrições abrem a **14/12/2026** e continuam abertas até à última aula.\n- Primeiro pagas, depois preenches o **formulário de inscrição**, onde deixas os teus dados e anexas o comprovativo.\n- Se enviares o formulário sem o comprovativo, tens **48 horas** para no-lo fazer chegar: anexando-o à tua inscrição, pelo link que te mandamos por email, ou pelo WhatsApp. **Passado esse prazo, a inscrição deixa de contar** e tens de a fazer de novo.\n- Pagas por transferência para o IBAN (banco **BAI**) indicado na página de inscrição, ou por Multicaixa Express. Se puderes, paga a partir de uma conta BAI — é assim que a transferência chega no mesmo dia.\n- A inscrição só está feita quando confirmarmos o pagamento. Até lá não há lugar reservado.\n- Confirmado o pagamento, recebes um email e entras no grupo de WhatsApp da tua turma.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '7',
    'titulo': 'Desistência e devolução',
    'blocos': [
      '**Devolvemos o valor que pagaste se a MUKANDA PREPA não reunir as condições** — falta de tutor ou de meios — para formar uma turma na cadeira em que te inscreveste.',
      '**Se desistires por tua iniciativa, o valor pago não é devolvido**, tenhas ou não assistido a alguma aula. O lugar na turma fica reservado em teu nome assim que confirmamos o pagamento, e deixa de poder ser dado a outra pessoa.',
      'Se tiveres um motivo de força maior, fala connosco pelo WhatsApp antes da primeira aula. Não prometemos a devolução, mas ouvimos o caso.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '8',
    'titulo': 'Como as aulas funcionam',
    'blocos': [
      '- Online, no Google Meet. **Nesta edição não há aulas presenciais.**\n- **3 semanas de aulas, 3 aulas por semana, às 21h** (fuso horário de Angola). Os dias de cada disciplina são anunciados com o horário.\n- Cada aula dura entre 1h30 e 2 horas, conforme a disciplina e o tutor.\n- Turmas pequenas, formadas à medida que os estudantes se inscrevem: uma turma pode começar com poucos estudantes e, quando chega aos 10 a 15, abre-se outra. Uma turma pode juntar estudantes de mais de uma universidade, do mesmo nível e com a mesma cadeira.\n- Recebes o horário, o nome do tutor e o link por email e pelo grupo da tua turma.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '9',
    'titulo': 'O que esperamos de ti',
    'blocos': [
      '- Não partilhes o link da aula com quem não está inscrito.\n- Não graves nem publiques as aulas sem autorização escrita.\n- Trata o tutor e os colegas com respeito. Podemos retirar da aula e do grupo quem não o faça.\n- Não uses o grupo da turma para vender nada nem para publicar dados de colegas.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '10',
    'titulo': 'Materiais e direitos de autor',
    'blocos': [
      'Os exercícios (resolvidos e propostos), as resoluções, os vídeos e as apresentações pertencem à MUKANDA PREPA e aos tutores que os fizeram. Podes usá-los para estudar. Não os podes vender, publicar noutros sites nem distribuir.',
      'Respeitamos a **Lei n.º 15/14, de 31 de Julho** (Lei dos Direitos de Autor e Conexos). Se fores titular de direitos sobre alguma coisa que publicámos sem autorização, escreve para mukandaprepasuporte@gmail.com com a prova: retiramos logo que confirmemos.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '11',
    'titulo': 'O que não garantimos',
    'blocos': [
      '- **Não garantimos aprovação no exame.** O Reforço é apoio ao estudo, não é um resultado comprado.\n- Os tutores preparam as aulas com cuidado, mas não garantimos que a matéria dada cubra tudo o que sai no teu exame. Confirma sempre com o programa da cadeira e com o teu professor na universidade.\n- Podemos mudar horários, tutores ou o formato de uma aula. Avisamos sempre pelos canais oficiais.\n- Se formos nós a cancelar uma aula, repomo-la. Se não for possível repor, aplicam-se as condições do ponto 7.\n- O site pode estar indisponível por manutenção ou por falha de serviços de terceiros.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '12',
    'titulo': 'Alterações e lei aplicável',
    'blocos': [
      'Podemos actualizar estes Termos. Se a mudança for importante, avisamos no site antes de entrar em vigor e, a quem já está inscrito, por email.',
      'Aplica-se a lei da República de Angola. Os litígios que não se resolvam a bem são decididos pelos tribunais competentes de Luanda, salvo regra legal em contrário.',
      '**Nada nestes Termos limita os direitos que a lei angolana te garante** e que não podem ser afastados por contrato.'
    ],
    'parteSeguinte': 'B · Política de Privacidade'
  },
  {
    'n': '13',
    'titulo': 'Quem trata os teus dados',
    'blocos': [
      'O responsável pelo tratamento é a **MUKANDA PREPA** (mukandaprepa.com), a startup angolana de apoio ao estudo descrita no ponto 1. Trabalhamos à distância, com a equipa sobretudo em Luanda.',
      'Para qualquer assunto sobre os teus dados: mukandaprepasuporte@gmail.com ou o WhatsApp +244 945 370 874 (https://wa.me/244945370874).',
      'Esta política aplica-se ao site, aos emails que te mandamos e aos grupos de WhatsApp do Reforço.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '14',
    'titulo': 'Que dados recolhemos e para quê',
    'blocos': [
      {
        'cabecalho': [
          'Dado',
          'Para quê',
          'Obrigatório'
        ],
        'linhas': [
          [
            'Nome completo',
            'Identificar a inscrição e emitir a confirmação',
            'Sim'
          ],
          [
            'Email',
            'Enviar a confirmação, o horário e o link da aula',
            'Sim'
          ],
          [
            'Número de WhatsApp',
            'Pôr-te no grupo da tua turma e falar contigo',
            'Sim'
          ],
          [
            'Universidade e curso',
            'Pôr-te numa turma do teu nível, com um tutor que conhece a tua universidade',
            'Sim'
          ],
          [
            'A cadeira',
            'Saber a que aulas vais',
            'Sim'
          ],
          [
            'Comprovativo da transferência',
            'Confirmar que o pagamento entrou',
            'Sim'
          ]
        ]
      },
      '**Uma palavra sobre o comprovativo.** O comprovativo mostra dados bancários — o nome de quem pagou, o banco e, muitas vezes, parte do número da conta. Usamo-lo só para confirmar o pagamento e para a contabilidade. Se quem paga não és tu, avisa essa pessoa de que nos vais enviar o comprovativo dela.',
      '**O que não pedimos.** Não pedimos dados de saúde, religião, convicções políticas, filiação partidária ou sindical, origem étnica nem vida privada. A lei chama-lhes dados sensíveis e não precisamos de nenhum deles para dar aulas. Se escreveres algum num campo livre, apagamo-lo.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '15',
    'titulo': 'Com que fundamento tratamos os dados',
    'blocos': [
      '- **O teu consentimento**, dado ao marcares a caixa na página de inscrição. A lei exige que seja inequívoco e expresso: por isso a caixa nunca vem marcada de origem e tens de a marcar tu.\n- **Cumprir o que combinámos** — dar-te a aula que pagaste, mandar-te o horário e o link, pôr-te no grupo da tua turma.\n- **Cumprir obrigações legais**, nomeadamente fiscais, e responder a pedidos legítimos de autoridades.',
      'Não fazemos publicidade dirigida com os teus dados e **não tomamos decisões automáticas** sobre ti: quem confirma um pagamento ou distribui uma turma é uma pessoa da equipa.',
      'Podes retirar o consentimento quando quiseres (ponto 20). Retirá-lo não torna ilegal o que foi feito antes, e não apaga o que a lei nos obriga a guardar.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '16',
    'titulo': 'Onde os dados ficam guardados',
    'blocos': [
      '- **Quando envias a inscrição**, ela entra por um **Google Forms** e fica guardada nas ferramentas listadas no ponto 17. O comprovativo que anexas fica no **Google Drive** da MUKANDA PREPA, na conta que recebe o formulário.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '17',
    'titulo': 'Quem mais vê os teus dados',
    'blocos': [
      {
        'cabecalho': [
          'Quem',
          'O quê',
          'Onde fica'
        ],
        'linhas': [
          [
            'A Leadership da MUKANDA PREPA',
            'A inscrição toda, incluindo o comprovativo',
            'Angola'
          ],
          [
            'Google (Forms, Drive, Gmail, Google Meet)',
            'A inscrição e o comprovativo, email, nome e o que enviares por email',
            'Fora de Angola'
          ],
          [
            'WhatsApp (Meta)',
            'Número e nome, no grupo da turma',
            'Fora de Angola'
          ],
          [
            'Meta (Facebook e Instagram), pelo Meta Pixel',
            'Que páginas do site visitas e se carregas em «Inscrever-me», só se aceitares os cookies',
            'Fora de Angola'
          ],
          [
            'Quem aloja o site',
            'Registos técnicos de acesso',
            'Fora de Angola'
          ],
          [
            'O banco',
            'O que consta da transferência',
            'Angola'
          ]
        ]
      },
      '**Não vendemos nem alugamos os teus dados.** Não os usamos para publicidade de terceiros e só os entregamos a uma autoridade quando a lei o exige.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '18',
    'titulo': 'Dados fora de Angola',
    'blocos': [
      'O alojamento do site e alguns dos serviços acima ficam fora de Angola. Por isso, alguns dados são transferidos para outros países.',
      'Fazemos essas transferências nos termos da Lei n.º 22/11 e escolhemos serviços com medidas de segurança e de confidencialidade adequadas.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '19',
    'titulo': 'Quanto tempo guardamos',
    'blocos': [
      'A lei diz que os dados só podem ser guardados o tempo necessário. Estes prazos são uma **proposta** e têm de ser confirmados:',
      {
        'cabecalho': [
          'O quê',
          'Quanto tempo'
        ],
        'linhas': [
          [
            'Dados da inscrição (nome, email, WhatsApp, curso, cadeiras)',
            'Até ao fim da edição e mais 12 meses'
          ],
          [
            'Comprovativo e registo do pagamento',
            'O prazo das obrigações fiscais — [[a confirmar com a contabilidade]]'
          ],
          [
            'Mensagens de WhatsApp e email',
            'Até ao fim da edição e mais 12 meses'
          ],
          [
            'O que a lei obrigue a guardar',
            'Só durante o prazo exigido'
          ]
        ]
      }
    ],
    'parteSeguinte': null
  },
  {
    'n': '20',
    'titulo': 'Os teus direitos',
    'blocos': [
      'Sobre os teus dados, podes:',
      '- **Saber** se temos dados teus, quais são, para que servem e quem os recebe.\n- **Aceder** a esses dados.\n- **Corrigir** o que estiver errado ou incompleto, e **actualizar** o que mudou.\n- **Apagar** ou bloquear, quando não houver razão legal para os manter.\n- **Opor-te** ao tratamento, por razões ponderosas e legítimas ligadas à tua situação.\n- **Retirar o consentimento** a qualquer momento.\n- **Reclamar** à Agência de Protecção de Dados, se achares que não cumprimos.',
      'Pedes por email, para o endereço do ponto 13. **Respondemos o mais depressa possível, no máximo em 30 dias.** Não cobramos nada por isto.',
      'Se não ficares satisfeito com a nossa resposta, podes reclamar à Agência de Protecção de Dados (APD) de Angola.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '21',
    'titulo': 'Se tiveres menos de 18 anos',
    'blocos': [
      'O Reforço é para estudantes do ensino superior. É preciso ter pelo menos 16 anos e, com menos de 18, a autorização do teu encarregado de educação.',
      'A lei angolana de protecção de dados não tem uma regra própria para menores, mas obriga a que a informação seja clara também para eles. Escrevemos este documento a pensar nisso — lê-o com o teu encarregado de educação antes de te inscreveres.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '22',
    'titulo': 'Mensagens e publicidade',
    'blocos': [
      'Com os dados da inscrição, só te mandamos mensagens sobre o Reforço em que te inscreveste: o horário, o link, avisos de mudanças.',
      'Para receberes novidades e promoções tens de aceitar à parte, e podes dizer que não a qualquer momento — é um direito que a lei te dá, e basta responderes a dizer que queres parar.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '23',
    'titulo': 'Cookies, medição de visitas e anúncios',
    'blocos': [
      'O site mede as visitas com o Google Analytics, e os nossos anúncios no Facebook e no Instagram com o Meta Pixel, mas **só depois de dizeres que sim** no aviso que aparece na primeira visita. Enquanto não disseres, o navegador não contacta os servidores da Google nem da Meta.',
      'A tua escolha fica guardada no teu próprio navegador. Podes mudá-la apagando os dados do site.',
      'O Analytics diz-nos quantas pessoas entram, que páginas lêem e de onde vêm. O Pixel diz-nos se quem chegou por um anúncio carregou em «Inscrever-me». Nenhum dos dois nos diz quem tu és, mas a Meta pode associar estes dados à tua conta do Facebook ou do Instagram, segundo as regras dela.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '24',
    'titulo': 'Segurança',
    'blocos': [
      '- **Dentro da MUKANDA PREPA, só a Leadership tem acesso às inscrições** — aos teus dados e ao comprovativo. Mais ninguém da equipa lhes chega.\n- O tutor recebe apenas **uma lista com os nomes dos estudantes da sua turma**. Não tem acesso ao formulário, ao email nem ao comprovativo.\n- Quem tem acesso está obrigado a sigilo, e continua obrigado depois de sair da equipa.\n- Os acessos são revistos quando alguém entra ou sai da equipa.\n- Se houver uma falha de segurança que ponha em risco os teus dados, avisamos-te a ti e à APD, e dizemos-te o que fazer.',
      '**Um aviso honesto:** o WhatsApp e o email não são canais seguros para documentos. Não nos mandes o Bilhete de Identidade nem dados bancários por WhatsApp — nunca te vamos pedir isso.'
    ],
    'parteSeguinte': null
  },
  {
    'n': '25',
    'titulo': 'Alterações a este documento',
    'blocos': [
      'Se mudarmos alguma coisa, publicamos a nova versão nesta página, com a data. Se a mudança for importante para quem já está inscrito, avisamos por email antes de entrar em vigor.',
      'Escreve para mukandaprepasuporte@gmail.com ou fala connosco no WhatsApp.'
    ],
    'parteSeguinte': null
  }
];
