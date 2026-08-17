const form = document.getElementById('formCadastro');
const nome = document.getElementById('nome');
const curso = document.getElementById('curso');
const email = document.getElementById('email');

function resposta(event){
  event.preventDefault();
  document.getElementById('mensagem').innerText =
   "Formulário foi enviado com sucesso!";

   function resposta(event){
    event.preventDefault();
    document.getElementById('formaCadastro').classList = 'criarBlur';
    document.getElementById('modal').classList.add('ativarModal');
    document.getElementById('titulo').innerText = 'titulo do js';
    document.getElementById('conteudo').innerText = 'sou conteudo feito pelo js';
   }

  window.location.href = ' '; //redireciona para outra página no final do evento
}
form.addEventListener('submit', resposta);

nome.addEventListener('input', () => {
  document.getElementById('digitado').innerText = nome.value;
}); // input atualiza / roda o evento em tempo real

curso.addEventListener('change', () => {

  document.getElementById('digitado').innerText = 
  'Curso selecionado foi' + curso.value;
}); //change ele so atualiza / roda o evento apos a escolha ser feita

email.addEventListener('focus', () =>{
    email.style.backgroundColor = '#0fffff';
});

email.addEventListener('blur',() =>{
    email.style.backgroundColor = '#00ff00'
});