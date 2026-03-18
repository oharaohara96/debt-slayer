function calcular () {

  let valortotal = Number (document.getElementById('valortotal').value);

  let valordaparcela = Number (document.getElementById('valordaparcela').value);

  let resultadoMeses = valortotal / valordaparcela ;

  document.getElementById('resultado').innerHTML = `Você quitará sua dívida em ${resultadoMeses} meses!`;
}