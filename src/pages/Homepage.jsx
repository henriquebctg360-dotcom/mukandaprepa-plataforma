import HeroReforco from '../components/hero/HeroReforco';
import { NumerosEdicao } from '../components/Edicao2026';
import {
  SobreNosHome,
  SituacaoHome,
  NoticiasHome,
  RecursosHome,
  TestemunhosHome,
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
export default function Homepage() {
  return (
    <>
      {/* A hero passou a ser o Reforço Universitário 2027: as inscrições
          estão abertas e as aulas começam a 10 de Janeiro. A anterior,
          <Hero /> → HeroNumeros, contava a fase gratuita de 2026 no
          passado; continua no projecto, em components/hero/. */}
      <HeroReforco />
      {/* Os números de 2026 não se perdem com a troca: vêm aqui, no mesmo
          componente que as páginas Maratonas e Aulas Online já usam. */}
      <NumerosEdicao
        titulo="O que fizemos na edição 2026"
        chaves={['estudantes', 'maratonas', 'participacoes', 'aulas']}
      />
      <SobreNosHome />
      <SituacaoHome />
      <NoticiasHome />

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
    </>
  );
}
