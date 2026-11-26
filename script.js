const botao = document.getElementById('botao-mensagem');
const mensagem = document.getElementById('mensagem-especial');

botao.addEventListener('click', function() {
    mensagem.hidden = !mensagem.hidden;
});

const formulario = document.getElementById('formulario-contato');

const retorno = document.getElementById('retorno-contato');

formulario.addEventListener('submit', function(evento) {

    evento.preventDefault();

    const nome = document.getElementById('nome').value.trim();

    retorno.textContent='Obrigado, ' + nome + 
    "! Formulário preenchido corretamente.";

    const texto = document.getElementById('mensagem').value.trim();

    if (nome.length <3) {

        retorno.textContent='Digite um nome Válido.';
        retorno.style.color='#c0392b';

    } else if (texto.length < 10){
        retorno.textContent = 'Escreva uma mensagem com pelo menos 10 caracteres.';
        retorno.style.color = '#c0392b';

    } else {

        retorno.textContent = "Obrigado" + nome + 
        '! Seus dados foram validados.';
        retorno.style.color = '#278451'
    }
    
});