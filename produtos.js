/* ============================================================
   PRODUTOS DA LINDA FOR MAKE
   É só este arquivo que muda no dia a dia.

   id      nome curto, sem espaço nem acento, e que não se repete
   nome    o que a cliente lê
   cat     Pele, Olhos, Lábios ou Corpo
   foto    nome do arquivo dentro de imagem/produtos
   cores   opcional: o que a cliente pode escolher, no formato 'nome': 'código da cor'.
           O código é o #xxxxxx que pinta a amostra (aproximado, tirado das fotos).
   tipo    opcional: palavra que aparece na escolha (Cor, Tom, Modelo)
   preco   opcional: só se for diferente do PRECO_UNICO
   foco    opcional: parte da foto que aparece, ex.: '50% 70%'
   novo    true mostra a etiqueta "Novidade"
   esgotado true mostra "Esgotado" e trava o botão
   ============================================================ */
const PRECO_UNICO = 10;

const LOJA = {
  // formas de pagamento que aparecem no pedido
  pagamentos: ['Pix', 'Cartão', 'Dinheiro'],
  // taxa de entrega por bairro. Ex.: { 'Jangurussu': 5, 'Messejana': 8 }. Vazio = "a combinar"
  entregas: {},
  nome: 'Linda for Make',
  whatsapp: '558894740965',   // número que recebe os pedidos: 55 + DDD + número
  avaliar: 'https://www.google.com/search?q=Linda+for+Make+R.+212+112+Jangurussu+Fortaleza+avalia%C3%A7%C3%B5es'   // link da avaliação no Google
};

const PRODUTOS = [
  { id: 'corretivo-lua-neve',  nome: 'Corretivo Lua & Neve', cat: 'Pele', foto: 'corretivo-lua-neve.jpg' },
  { id: 'corretivo-pink21',    nome: 'Corretivo líquido Pink 21 efeito matte', cat: 'Pele', foto: 'corretivo-pink21.jpg', tipo: 'Cor', cores: { '1': '#fac8ad', '2': '#fac3a3', '3': '#f6c7a0', '4': '#ecac89', '5': '#e89d79', '6': '#d3805e' } },
  { id: 'corretivo-silk-skin', nome: 'Corretivo líquido Silk Skin Ruby Rose', cat: 'Pele', foto: 'corretivo-silk-skin.jpg', tipo: 'Tom', cores: { 'CL10': '#f3d7c9', 'CL20': '#e9cdbf', 'CL30': '#e8bea5', 'CL40': '#e7b496' } },
  { id: 'corretivo-phallebeauty', nome: 'Corretivo líquido Phállebeauty', cat: 'Pele', foto: 'corretivo-phallebeauty.jpg', tipo: 'Tom', cores: { '01': '#f9ddbd', '02': '#eec99f', '03': '#dfb382' } },
  { id: 'primer-blur',         nome: 'Face primer efeito blur 4 Angels', cat: 'Pele', foto: 'primer-blur.jpg' },

  { id: 'paleta-ruby-rose',    nome: 'Paleta Ruby Rose de blush, iluminador e sombra', cat: 'Olhos', foto: 'paleta-ruby-rose.jpg', foco: '50% 75%' },
  { id: 'paleta-happy-shine',  nome: 'Paleta de sombras com glitter Happy Shine Febella', cat: 'Olhos', foto: 'paleta-happy-shine.jpg', foco: '50% 72%' },
  { id: 'paleta-such-a',       nome: 'Minipaleta Ruby Rose', cat: 'Olhos', foto: 'paleta-such-a.jpg', tipo: 'Modelo', cores: { 'Forever Pink': '#d77a98', 'Rich Peach': '#d8826e', 'Such a Bomb': '#75666d' } },
  { id: 'henna-makiaj',        nome: 'Henna para sobrancelhas Makiaj', cat: 'Olhos', foto: 'henna-makiaj.jpg', tipo: 'Cor', cores: { 'Castanho escuro': '#4a2c1d', 'Preto': '#1a1514' } },

  { id: 'batom-primavera',     nome: 'Batom bala Primavera Mia Make', cat: 'Lábios', foto: 'batom-primavera.jpg', foco: '50% 70%', tipo: 'Cor', cores: { '1ª da foto': '#cb222c', '2ª da foto': '#a63f45', '3ª da foto': '#b92139', '4ª da foto': '#d93b82', '5ª da foto': '#a31717', '6ª da foto': '#a2532c' } },
  { id: 'batom-star',          nome: 'Batom bastão Star Mahav', cat: 'Lábios', foto: 'batom-star.jpg', tipo: 'Cor', cores: { 'Spice': '#a84b45', 'Rosê': '#be6364', 'Outono': '#882d35' } },
  { id: 'batom-choco-fun',     nome: 'Batom Choco Fun Fenzza', cat: 'Lábios', foto: 'batom-choco-fun.jpg', tipo: 'Cor', cores: { 'Creme de avelã': '#b45c4a', 'Bombom de morango': '#cb5d6a', 'Alfajor': '#a54155', 'Chococino': '#d07971' } },

  { id: 'hidratante-maracuja', nome: 'Hidratante corporal Castilla Maracujá', cat: 'Corpo', foto: 'hidratante-maracuja.jpg', foco: '50% 70%' },
  { id: 'hidratante-ameixa',   nome: 'Hidratante corporal Castilla Ameixa', cat: 'Corpo', foto: 'hidratante-ameixa.jpg', foco: '50% 70%' },
  { id: 'hidratante-sublime',  nome: 'Hidratante corporal Castilla Sublime', cat: 'Corpo', foto: 'hidratante-sublime.jpg', foco: '50% 70%' },
  { id: 'locao-doce-moo',      nome: 'Loção hidratante Doce Moo Apinil', cat: 'Corpo', foto: 'locao-doce-moo.jpg' },
  { id: 'body-fascinio',       nome: 'Body splash Castilla Fascínio 100 ml', cat: 'Corpo', foto: 'body-fascinio.jpg' },
  { id: 'body-love',           nome: 'Body splash Castilla Love 100 ml', cat: 'Corpo', foto: 'body-love.jpg' },
  { id: 'body-luxo',           nome: 'Body splash Castilla Luxo 100 ml', cat: 'Corpo', foto: 'body-luxo.jpg' }
];
