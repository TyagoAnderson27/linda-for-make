/* Abertura cinematográfica: o vídeo só roda se a pessoa não pediu menos movimento nem economia de dados. */
{
  const v = document.getElementById('cineVideo');
  const poupa = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  if (poupa) { v.removeAttribute('autoplay'); v.preload = 'none'; v.pause(); }
  // fora da tela, pausa para não gastar bateria
  new IntersectionObserver(([e]) => { if (poupa) return; e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }).observe(v);
}
