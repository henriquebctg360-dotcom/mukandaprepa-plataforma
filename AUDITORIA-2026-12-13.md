# Auditoria do site — 13 de Dezembro de 2026

15 rotas verificadas a 1280 px e a 375 px, mais a página de erro e uma
página de notícia. **Faltam 2 dias para a ida ao ar e 28 para a primeira aula.**

Corrigi o que era claramente defeito. O resto está listado para decidir.

---

## 1. Corrigido nesta ronda

### A Missão cortava texto no telemóvel
Era a única página do site com 442 px de conteúdo dentro de um ecrã de 375.
Os «valores» dos quatro cartões não são números, são palavras — «Comunidade»,
«No telemóvel» — e a 36 px a mais longa pede 242 px de largura. Duas colunas
num ecrã de 375 dão 160 cada, e as palavras saíam do cartão.

Passa a uma coluna abaixo dos 600 px. No computador fica igual.

### A notícia do lançamento não estava no sitemap
Das sete notícias, seis estavam listadas. A que faltava era a do Reforço
Universitário — a do lançamento. Sem ela, o Google não a descobre.

---

## 2. Incoerências

### Dois endereços de email, sem regra visível
| Onde | Email |
|---|---|
| Rodapé, em todas as páginas | `mukandaprepa@gmail.com` |
| Contactos (botão «Enviar e-mail») | `mukandaprepasuporte@gmail.com` |
| Termos, 4 das 5 menções | `mukandaprepasuporte@gmail.com` |
| Termos, 1 menção | `mukandaprepa@gmail.com` |

Os dois estão em `config/contactos.js`, por isso é intencional. Mas o estudante
vê os dois e não sabe qual usar — e no ponto 1 dos Termos aparecem ambos na
mesma frase. Vale a pena decidir qual é o canal oficial para o Reforço.

### «Professores» onde o resto do site diz «tutores»
O cartão da Missão diz «Estudantes e **professores** lado a lado». A regra da
casa é que são tutores — estudantes avançados. Noutros sítios da Missão
«professores» refere-se ao sistema de ensino em geral, o que é aceitável; este
é sobre a MUKANDA PREPA.

---

## 3. Por decidir — sete marcadores a laranja, visíveis no site

| Página | O que está marcado |
|---|---|
| Início | «Data **a anunciar**» no cartão da app mobile |
| Reforço | «**tutor a anunciar**» no cartão de Cálculo I |
| Termos | «data de entrada em vigor **a anunciar**» — logo no cabeçalho |
| Termos | três «**a anunciar**» no corpo |
| Termos | «**a confirmar com a contabilidade**» |

O dos Termos no cabeçalho é o mais sensível: é o documento que o estudante
aceita ao inscrever-se, e diz que ainda não entrou em vigor.

---

## 4. Decisões de conteúdo pendentes

### Seis das nove cadeiras não têm tutor
Anunciadas: Análise Matemática I e II, Cálculo I e II, Contabilidade Geral I e
II, Física, Química, Biologia.

Confirmados: **Roberto Costa** (Contabilidade Geral I), **Manuel Kimbari**
(Análise Matemática I), **Cornélio Catuca** (Química). O Marcelino Sanana está
no ficheiro sem cadeira atribuída, e por isso não aparece.

A página já diz «Já têm tutor; nas outras estamos a fechar o nome», o que é
honesto. Mas faltam 28 dias e são seis cadeiras a abrir inscrições sem quem as
dê.

### O IBAN e o nome da titular num site indexável
A página de inscrição mostra `AO06 0040 0000 0517 8169 1015 0`, o Multicaixa
Express `928 448 775` e a titular **Mariana Baptista**. No protótipo a página
tinha `noindex`; em produção vai ser indexada pelo Google. Foi escolha
consciente, mas convém reconfirmar antes de 15/12.

### A credencial do Manuel Kimbari
O site diz «Estudante de Economia · UAN». O slide do protótipo diz «Estudante
**do 1.º ano** de Economia». E ele dá Análise Matemática I, que é cadeira do
1.º ano, enquanto os banners prometem «tutores que já fizeram a cadeira».

### Os Termos prometem «as provas da tua universidade», duas vezes
Com tutores de uma só universidade confirmada, é uma promessa difícil de
cumprir para quem vem de outra.

### Datas que calham ao domingo
10/01/2027 e 31/01/2027 são domingos. Parece deliberado — aulas às 21h ao
domingo —, mas nunca foi dito em lado nenhum.

### «Inscrições abertas» antes de 15/12
Os Termos dizem «As inscrições abrem a **15/12/2026**», e a faixa do topo já
diz «Inscrições abertas». Só é coerente se a publicação for mesmo a 15 ou
depois. **Hoje é 13.**

---

## 5. Anomalias menores

### Títulos longos de mais para o Google (cortados acima de ~62 caracteres)
- `/termos-reforco` — 73
- `/reforco-universitario` — 64
- notícia da Maratona Nacional — 64
- notícia da fase gratuita — 66

### Descrições longas de mais (cortadas acima de ~158)
- `/reforco-universitario` — 174
- notícia da app mobile — 169
- notícia da fase gratuita — 164

### O título da página inicial não menciona o Reforço
Continua «Exame de acesso à universidade em Angola». A página abre com o
Reforço desde a semana passada. Mudá-lo mexe no posicionamento que já tem, por
isso não lhe toquei.

### Quatro páginas saltam de h1 para h3
Maratonas, Aulas Online, Recursos e Notícias. Não quebra nada, mas um leitor de
ecrã anuncia uma hierarquia com um degrau a faltar.

### O banner de comparação tem um `alt` de 380 caracteres
Como a imagem é um link, esse texto passa a ser o nome do link: quem usa leitor
de ecrã ouve os 380 caracteres de uma vez. Um `alt` mais curto no `<img>`, com
a descrição longa noutro sítio, resolvia.

### O contraste dos botões do site inteiro
Os botões laranja medem **2,78** e os de linha **4,43**, ambos abaixo dos 4,5
habituais para texto legível. Não é defeito de uma página — é o laranja da
marca com texto branco, e mexer nisso muda o aspecto de tudo.

*(O caso grave de 1,60 na inscrição já foi corrigido ontem.)*

### A página inicial tem 14,4 ecrãs no telemóvel
A dos Termos tem 19,5 e a do Reforço 12,4. Para os Termos é natural; para a
inicial é muito para quem chega pelo Instagram num telemóvel.

---

## 6. O que está bem

- **Consola limpa** em todas as rotas, nos dois tamanhos.
- **Nenhuma imagem em falta**, nenhuma sem `alt`, nenhuma sem dimensões
  declaradas.
- **Nenhuma ligação interna quebrada.** Todos os `target="_blank"` levam `rel`.
- **Um `<h1>` por página**, sempre.
- A página de erro 404 funciona e tem título próprio.
- **Data e preço coerentes** em todo o site: 10 de Janeiro de 2027, 7.000 Kz
  por cadeira — verificado em 20 sítios diferentes.
- Números da edição 2026 coerentes entre páginas: 166 estudantes, 22 maratonas,
  15 aulas.
- `lang="pt"`, link para saltar ao conteúdo, foco visível em todos os elementos
  focáveis.
- O build gera 21 páginas com `<head>` próprio e canónica correcta.
- Depois das correcções, **nenhuma página rola na horizontal** no telemóvel.
