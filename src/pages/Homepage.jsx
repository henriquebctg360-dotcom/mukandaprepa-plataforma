import HeroReforco from '../components/hero/HeroReforco';
import { NumerosEdicao } from '../components/Edicao2026';
import {
  PorqueReforcoHome,
  TutoresHome,
  ContagemHome,
} from '../components/home/ReforcoNaHome';
import { NovidadesHome, TestemunhosHome } from '../components/home/NovidadesHome';
import {
  SobreNosHome,
  RecursosHome,
  PerguntasHome,
  ComunidadeHome,
} from '../components/home/SeccoesHome';

// ESP-03 — a página inicial passa a ser uma landing page informativa.
//
// Saíram (os componentes continuam no projecto):
//   - Pilares (Maratonas Online, Aulas ao Vivo, Exames Passados)
//   - MaratonaCountdown (continua a ser usado na página Maratonas)
//   - PlanosPreview (a fase gratuita já é contada na hero)
//   - SobreResumo (substituído por SobreNosHome)
//   - CtaFinal "Começa hoje, é grátis!" (substituído por ComunidadeHome)
//   - ParceirosHome (ESP-14: ainda não há parceiros)
//   - ArtigosHome (ESP-19: os professores ainda não escreveram os artigos)
//
// Dez/2026 — a inicial passa a anunciar o Reforço Universitário 2027,
// sem deixar de ser a inicial da empresa.
//
// Os anúncios apontam directamente para /reforco-universitario, por isso
// esta página não precisa de fechar a inscrição: recebe quem vem de uma
// pesquisa, da edição de 2026 ou do passa-palavra, e tem de responder a
// duas perguntas por ordem — "o que está a abrir?" e "posso confiar
// nestes?". Daí a ordem: o Reforço primeiro (herói, porquê, tutores),
// a prova da casa a seguir (números de 2026, quem somos, notícias,
// recursos, testemunhos), e a contagem no fim, quando já há motivo para
// agir.
//
// Saiu a SituacaoHome, "O que está a acontecer na MUKANDA PREPA": era
// um aviso de que a app web está em manutenção. Ao lado de "inscreve-te,
// 7.000 Kz" dizia ao mesmo tempo "estamos parados" e "paga agora". O
// componente fica no projecto e a página /entrar-na-app continua a
// explicar a manutenção a quem a procura.
export default function Homepage() {
  return (
    <>
      {/* A hero passou a ser o Reforço Universitário 2027: as inscrições
          estão abertas e as aulas começam a 10 de Janeiro. A anterior,
          <Hero /> → HeroNumeros, contava a fase gratuita de 2026 no
          passado; continua no projecto, em components/hero/. */}
      <HeroReforco />
      <PorqueReforcoHome />
      <TutoresHome />

      {/* Os números de 2026 não se perdem com a troca: vêm aqui, no mesmo
          componente que as páginas Maratonas e Aulas Online já usam. E
          caem bem neste sítio — são a primeira prova de que a casa já fez
          alguma coisa, logo a seguir à promessa. */}
      <NumerosEdicao
        titulo="O que fizemos na edição 2026"
        chaves={['estudantes', 'maratonas', 'participacoes', 'aulas']}
      />
      <SobreNosHome />
      {/* Dez/2026 — as novidades e os testemunhos passaram à forma do
          protótipo. As anteriores, NoticiasHome e TestemunhosHome, ficam
          em SeccoesHome.jsx. */}
      <NovidadesHome />

      {/* ESP-19: a secção dos artigos saiu — os professores ainda não os escreveram. */}
      <div className="container home-nota-removida">
      </div>

      <RecursosHome />
      <TestemunhosHome />

      {/* ESP-14: a secção "Quem caminha connosco" saiu — ainda não há parceiros. */}
      <div className="container home-nota-removida">
      </div>

      <PerguntasHome />
      <ComunidadeHome />
      <ContagemHome />
    </>
  );
}
