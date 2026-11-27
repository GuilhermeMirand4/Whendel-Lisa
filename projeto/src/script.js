const btnTema = document.getElementById('btn-tema');
btnTema.addEventListener('click', function () {
  document.body.classList.toggle('escuro');
});

const btnCuriosidades = document.getElementById('btn-curiosidades');
const lista = document.getElementById('lista');
btnCuriosidades.addEventListener('click', function () {
  lista.classList.toggle('hidden');
});

const foto = document.getElementById('foto');
const btnFoto = document.getElementById('btn-foto');
let fotoAtual = 1;
btnFoto.addEventListener('click', function () {
  if (fotoAtual === 1) {
    foto.src = '../images/foto2.jpg';
    fotoAtual = 2;
  } else {
    foto.src = '../images/foto1.jpg';
    fotoAtual = 1;
  }
});

const btnCurtir = document.getElementById('btn-curtir');
const contadorEl = document.getElementById('contador');
let contador = 0;
btnCurtir.addEventListener('click', function () {
  contador++;
  contadorEl.textContent = contador;
});

const botoesNav = document.querySelectorAll('.btn-nav');
botoesNav.forEach(function (botao) {
  botao.addEventListener('click', function () {
    const idDestino = botao.getAttribute('data-destino');
    const secao = document.getElementById(idDestino);
    secao.scrollIntoView({ behavior: 'smooth' });
  });
});

const frases = [
  '"A única maneira de fazer um excelente trabalho é amar o que você faz."',
  '"Inovação distingue um líder de um seguidor."',
  '"Design não é apenas como parece. Design é como funciona."',
  '"Continue com fome, continue bobo. (Stay hungry, stay foolish.)"'
];
const btnFrase = document.getElementById('btn-frase');
const textoFrase = document.getElementById('frase');
let indiceFrase = 0;
btnFrase.addEventListener('click', function () {
  indiceFrase++;
  if (indiceFrase >= frases.length) {
    indiceFrase = 0;
  }
  textoFrase.textContent = frases[indiceFrase];
});

const btnTopo = document.getElementById('btn-topo');
window.addEventListener('scroll', function () {
  if (window.scrollY > 200) {
    btnTopo.classList.remove('hidden');
  } else {
    btnTopo.classList.add('hidden');
  }
});
btnTopo.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});