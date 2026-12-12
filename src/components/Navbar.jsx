import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ARTIGOS_VISIVEIS } from '../config/artigos';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [blogOpen, setBlogOpen] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mudar de página fecha o menu; senão ficava aberto por cima do conteúdo.
  //
  // Isto estava num useEffect e o eslint recusava-o, com razão: um efeito que
  // só muda estado corre DEPOIS de o ecrã ser pintado, por isso havia um
  // instante em que a página nova já estava desenhada com o menu ainda aberto
  // por cima. Comparar aqui, durante o render, fecha-o antes de se ver.
  //
  // É o padrão que a documentação do React chama "ajustar estado quando uma
  // prop muda": guarda-se o caminho anterior e compara-se. O React reinicia o
  // render imediatamente, sem pintar o intermédio.
  const [caminhoAnterior, setCaminhoAnterior] = useState(pathname);
  if (pathname !== caminhoAnterior) {
    setCaminhoAnterior(pathname);
    setMenuAberto(false);
  }

  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') setMenuAberto(false); };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Mesma composição do componente Brand da app: o ícone oficial ao
            lado do nome em duas linhas. Antes era uma imagem única (01.png)
            de 1920x720, que a 36px de altura deixava o nome quase ilegível. */}
        <Link to="/" className="navbar__logo">
          <img src="/logo-icon.png" alt="" width="256" height="256" className="navbar__logo-img" />
          <span className="navbar__logo-nome">MUKANDA<br />PREPA</span>
        </Link>

        {/* Abaixo de 1023px os links eram apenas escondidos e não havia nada
            no lugar — o site ficava sem navegação em telemóvel e tablet. */}
        <button
          className="navbar__toggle"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          onClick={() => setMenuAberto((a) => !a)}
        >
          {menuAberto ? '\u2715' : '\u2630'}
        </button>

        <nav className={`navbar__links${menuAberto ? ' navbar__links--aberto' : ''}`}>
          <Link to="/">Início</Link>
          {/* É o produto que está a abrir — fica em segundo, antes do
              Sobre, e não escondido num submenu. Sai da barra quando a
              edição 2027 fechar. */}
          <Link to="/reforco-universitario" className="navbar__destaque">
            Reforço Universitário
          </Link>
          <Link to="/sobre">Sobre</Link>

          <div
            className="navbar__dropdown"
            onMouseEnter={() => setBlogOpen(true)}
            onMouseLeave={() => setBlogOpen(false)}
          >
            <Link to="/blog" className="navbar__dropdown-trigger">
              Blog <span className="navbar__caret">&#9662;</span>
            </Link>
            {blogOpen && (
              <div className="navbar__megamenu">
                <Link to="/maratonas">Maratonas 2026</Link>
                <Link to="/aulas-online">Aulas Online 2026</Link>
                <Link to="/noticias">Not&iacute;cias</Link>
                {ARTIGOS_VISIVEIS && <Link to="/artigos">Artigos</Link>}
              </div>
            )}
          </div>

          <Link to="/contactos">Contactos</Link>

          {/* O botão fica DENTRO do menu, como no protótipo, e não em
              .navbar__actions: abaixo de 1023 px as acções escondem-se e
              os links viram painel, por isso é aqui que ele acompanha a
              navegação no telemóvel. À vista na barra também não fazia
              falta — a faixa laranja no topo já tem o mesmo apelo. */}
          <Link to="/inscricao" className="btn btn-primary navbar__inscrever">
            Inscrever-me
          </Link>
        </nav>

        {/* ESP-21: saiu o botão "Entrar na app". Enquanto a app estiver em
            manutenção não se anuncia na barra — a página inicial e a secção
            "Ponto de situação" explicam a situação e levam lá quem quiser
            saber mais. Quando a app mobile sair, entra aqui um botão novo
            com as ligações às lojas, dentro de um .navbar__actions — o CSS
            dessa classe continua no Navbar.css à espera.

            O <div> vazio que aqui estava saiu: no .navbar__inner, que é
            space-between, ele contava como terceiro item e empurrava os
            links para o meio. A barra ficava com 219 px de nada à direita
            e o "Inscrever-me" a flutuar, em vez de encostar à margem como
            no protótipo. */}
      </div>
    </header>
  );
}
