// Seleciona todos os botões de interação do blog
const botoesInteracao = document.querySelectorAll('.btn-interaction');

// Adiciona o evento de clique para cada um deles
botoesInteracao.forEach(botao => {
    botao.addEventListener('click', () => {
        // Seleciona o elemento de texto que guarda o número (o contador)
        const contadorElemento = botao.querySelector('.count');
        
        // Transforma o texto atual do contador em um número inteiro
        let quantidadeAtual = parseInt(contadorElemento.textContent);

        // Verifica se o botão já foi clicado antes (se tem a classe 'active')
        if (botao.classList.contains('active')) {
            // Se já foi clicado, remove o clique (descurtir)
            botao.classList.remove('active');
            contadorElemento.textContent = quantidadeAtual - 1;
        } else {
            // Se não foi clicado, adiciona o clique (curtir)
            botao.classList.add('active');
            contadorElemento.textContent = quantidadeAtual + 1;
        }
    });
});