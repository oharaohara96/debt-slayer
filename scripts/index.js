function calcular() {
  // 1. Pegar os valores dos campos
  let totalDívida = document.getElementById('total').value;
  let valorPago = document.getElementById('parcela').value;

  // 2. A Lógica (O "Se" e o "Então")
  if (totalDívida === "" || valorPago === "") {
    alert("Por favor, preencha os valores!");
    return;
  }

  let saldoDevedor = totalDívida - valorPago;
  let porcentagem = (valorPago / totalDívida) * 100;

  // 3. Mostrar o resultado na tela
  let mensagem = `Você pagou ${porcentagem.toFixed(2)}% da dívida.
                  Faltam apenas R$ ${saldoDevedor} para completar essa missão!`;

  document.getElementById('resultado').innerText = mensagem;
}