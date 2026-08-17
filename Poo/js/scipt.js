
const carro = {

    modelo: "Civic",
    cor: "Preto",
    ligado: false,




ligar() {
this.ligado = true;
alert('Carro Ligado');
},

desligadar(){
    this.ligado = false
    alert("Carro Desligado")
}
};


class Humano {
  idade;
  nome;
}

const pessoa = new Humano();
const pessoa2 = new Humano();
pessoa2.idade = 25;
pessoa2.nome = 'vitor';
pessoa.idade = 24;
pessoa.nome = 'Alexandre';
console.log(pessoa2);

class Carro{
    constructor(modelo, cor, liquido){
        this.modelo = modelo;
        this.cor = cor;
        this.ligado = ligado;
    }

    ligar() {
        this.ligado = true;
        alert('Carro ligado');
    }

    desligar(){
        this.ligado = false;
        alert('Carro desligado');
    }
}

//new = cria um novo objeto
const carro1 = new Carro('civic', 'preto', false);
const carro2 = new Carro('uno', 'vermelho', true);

console.log(carro1, carro2);

class ContaBancaria {
  #saldo = 0;

  depositar(valor){
    if(valor > 0){
      this.#saldo += valor
    }
  }

  sacar(valor){
    if(valor <= this.#saldo ){
      this.#saldo -= valor
    } else {
      alert("Saldo Insuficiente")
    }
  }

  verSaldo(){
    alert(`O saldo disponivel é de ${this.#saldo}`)
  }

}
// encapsular um dado e proteger ele, no js usamos #
const conta = new ContaBancaria();
conta.#saldo = 1000

// se o dado é privado, somente a propria classe pode acessar
// se o dado é publico qualquer codigo pode acessar

class Animal {
  constructor(nome, idade, castrado) {
    this.nome = nome;
    this.idade = idade;
    this.castrado = castrado;
  }

  falar() {
    alert('Animais falam');
  }
}

class Cachorro extends Animal {
   constructor(nome, idade, castrado, chip){
    super(nome, idade, castrado)
    this.chip = chip
   } 

  falar() {
    alert('AU AU AU ');
  }
}

class Gato extends Animal {
  falar() {
    alert(' MIAU MIAU MIAU');
  }
}

const dog = new Cachorro('Bob', 8, true, true);
console.log(dog);

const cat = new Gato('Tom', 22, false);
console.log(cat);


// extends = herda da classe 
// herança = reaproveitamento do codigo
//super() = chama o constructor da classe pai