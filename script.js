const contador = document.getElementById('contador');
const btnIncrementar = document.getElementById('btn-incrementar');
const btnDecrementar = document.getElementById('btn-decrementar');

let valor = 0;

btnIncrementar.addEventListener('click', function() {
  valor = valor + 1;
  contador.textContent = valor;

  if (valor >= 10) {
    contador.style.color = 'red';
  }
});

btnDecrementar.addEventListener('click', function() {
  valor = valor - 1;
  contador.textContent = valor;

  if (valor < 10) {
    contador.style.color = 'white';
  }
});