const menu = document.getElementById('menu');
const links = document.getElementById('links');
function fecharMenu() {
  links.classList.remove('aberto');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir menu');
}
menu.addEventListener('click', () => {
  const aberto = links.classList.toggle('aberto');
  menu.setAttribute('aria-expanded', String(aberto));
  menu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', fecharMenu));
document.addEventListener('keydown', evento => {
  if (evento.key === 'Escape' && links.classList.contains('aberto')) { fecharMenu(); menu.focus(); }
});
document.getElementById('ano').textContent = new Date().getFullYear();
const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduzirMovimento) {
  const texto = 'Estudante de tecnologia';
  const typing = document.getElementById('typing');
  let i = 0;
  function digitar() {
    typing.textContent = texto.slice(0, i++);
    if (i <= texto.length) setTimeout(digitar, 85);
  }
  digitar();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entradas => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.remove('pending');
          observer.unobserve(entrada.target);
        }
      });
    });
    document.querySelectorAll('.reveal').forEach(secao => {
      secao.classList.add('pending');
      observer.observe(secao);
    });
  }
}

// Atualiza a fala do avatar conforme a seção visível.
const falas = { inicio: 'Este sou eu!', sobre: 'Conheça um pouco sobre mim!', habilidades: 'Conheça minhas skills!', projetos: 'Veja alguns de meus projetos!', contato: 'Converse comigo!' };
const falaAvatar = document.getElementById('avatar-fala');
const botaoAvatar = document.getElementById('avatar-toggle');
const secoesAvatar = [...document.querySelectorAll('main section')];
function atualizarAvatar() {
  const referencia = window.innerHeight * 0.45;
  let atual = secoesAvatar[0];
  secoesAvatar.forEach(secao => { if (secao.getBoundingClientRect().top <= referencia) atual = secao; });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5 && window.scrollY > 0) atual = secoesAvatar[secoesAvatar.length - 1];
  if (falaAvatar.textContent !== falas[atual.id]) falaAvatar.textContent = falas[atual.id];
}
let avatarFrame = false;
window.addEventListener('scroll', () => { if (!avatarFrame) { avatarFrame = true; requestAnimationFrame(() => { atualizarAvatar(); avatarFrame = false; }); } }, { passive: true });
window.addEventListener('resize', atualizarAvatar);
botaoAvatar.addEventListener('click', () => { falaAvatar.hidden = !falaAvatar.hidden; botaoAvatar.setAttribute('aria-expanded', String(!falaAvatar.hidden)); botaoAvatar.setAttribute('aria-label', falaAvatar.hidden ? 'Mostrar fala do avatar' : 'Ocultar fala do avatar'); });
atualizarAvatar();
