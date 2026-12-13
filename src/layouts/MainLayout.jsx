import { Outlet, useLocation } from 'react-router-dom';
import MetaPagina from '../components/MetaPagina';
import FaixaReforco from '../components/FaixaReforco';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BotaoWhatsApp from '../components/BotaoWhatsApp';
import ContinuarPor from '../components/ContinuarPor';
import { ligacoesDe } from '../config/ligacoes';

export default function MainLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <MetaPagina />
      {/* ESP-25: quem navega por teclado chega ao conteúdo sem ter de passar
          por toda a navegação. Só aparece quando recebe o foco. */}
      <a href="#conteudo" className="saltar-conteudo">Saltar para o conteúdo</a>
      {/* Fica acima da navegação, como no protótipo: é o anúncio da edição
          2027 e tem de ser a primeira coisa que se vê. */}
      <FaixaReforco />
      <Navbar />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
        {/* ESP-43 — montado aqui e não em cada página: assim é o
            src/config/ligacoes.js que decide quem leva bloco, e acrescentar
            uma página nova é acrescentar uma entrada num ficheiro. Nas
            páginas que lá não estão, o componente não desenha nada. */}
        <ContinuarPor paginas={ligacoesDe(pathname)} />
      </main>
      <Footer />
      {/* Depois do rodapé de propósito: é fixo no ecrã, por isso a posição no
          HTML não lhe muda o lugar, mas muda a ordem do teclado — assim é o
          último a receber foco, depois de todo o conteúdo. */}
      <BotaoWhatsApp />
    </>
  );
}
