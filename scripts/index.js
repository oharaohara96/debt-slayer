function calcular() {
  // 1. Captura os elementos do HTML para facilitar o uso
  let campoResultado = document.getElementById('resultado');
  let valortotal = Number(document.getElementById('valortotal').value);
  let valordaparcela = Number(document.getElementById('valordaparcela').value);

  // 2. Validação: Só entra se os valores forem reais e maiores que zero
  if (valortotal > 0 && valordaparcela > 0) {

    // 3. Lógica de Sucesso
    let resultadoMeses = (valortotal / valordaparcela).toFixed(0);

    // Exibe a mensagem de sucesso
    campoResultado.innerHTML = `Você quitará sua dívida em ${resultadoMeses} meses!`;

    // Aplica a classe CSS de sucesso (cor verde)
    campoResultado.className = 'mensagem-sucesso';

  } else {

    // 4. Lógica de Erro (Caminho Alternativo)
    campoResultado.innerHTML = "Por favor, insira valores válidos e maiores que zero.";

    // Aplica a classe CSS de erro (cor vermelha)
    campoResultado.className = 'mensagem-erro';
  }
}