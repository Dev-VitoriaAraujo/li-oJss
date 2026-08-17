// Numeros
var idade = 24;
var gols = 1000;
var pi = 3.14;
var exp = 2e10; //20000000000


//Operadors Aritméticos
var soma = 100 + 50; //150
var subtracao = 200 - 30; // 170
var multiplicacao = 10 * 5; //50
var divisao = 500 / 2; //250
var expoente = 2 ** 4; //16
var modulo = 14 % 5; //4 
console.log(multiplicacao) 

//Operadores Aritmético {strings}

var soma = "100" + 50; //10050
var subtracao = '100' - 20; // 80
var multiplicacao = "100" * "2"; //50
var divisao = "100 camisas" / 2 //Nan (Not a Number)
console.log(soma)

// A ordem importa 
var total1 = 20 + 5 * 2; // 30 
var total2 = (20 + 5) * 2; //50
var total3 = 20 / 2 * 5; //50
var total4 = 10 + 10 * 2 + 20 / 2; //40
var incremento = 5;
console.log(incremento)

var idade = "20";
let frase = false;
console.log(+frase)

var total = 10 + 5 * 2 / 2 + 20; //35
console.log(total)

var divisao2 = "50 cartas" / 10
console.log(divisao2)

var soma2 = 100 + 50;
console.log(soma2)

var incremento2 = 10;
console.log(incremento2)

var numero = '80';
var unidade = 'kg';
var peso = numero / 2;
var pesoPorDois = peso + unidade
console.log(pesoPorDois)

//Operadores comparação
/**
 *  > = sinal de maior 
 *  < = sinal de menor
 * <=  = sinal menor/igual
 * >=  = sinal maior/igual
 */

var numero = 10;
var numero = 20;

primeiro > segundo = false;
primeiro < segundo = true;
primeiro >= segundo = false;
primeiro <= segundo = true;

/** Operadores de igualdade
  * = / Recebaaaaa
  * == / verifica o valor
  * === / verifica valor E o tipo (estrita) 
  */
   var primeiro = 10;
    10 == "10" / true
    10 === "10" / false

   /**
    * Operadores logicos
    * 
    *  && = E
    *  || = OU
    *  != = nao/not/negação
    * 
    */

 var primeiro = 10;
 var segundo = 20;
 
 if(primeiro < 15 && segundo < 30){
  console.log("ta certo")
 } 

 var primeiro = 30;
 var segundo = 20;
 
 if(primeiro > 50 || segundo < 30){
  console.log("ta certo")
 }

 if(true){
console.log("teste")
 }

 true = true
 !true = false
