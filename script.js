// inicializa variaveis junto com documento

tentativa = 1;
const rndNumber = Math.round(Math.random() * 10);


// logica para troca de tela
function proximo(event) {

    const inputNumero = document.getElementById('inputNumero');
    const telaResultado = document.getElementById('tela-resultado');
    const telaPrincipal = document.getElementById('tela-principal');

    if (parseInt(inputNumero.value) == rndNumber) {
        telaResultado.querySelector('h1').innerText = `Acertou em ${tentativa} Tentativas!`;

        // trocar de tela
        telaPrincipal.classList.add('hide');
        telaResultado.classList.remove('hide');

    } 

    tentativa++;
    
    console.log(rndNumber)
    event.preventDefault();
}


function voltar(event) {
    const telaResultado = document.getElementById('tela-resultado');
    telaResultado.classList.add('hide');

    const telaPrincipal = document.getElementById('tela-principal');
    telaPrincipal.classList.remove('hide');
    event.preventDefault();
}
