let frutas = ['Uva', 'Morango', 'Banana', 'Pera', 'Abacaxi'];
console.table (frutas);

for (let contadora = 0; contadora < frutas.length; contadora++) {
  console.log(frutas[contadora]);
}

let frutas = ['Uva', 'Morango', 'Banana', 'Pera', 'Abacaxi'];

// no array a gente sempre passa a posição do indice frutas[indice]
frutas[4]; // Abacaxi

// length é uma propriedade que mostra quantos itens tenho dentro do Array
frutas.length;

/*
for (let contadora = 0; contadora < frutas.length; contadora++) {
  console.log(frutas[contadora]);
}
  */
console.table(frutas);

let ultimo = frutas.pop(); // esse metodo retorna o ultimo item e apaga ele


frutas.push(ultimo); // adiciona um item ao final do Array

console.log(frutas[frutas.length - 1]);

let matriz = [
  ['João', 8.5, 'Aprovado'],
  ['Maria', 9.2, 'Aprovado'],
  ['Pedro', 5.8, 'Reprovado'],
];

console.table(matriz);

console.log(matriz[1][1]);

for (let i = 0; i < matriz.length; i++) {
  for (let j = 0; j < matriz[i].length; j++) {
    console.log(matriz[i][j]);
  }
}

let frutas = ['Uva', 'Morango', 'Banana', 'Pera', 'Abacaxi'];

// no array a gente sempre passa a posição do indice frutas[indice]
frutas[4]; // Abacaxi

// length é uma propriedade que mostra quantos itens tenho dentro do Array
frutas.length;

/*
for (let contadora = 0; contadora < frutas.length; contadora++) {
  console.log(frutas[contadora]);
}
  */

//console.table(frutas);

let ultimo = frutas.pop(); // esse metodo retorna o ultimo item e apaga ele

frutas.push(ultimo); // adiciona um item ao final do Array

// o forEach, é um metodo que percorre cada item do array, retornando ate 3 valores(item, indice, array * QntdItem)

frutas.forEach((x, y, z) => {
  console.log(z);
});

const marca = ['Ford', 'Fiat', 'Ferrari', 'Honda', 'Bmw'];

//Map = Cria um novo array com as alterações que foram feitas. (funciona da mesma forma que o forEach)
const carrosMarca = marca.map((item) => {
  return 'Carros da marca ' + item;
});

const numero = [2, 3, 6, 2.3, 29, 38, 56, 92, 12];

// ele retorna o primeiro valor que for verdadeiro
const numeroMaior20 = numero.find((numero) => {
  return numero == 2.3;
});

numero[3] = 'calango';
// ele retorna o indice que pertencente o item
const posicao = numero.findIndex((numero) => {
  return numero === 'calango';
});

console.log(posicao);

const frutasDois = ['Uva', undefined, null, '', 1, 'Pera', 'Abacaxi'];

let arrayLimpa = frutasDois.filter((fruta) => {
  return fruta;
});

const numeros = [2, 3, 6, 2.3, 29, 38, 56, 92, 12];

// ele filtra um array, e retorna todos que correspondem a condição
let maiorVinte = numeros.filter((item) => {
  return item > 20;
});
console.log(maiorVinte);


maiorVinte.slice()