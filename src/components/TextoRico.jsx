// Formatação simples dos textos das notícias e dos artigos.
//
// Quem escreve não precisa de saber HTML. Basta separar os parágrafos por uma
// linha em branco e usar, no início da linha:
//   "## " → subtítulo
//   "- "  → item de lista
//   "1. " → lista numerada (passos)
//   "> "  → citação ou caixa de destaque
// E, dentro da linha, **assim** → negrito e [[assim]] → ponto por
// decidir, realcado. Os endereços de internet e os e-mails viram
// ligações sozinhos.

const LIGACAO = /(https?:\/\/[^\s<>",;)]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g;
// O negrito e as marcas de "por decidir" partem-se na mesma passagem,
// para o texto não ser percorrido duas vezes.
const MARCAS = /\*\*([^*]+)\*\*|\[\[([^\]]+)\]\]/g;

function comLigacoes(texto) {
  return texto.split(LIGACAO).map((parte, i) => {
    if (i % 2 === 0) return parte;
    const email = !parte.startsWith('http');
    return (
      <a
        key={i}
        href={email ? `mailto:${parte}` : parte}
        {...(email ? {} : { target: '_blank', rel: 'noreferrer' })}
      >
        {parte}
      </a>
    );
  });
}

// O negrito parte-se primeiro: dentro dele ainda pode haver uma ligação,
// e um asterisco não aparece em endereços nenhuns.
// O split de uma expressão com dois grupos devolve, por cada achado,
// os DOIS grupos — um deles undefined. Daí o passo de 3 em 3.
function comMarcas(texto) {
  const partes = texto.split(MARCAS);
  const fora = [];
  for (let i = 0; i < partes.length; i += 3) {
    if (partes[i]) fora.push(comLigacoes(partes[i]));
    if (partes[i + 1]) fora.push(<b key={`b${i}`}>{comLigacoes(partes[i + 1])}</b>);
    if (partes[i + 2]) {
      fora.push(<mark key={`m${i}`} className="por-anunciar">{partes[i + 2]}</mark>);
    }
  }
  return fora;
}

// Para uma linha solta dentro de um <p>, de uma célula ou de um rótulo:
// dá as marcas sem envolver nada. O TextoRico embrulha tudo em
// <div><p>, e um <p> dentro de um <p> é HTML inválido — o navegador
// fecha o primeiro sozinho e o que vem a seguir salta para fora.
export function TextoLinha({ texto }) {
  return <>{comMarcas(String(texto || ''))}</>;
}

export default function TextoRico({ texto, className }) {
  const blocos = String(texto || '')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className={className}>
      {blocos.map((bloco, i) => {
        if (bloco.startsWith('## ')) return <h2 key={i}>{bloco.slice(3)}</h2>;
        if (bloco.startsWith('> ')) {
          return <blockquote key={i}>{comMarcas(bloco.slice(2).replace(/\n> ?/g, ' '))}</blockquote>;
        }
        if (bloco.startsWith('- ')) {
          return (
            <ul key={i}>
              {bloco.split('\n').map((linha, j) => (
                <li key={j}>{comMarcas(linha.replace(/^-\s*/, ''))}</li>
              ))}
            </ul>
          );
        }
        if (/^\d+\.\s/.test(bloco)) {
          return (
            <ol key={i}>
              {bloco.split('\n').map((linha, j) => (
                <li key={j}>{comMarcas(linha.replace(/^\d+\.\s*/, ''))}</li>
              ))}
            </ol>
          );
        }
        return <p key={i}>{comMarcas(bloco)}</p>;
      })}
    </div>
  );
}
