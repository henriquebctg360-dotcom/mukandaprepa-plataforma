import { Link, useParams } from 'react-router-dom';
import './ConteudoDetalhe.css';
import { porId } from '../config/conteudos';
import { TIPOS } from '../config/tiposConteudo';
import PaginaNaoEncontrada from './PaginaNaoEncontrada';
import TextoRico from '../components/TextoRico';
import { useMeta } from '../components/useMeta';

// ESP-05 — página de uma notícia ou de um artigo (/noticias/:id, /artigos/:id).
// ESP-13: o texto completo das notícias vem de src/config/noticias.js. A
// formatação (subtítulos, listas, citações) é feita pelo TextoRico.
export default function ConteudoDetalhe({ tipo }) {
  const { id } = useParams();
  const item = porId(tipo, id);

  // ESP-22: o título e a descrição desta página vêm do próprio conteúdo.
  useMeta({
    // `tituloSeo` só existe onde o título visivel, mais o sufixo da marca,
    // passava dos ~60 caracteres que o Google mostra. O <h1> da página usa
    // sempre o título inteiro.
    titulo: item ? `${item.tituloSeo || item.titulo} · MUKANDA PREPA` : '',
    descricao: item?.descricaoSeo || item?.resumo,
    caminho: `${TIPOS[tipo].rota}/${id}`,
  });

  if (!item) return <PaginaNaoEncontrada />;

  const info = TIPOS[tipo];
  const temTexto = Boolean(item.corpo) && item.corpo.trim() !== (item.resumo || '').trim();

  return (
    <article className="detalhe" style={tipo === 'noticia' && item.cor ? { '--detalhe-cor': item.cor } : undefined}>
      <header className="detalhe__topo">
        <div className="container detalhe__estreito">
          <Link to={info.rota} className="detalhe__voltar">← {info.plural}</Link>
          <div className="detalhe__meta">
            {tipo === 'artigo' && (
              <>
                <span className="detalhe__pill detalhe__pill--azul">{item.materia}</span>
                <span className="detalhe__pill">{item.nivel}</span>
              </>
            )}
            <time>{item.data}</time>
          </div>
          <h1>{item.titulo}</h1>
          <p className="detalhe__resumo">{item.resumo}</p>
          <p className="detalhe__autor">Por {item.autor?.nome}</p>
        </div>
      </header>

      {item.imagem && (
        <div className="container detalhe__estreito">
          <img className="detalhe__imagem" src={item.imagem} alt="" width="1200" height="630" />
        </div>
      )}

      <div className="container detalhe__estreito detalhe__corpo">
        {temTexto ? (
          <TextoRico texto={item.corpo} />
        ) : (
          <p className="detalhe__vazio">
            O texto completo deste {info.nome.toLowerCase()} ainda não foi escrito. É acrescentado
            no campo “Texto completo” da folha de recolha e passa para src/config.
          </p>
        )}
      </div>
    </article>
  );
}
