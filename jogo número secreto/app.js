let numeroMaximo = 100;
let listaNumeroEscolhidos = []

let numeroSecreto = gerarNumeroAleatorio();
console.log(numeroSecreto)
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2})
}

function mensagemTextoInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', `Escolha um número de 1 a ${numeroMaximo}`);
}

mensagemTextoInicial()

function verificarChute() {
    let chute = document.querySelector('input').value;
    console.log(chute == numeroSecreto);
    let palavrasTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';

    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Você certou!')
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavrasTentativa}`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById("reiniciar").removeAttribute('disabled')
    } else {
        console.log(`${tentativas} ${palavrasTentativa}`)
        tentativas++

        if (chute < numeroSecreto) {
            exibirTextoNaTela('p', `O número secreto é maior que ${chute}`);
        } else {
            exibirTextoNaTela('p', `O número secreto é menor que ${chute}`);
        }
        limparCampo()
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroMaximo + 1);
    let quantidadeDeElemwntosNaLista = listaNumeroEscolhidos.length;

    if (quantidadeDeElemwntosNaLista == 3) {
        listaNumeroEscolhidos = []
    }

    if (listaNumeroEscolhidos.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaNumeroEscolhidos.push(numeroEscolhido);
        console.log(listaNumeroEscolhidos);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = ''
}

function reiniciarJogo() {
    limparCampo();
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 1;
    mensagemTextoInicial()
    document.getElementById("reiniciar").setAttribute('disabled', true);
}