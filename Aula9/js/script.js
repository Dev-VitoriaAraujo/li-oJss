//Dom = Document obejct Model

//getElementBy() = buscar meu elemento pelo ID

const titulo = document.getElementById("titulo")
console.log("titulo")

// seleção de Elementos

// getELementById() = busca meu elemento pelo ID
const titulo = document.getElementById('titulo');

//getElementsByClassName = busca meu elemento pela classe, e retorna todos os elementos que tiver essa classe.
const menu = document.getElementsByClassName('menu');
const item = document.getElementsByClassName('item');

//getElementsByTagName = busca meu elemento pela classe, e retorna todos os elementos que tiver essa classe.
const lista = document.getElementsByTagName('li');

// Array.from() = converte o item para Array
const itemArray = Array.from(item);

//querySelector() = busca qualquer elemento seja pelo ID, Class, Atributo. porem ele retorna somente o primeiro que corresponder
let itens = document.querySelector('#titulo');
const foto = document.querySelector("[src^='./img/foto']");


//querySelectorAll() = busca qualquer elemento seja pelo ID, Class, Atributo. E retorna todos que corresponder ao que foi chamado, retorna como NodeList()
let navItem = menu2.querySelectorAll('li');
console.log(navItem);

let novoArray = Array.from(navItem);