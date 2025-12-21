function proximo(event){
    const telaPrincipal = document.getElementById('tela-principal');
    telaPrincipal.classList.add('hide')

    const telaResultado = document.getElementById('tela-resultado');
    telaResultado.classList.remove('hide')
    event.preventDefault();
}


function voltar(event){
    const telaResultado = document.getElementById('tela-resultado');
    telaResultado.classList.add('hide');

    const telaPrincipal = document.getElementById('tela-principal');
    telaPrincipal.classList.remove('hide');
    event.preventDefault();
}
