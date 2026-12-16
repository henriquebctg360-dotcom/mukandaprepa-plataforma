# MUKANDA PREPA — Site institucional

Código do site **mukandaprepa.com** (React 19 + Vite + React Router).

O ramo **`main`** é a nova versão do site, pronta para publicar. É aqui que se trabalha.

| Ramo | Conteúdo |
|---|---|
| `main` | A nova versão do site, com as 47 especificações aplicadas |
| `prototipo` | O mesmo conteúdo; é o ramo onde o protótipo foi construído |
| `fernanda/versao-setembro-2026` | A versão que a Fernanda Vilinga construiu em Setembro. Guardada, não se apaga |
| etiqueta `producao-2026-08-16` | A versão que esteve no cPanel, para poder voltar atrás |

- **Site navegável:** https://mukandaprepa-prototipo.vercel.app
- **O que mudou e porquê:** [`docs/ESPECIFICACOES.md`](docs/ESPECIFICACOES.md) — as 47 especificações, com o pedido, a decisão, o que mudou e o que ficou em aberto.

## Correr localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera dist/
npm run lint
```

## Antes de publicar — ler isto

1. **O `vercel.json` manda não indexar.** O cabeçalho `X-Robots-Tag: noindex, nofollow` existe para o endereço de pré-visualização no Vercel não aparecer no Google. **O cPanel não lê este ficheiro**, por isso não há nada a fazer — mas se algum dia o site for publicado no Vercel, esse cabeçalho tem de sair primeiro, senão o Google nunca indexa nada.
2. ~~Levar o `public/.htaccess`~~ — vai sozinho dentro de `dist/`, e a publicação pára com erro se faltar.
3. **Guardar uma cópia** do que está no cPanel antes de substituir.
4. ~~Ligar a compressão e a cache no cPanel~~ — já vai no `public/.htaccess`: compressão, cache de um ano para ficheiros com nome versionado e nenhuma cache para o `index.html`.
5. ~~Inscrever no Google Search Console~~ — feito (ESP-32): propriedade de prefixo a 11 Nov 2026, propriedade de domínio a 14 Nov 2026. **Duas coisas que não se apagam**, ou a Google deixa de reconhecer o site: o ficheiro `public/googled0d18e1fd63ac327.html`, na raiz, e o registo TXT `google-site-verification=…` na zona DNS do cPanel (que fica ao lado do TXT do SPF — esse nunca se substitui, é o que faz o e-mail funcionar).
6. ~~Testar a partilha no WhatsApp~~ — feito a 14 Nov 2026 (ESP-40). Dois cuidados para a próxima vez: **a imagem de partilha tem nome fixo**, por isso quando mudar muda-se também o número no nome (`-v2`, `-v3`…) e as três referências, senão as caches servem a antiga; e **o que importa tem de caber no quadrado central da imagem**, porque no computador o WhatsApp mostra uma miniatura quadrada e corta as pontas.
7. **Medir com o PageSpeed Insights** — em pagespeed.web.dev, à mão: a API da Google deixou de servir pedidos sem chave de projecto. Medido no navegador a 14 Nov 2026: servidor a responder em 216 ms, 268 kB na primeira visita, página completa numa visita repetida em 264 ms.

## Onde vivem os conteúdos

Nada está escrito dentro das páginas. Para publicar ou corrigir, editam-se estes ficheiros e faz-se um build novo:

| Ficheiro | O quê |
|---|---|
| `src/config/noticias.js` | Notícias, com o texto completo |
| `src/config/artigos.js` | Artigo-modelo dos professores. **Fora do site desde a ESP-44** — as rotas reencaminham para o Blog, e o interruptor `ARTIGOS_VISIVEIS` já não chega para as trazer de volta |
| `src/config/equipa.jsx` | Equipa, cargos e fotografias |
| `src/config/depoimentos.js` | Depoimentos dos estudantes |
| `src/config/estatisticas.js` | Números da edição 2026 |
| `src/config/recursos.js` | Recursos gratuitos |
| `src/config/contactos.js` | Telefone, e-mails, redes sociais e link da Comunidade |
| `src/config/ligacoes.js` | Para onde cada página manda a seguir, no bloco "Continua por aqui" |
| `src/config/seo.js` | Título e descrição de cada página. O `vite.config.js` lê daqui o título do `index.html` e os dados estruturados — não se escreve nada disso à mão |
| `src/config/analytics.js` | Identificador do Google Analytics (`G-XXXXXXXXXX`) e consentimento |
| `src/config/reforco.js` | Reforço Universitário: cadeiras, tutores, exercícios resolvidos e perguntas |

**De onde vêm os materiais dos tutores do Reforço.** Não estão no repositório: só entram as imagens já reduzidas, em `public/`. Os originais ficam em `DOCUMENTOS RECENTES/Projetos/Reforço Universitário/`, uma pasta por tutor:

| Tutor | Pasta | O que se usou |
|---|---|---|
| Marcelino Sanana (Cálculo I) | `Desafios-Marcelino-Sanana/` | `Fotos/marcelino-fundo-neutro.jpg` → `reforco-tutor-marcelino.webp`; `Desafio-11/03-Correcao/` → `reforco-resolucao-11-1…5.webp` e `reforco-exercicio-matematica-11.webp` |

**Descrição do Marcelino Sanana** (corrigida a 16/12/2026): «Estudante do 2.º ano de Engenharia Electrotécnica · ISPTEC». Os materiais dele diziam «Professor de Matemática e Física · 2.º ano de Eng. Electrotécnica no ISPITEC». A correcção está em `05-Modelo/desafio-11.json` e `desafio-12.json`, e a capa da resolução e a publicação dos Desafios 11 e 12 foram geradas de novo. As outras peças não têm a descrição e ficaram como estavam. Se ele fizer novos desafios, usar esta descrição.

O texto longo das notícias e dos artigos usa marcas simples, tratadas por `src/components/TextoRico.jsx`: `## ` subtítulo, `- ` lista, `1. ` passos numerados, `> ` destaque. Endereços e e-mails viram ligações sozinhos.

