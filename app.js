let numeroSorteado = [];
let numeroLimite = 10;
let numeroSecreto = numeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(campo, tag) {
    let title = document.querySelector(campo);
    title.innerHTML = (tag);
    responsiveVoice.speak(campo, 'Brazilian Portuguese Female', {rate: 1.0});
    responsiveVoice.speak(tag, 'Brazilian Portuguese Female', {rate: 1.0});   
}

function exibirNaTela() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Digite um número de 1 a 10');
}

exibirNaTela();

function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Você acertou!');
        let palavraTentativas = tentativas == 1 ? 'tentativa' : 'tentativas';
        exibirTextoNaTela('p', `O número secreto era ${numeroSecreto} e você acertou em ${tentativas} ${palavraTentativas}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }  else if (chute > numeroSecreto) {
        exibirTextoNaTela('h1', 'Você errou!');
        exibirTextoNaTela('p', 'O número secreto é menor!');
    } else {
        exibirTextoNaTela('h1', 'Você errou!');
        exibirTextoNaTela('p', 'O número secreto é maior!');
    }
    tentativas++;
    limpar();
}

function numeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeNumerosSorteados = numeroSorteado.length;
    console.log(numeroEscolhido);

    if (quantidadeDeNumerosSorteados == numeroLimite) {
        numeroSorteado = [];
    }
    if (numeroSorteado.includes(numeroEscolhido)) {
        return numeroAleatorio();
    } else {
        numeroSorteado.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limpar() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = numeroAleatorio();
    tentativas = 1;
    limpar();
    exibirNaTela();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}