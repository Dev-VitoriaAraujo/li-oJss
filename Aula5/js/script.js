//let notasTrim = ['8.2', '7.5', '5.8', '9.2'];
//let quant = notasTrim.length;

//let notas = '';
//for (let contadora = 0; contadora < quant; contadora++) {
  //console.log(`${contadora + 1} trimestre:  ${notasTrim[contadora]}`);

 
/*for(let contadora = 1; contadora<= 20; contadora++){
    console.log(contadora)
}


for(let contadora = 1; contadora<= 20; contadora++){
    if(contadora % 2==0){
        console.log(contadora)
    }
}

let contadora = 11;

while (contadora < 10) {
  console.log(contadora);
  contadora++;
}




let opcao;

do {
  console.log("1 - Ver saldo");
  console.log("2 - Sacar");
  console.log("3 - Depositar");
  console.log("0 - Sair");
  opcao = Number(prompt("Escolha uma opção:"));

} while (opcao !== 0);

console.log("Obrigado por utilizar nosso caixa eletrônico!");*/

/*let saldo = 1000;

while (saldo > 0) {
  let valorsaque = parseFlot(prompt('informe o valor saque'));
}

if (valorSaque > saldo){
  alert('Saldo insuficiente!');
}else {
  saldo -= valorSaque;
  alert('Valor sacado foi' + valorSaque + 'E tem na conta' + saldo);
}

let aluno = 5;

for (let contadora = 1; contadora <= alunos; contadora++){
  let solicitada = parseFloat(prompt('Digite a nota do aluno' + contadora)); 
  alert("Nota registrada com sucesso")
}

alert("todas as notas foram registrada.")*/

let blogin = 'admin';
let bSenha = 1234;
let resposta; 
do{
  let usuario = prompt('Digite o nome do usuario');
  let senha = parseInt(prompt('Digite a senha'));
  if (usuario !== blogin|| senha !== bSenha) {
    alert('ta incorreto paspalhao tenta novamente beta');
    resposta = true;
  } else if (usuario === blogin && senha === bSenha){
    resposta = false; 
  }
} while (resposta); 

alert('Login realizado com sucesso, Bem vindo ao Sistema'); 