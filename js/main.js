/*
  main.js — Resolve (site)

  1) Liga todo botão "Baixar" ao link real da Google Play assim que ele existir.
     COMO ATIVAR: depois de publicar o app, cole abaixo o link da página do Resolve na Google Play:
     "https://play.google.com/store/apps/details?id=com.resolveapp.mobile"
     Enquanto estiver vazio, os botões mostram "Em breve na Google Play" e não levam a lugar nenhum,
     de propósito, para nunca levar a pessoa a um link quebrado.

  2) Sombra no cabeçalho ao rolar e animação leve de entrada das seções (desligada para quem
     pede menos movimento no sistema).
*/

const LINK_GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.resolveapp.mobile';

document.querySelectorAll('[data-link-loja]').forEach((link) => {
  if (LINK_GOOGLE_PLAY) {
    link.href = LINK_GOOGLE_PLAY;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = link.classList.contains('botao-baixar-mini') ? 'Baixar' : 'Baixar na Google Play';
    link.removeAttribute('aria-disabled');
    link.classList.remove('botao-baixar-breve');
  } else {
    link.classList.add('botao-baixar-breve');
    link.addEventListener('click', (evento) => evento.preventDefault());
  }
});

(function () {
  const cabecalho = document.querySelector('.cabecalho');
  if (cabecalho) {
    const marcar = () => cabecalho.classList.toggle('rolou', window.scrollY > 8);
    marcar();
    window.addEventListener('scroll', marcar, { passive: true });
  }

  const reduzir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduzir || !('IntersectionObserver' in window)) return;

  const alvos = document.querySelectorAll(
    'section.bloco .container > *:not(.escada-texto):not(.escada-exemplo):not(.faq):not(.faq-texto), .escada-texto, .escada-exemplo, .faq-texto, .faq, .solidario-imagem, .solidario-texto, .golpes-texto, .grade-golpes'
  );
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  alvos.forEach((el) => { el.classList.add('revelar'); observador.observe(el); });
})();
