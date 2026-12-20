# Linda for Make: catálogo

Para ver, abra o `index.html` no Chrome.

- `produtos.js`: produtos, preços e WhatsApp. É o arquivo do dia a dia.
- `imagem/produtos/`: fotos dos produtos.
- `loja.js`: sacolinha, busca, horário e envio do pedido.
- `estilo.css`: cores e visual.
- `index.html`: textos da página.

## Colocar um produto novo
1. Salve a foto em `imagem/produtos/`, com nome sem espaço nem acento.
2. Em `produtos.js`, copie a linha de um produto parecido, cole embaixo e troque `id`, `nome`, `cat` e `foto`.

## Acabou um produto
Coloque `esgotado: true` na linha dele. Para voltar a vender, apague.

## Cores para escolher
Na linha do produto, em `cores`, cada opção tem o nome e o código da cor: `{ 'Spice': '#a84b45', 'Outono': '#882d35' }`.
Acabou uma cor, apague a opção. Para achar o código de uma cor nova, pesquise "seletor de cores" no Google.

## Link da avaliação
Fica em `produtos.js`, em `avaliar`.

## Pagamento e entrega
Em `produtos.js`, dentro de `LOJA`:
- `pagamentos`: as opções que a cliente vê.
- `entregas`: taxa de cada bairro, como `{ 'Jangurussu': 5, 'Messejana': 8 }`. Vazio, aparece "a combinar".

## Antes de publicar
No `index.html`, colocar o endereço completo do site na linha do `og:image` (é a foto que aparece quando o link é compartilhado).
