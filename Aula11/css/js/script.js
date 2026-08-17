const botao = document.getElementById('botao');
const texto = document.querySelector('h2');
const item = document.getElementById('circulo');

window.addEventListener('keydown', handleKeyboard);

function criarCirculo(event) {
  event.preventDefault(); // Previne o comportamento padrão do evento no browser.
  const currentTarget = event.currentTarget; // this
  const target = event.target; // pega aonde o click ocorreu
  const type = event.type;
  const path = event.path;
  console.log(this);
}

function handleKeyboard(event) {
  if (event.key === 'a') {
    document.body.style.backgroundColor = 'blue';
    botao.style.display = 'none';
  } else if (event.key === 'v') {
    document.body.style.backgroundColor = 'red';
  }
}