**Cada página tem o seu HTML.** A compilação gera um ficheiro por página, com o título, a descrição, a canónica e as etiquetas de partilha próprias (ESP-46, no `vite.config.js`). Uma página nova entra sozinha se estiver no `seo.js` ou nas notícias — mas **também tem de ser acrescentada ao sitemap**.

**O `sitemap.xml` é escrito à mão.** Quando houver páginas ou notícias novas, é preciso acrescentá-las a `public/sitemap.xml`.

## Configuração

`.env.production` define `VITE_APP_URL`. As variáveis `VITE_*` **não são segredos**: vão sempre parar ao JavaScript que o navegador descarrega. **Nunca** colocar chaves, senhas ou tokens neste projecto.

O site não tem backend: não há contas, autenticação nem formulários que enviem dados. O contacto faz-se por WhatsApp e por e-mail.

## Publicação

O site vive no **cPanel da Fluxo**, no domínio principal, servido de `/home/mukandaprep/public_html`.

**Não se enviam zips.** Sempre que alguma coisa entra no ramo `main`, o GitHub compila o site e envia a pasta `dist/` por SFTP para o cPanel. O painel não tem Terminal, por isso não há maneira de correr `npm run build` no servidor — quem compila é o GitHub. O ficheiro que trata disto é [`.github/workflows/publicar.yml`](.github/workflows/publicar.yml).

### Configurar, uma vez

O alojamento não oferece contas de FTP, mas oferece **SSH com chave** — e é melhor assim: a chave é mais segura do que uma palavra-passe e não viaja em cada ligação.

**1. No cPanel** — *SSH Access* → *Manage SSH Keys*:

1. **Generate a New Key.** Nome à escolha (por exemplo `github`), **sem passphrase** — o GitHub tem de a usar sozinho, sem ninguém para a escrever.
2. Na lista das chaves públicas, carregar em **Manage** → **Authorize**. Sem este passo a chave não serve para nada.
3. Na lista das chaves privadas, **View/Download** e copiar o conteúdo todo, desde o `-----BEGIN` até ao `-----END`.

**2. No GitHub** — *Settings → Secrets and variables → Actions*:

| Tipo | Nome | Valor |
|---|---|---|
| **Secret** | `SSH_CHAVE_PRIVADA` | a chave privada, inteira, com as linhas `BEGIN` e `END` |
| Variable | `SSH_SERVIDOR` | `mukandaprepa.com` (ou `102.219.126.171`) |
| Variable | `SSH_UTILIZADOR` | `mukandaprep` |
| Variable | `SSH_PORTA` | `22`, salvo se o alojamento indicar outra |
| Variable | `SSH_PASTA` | `public_html` |

Só a chave é *secret*; o resto são *variables*, que ficam à vista no painel e ajudam a perceber o que está configurado.

**A chave privada escreve-se no GitHub e mais lado nenhum.** Não entra no código, nem em mensagens, nem em documentos. Se algum dia for exposta, basta apagar a chave pública no cPanel e gerar outra.

### Publicar

Entrar com alterações no `main`. É tudo. Para acompanhar ou repetir: separador **Actions** do repositório — o botão *Run workflow* publica outra vez sem ser preciso mudar código.

No fim, a publicação confirma sozinha que `https://www.mukandaprepa.com/` responde.

### Dois cuidados

- **A app está em manutenção, por dois ficheiros dela.** Dentro de `public_html/app.mukandaprepa.com` há um `.htaccess` e um `manutencao.html` que respondem 503 a tudo (ESP-47). Não são do site nem vêm daqui: o envio nunca lhes toca, porque não apaga nada. Para repor a app, apagam-se os dois.
- **Nunca apagar o conteúdo de `public_html` de uma vez.** O cPanel criou lá dentro as pastas `api.mukandaprepa.com` e `app.mukandaprepa.com`. O envio é um espelho **sem apagar**: acrescenta e substitui, nunca remove o que não conhece.
- **O `.htaccess` tem de ir.** É ele que faz as rotas do React funcionarem, liga a compressão e define a cache. A publicação pára com erro se ele não estiver em `dist/`.

### Notas sobre este alojamento

- **Não há Terminal** no painel, por isso não se compila no servidor. Quem compila é o GitHub.
- **Não há contas de FTP** disponíveis — daí o SSH.
- **As cópias de segurança automáticas estão desligadas** pelo administrador do servidor. Antes de uma mudança grande, vale a pena descarregar uma cópia em *Backup → Download a Home Directory Backup*.
