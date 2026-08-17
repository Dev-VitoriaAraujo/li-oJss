const titulo = document.getElementById('tituloH1');
const p = document.querySelector('p');

// .innerText = retorna o conteudo dentro da tag
console.log(titulo.innerText);

// .classList retorna as classes que esse elemento tem
console.log(titulo.classList);

// .id retorna o ID do elemento
console.log(titulo.id);

console.log(p.clientHeight); // height + padding

console.log(p.offsetHeight); // height + padding + border

console.log(p.scrollHeight); // height total, mesmo dentro do scroll

console.log(p.offsetTop); // retorna a distancia do topo do elemento em relação ao topo da pagina

console.log(p.offsetLeft); //retorna a distancia da esquerda do elemento em relação a esquerda da pagina

//getBoundingClientRect() = Método que retorna um objeto com valores de width, height, distâncias do elemento e mais.
let teste = p.getBoundingClientRect();
console.log(teste);

// Objeto Window
console.log(window.innerWidth); // pega a largura da janela (sem devTools)

console.log(window.outerWidth); // pega a largura da janela incluindo DevTools

console.log(window.innerHeight); // height da janela

console.log(window.outerHeight); // height da janela, incluindo a barra de endereço

console.log(window.pageYOffset); // distância total do scroll vertical

console.log(window.pageXOffset); // distância total do scroll Horizontal

const pequena = window.matchMedia('(max-width: 600px)');
console.log(pequena.matches);

if (pequena.matches) {
  console.log('tela menor que 600px');
} else {
  console.log('tela maior que 600px');
}