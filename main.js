function iniciarCompra() {
  let continuar = true;

  while (continuar) {
    let preco, quantidade;

    // Validação do preço unitário
    do {
      const precoInput = prompt(
        'Digite o preço unitário do produto:'
      );
      preco = parseFloat(precoInput);
      if (
        precoInput === null ||
        precoInput.trim() === '' ||
        isNaN(preco) ||
        preco <= 0
      ) {
        alert(
          'Por favor, insira um preço válido e maior que zero.'
        );
        preco = null;
      }
    } while (preco === null);

    // Validação da quantidade
    do {
      const quantidadeInput = prompt(
        'Digite a quantidade comprada:'
      );
      quantidade = parseInt(quantidadeInput, 10);
      if (
        quantidadeInput === null ||
        quantidadeInput.trim() === '' ||
        isNaN(quantidade) ||
        quantidade <= 0
      ) {
        alert(
          'Por favor, insira uma quantidade válida e maior que zero.'
        );
        quantidade = null;
      }
    } while (quantidade === null);

    const total = calcularTotal(preco, quantidade);
    const totalComDesconto = aplicarDesconto(total);

    exibirResumo(total, totalComDesconto);

    // Pergunta se deseja continuar comprando
    const resposta = prompt(
      'Deseja continuar comprando? (s/n)'
    );
    if (
      !resposta ||
      resposta.trim().toLowerCase() !== 's'
    ) {
      continuar = false;
    }
  }
}

// Função para calcular o total
function calcularTotal(preco, quantidade) {
  return preco * quantidade;
}

// Função para aplicar desconto (exemplo: 10% de desconto para compras acima de 100)
function aplicarDesconto(total) {
  if (total > 100) {
    return total * 0.9; // 10% de desconto
  }
  return total;
}

// Função para exibir o resumo da compra
function exibirResumo(total, totalComDesconto) {
  let mensagem = `Total sem desconto: R$ ${total.toFixed(
    2
  )}\n`;
  if (total !== totalComDesconto) {
    mensagem += `Total com desconto: R$ ${totalComDesconto.toFixed(
      2
    )}`;
  } else {
    mensagem += 'Nenhum desconto aplicado.';
  }
  alert(mensagem);
}
