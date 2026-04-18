function ehNumeroValido(valor) {

  let regex = /^\d+(\.\d+)?$/;
  return regex.test(valor.trim());
}

function iniciarSimulador() {

  let nome = prompt("Qual é o seu nome?");
  if (!nome || nome.trim() === "") {
    nome = "Usuário";
  }

  let renda;
  let rendaStr;
  while (true) {
    rendaStr = prompt(`Olá, ${nome}! Qual é a sua renda mensal? (R$)`);
    if (ehNumeroValido(rendaStr) && Number(rendaStr) > 0) {
      renda = Number(rendaStr);
      break;
    }
    alert("Valor inválido! Por favor, digite um número válido para a renda.");
  }

  let qtdDespesas;
  let qtdStr;
  while (true) {
    qtdStr = prompt("Quantas despesas você quer informar? (entre 1 e 5)");
    if (ehNumeroValido(qtdStr) && Number(qtdStr) >= 1 && Number(qtdStr) <= 5) {
      qtdDespesas = Number(qtdStr);
      break;
    }
    alert("Valor inválido! Digite um número entre 1 e 5.");
  }

  if (qtdDespesas < 1) qtdDespesas = 1;
  if (qtdDespesas > 5) qtdDespesas = 5;

  let totalDespesas = 0;

  for (let i = 1; i <= qtdDespesas; i++) {
    let valorDespesa;
    let despesaStr;
    while (true) {
      despesaStr = prompt(`Informe o valor da Despesa ${i}: (R$)`);
      if (ehNumeroValido(despesaStr)) {
        valorDespesa = Number(despesaStr);
        break;
      }
      alert(`Valor inválido para a Despesa ${i}! Digite um número válido.`);
    }
    totalDespesas += valorDespesa;
  }

  let sobra = renda - totalDespesas;
  let mensagem;

  if (totalDespesas > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
  } else {

    if (sobra >= renda * 0.30) {
      mensagem = "✅ Ótimo: boa margem de sobra.";
    } else {
      mensagem = "🙂 Ok: dá para melhorar a sobra.";
    }
  }

  let rendaFmt        = renda.toFixed(2);
  let despesasFmt     = totalDespesas.toFixed(2);
  let sobraFmt        = sobra.toFixed(2);

  alert(
    `📊 Resultado do Orçamento\n` +
    `──────────────────────────\n` +
    `👤 Nome:              ${nome}\n` +
    `💵 Renda:             R$ ${rendaFmt}\n` +
    `💸 Total de despesas: R$ ${despesasFmt}\n` +
    `💰 Sobra:             R$ ${sobraFmt}\n` +
    `──────────────────────────\n` +
    `${mensagem}`
  );

  console.log("===========================================");
  console.log("       📊 SIMULADOR DE ORÇAMENTO PESSOAL   ");
  console.log("===========================================");
  console.log(`👤 Nome              : ${nome}`);
  console.log(`💵 Renda mensal      : R$ ${rendaFmt}`);
  console.log(`💸 Total de despesas : R$ ${despesasFmt}`);
  console.log(`💰 Sobra             : R$ ${sobraFmt}`);
  console.log(`📌 Classificação     : ${mensagem}`);
  console.log("===========================================");
}
