const btnConverter = document.getElementById("btnConverter");

btnConverter.addEventListener("click", async () => {
  // 1. Pega os valores dos campos usando o que você já praticou
  const valorTexto = document.getElementById("valorReal").value.trim();
  const moeda = document.getElementById("moedaDestino").value;
  const divResultado = document.getElementById("resultado");

  // 2. Validação simples para evitar campo vazio ou negativo
  if (valorTexto === "" || Number(valorTexto) <= 0) {
    divResultado.innerHTML = "<span style='color: red;'>Digite um valor válido em Reais.</span>";
    return;
  }

  const valorEmReais = Number(valorTexto);
  divResultado.textContent = "Buscando cotação...";

  try {
    // 3. Consulta a AwesomeAPI (Ex: USD-BRL, EUR-BRL ou BTC-BRL)
    const resposta = await fetch(`https://economia.awesomeapi.com.br/json/last/${moeda}-BRL`);
    
    if (!resposta.ok) {
      throw new Error("Erro ao consultar a API.");
    }

    const dados = await resposta.json();
    
    // A API retorna um objeto com a chave juntando as moedas (ex: dados.USDBRL)
    const chaveMoeda = `${moeda}BRL`;
    const cotacaoAtual = Number(dados[chaveMoeda].bid);

    // 4. Faz o cálculo da conversão
    const valorConvertido = valorEmReais / cotacaoAtual;

    // 5. Formata o resultado (Bitcoin precisa de mais casas decimais)
    //Essa linha define quantos números vão aparecer depois da vírgula, 6 - Se a resposta for VERDADEIRA, 2 - Se a resposta for FALSA
    const casasDecimais = moeda === "BTC" ? 6 : 2;

    divResultado.innerHTML = `
      <strong>${valorConvertido.toFixed(casasDecimais)} ${moeda}</strong><br>
      <small>Cotação atual: R$ ${cotacaoAtual.toFixed(2)}</small>
    `;
  } catch (erro) {
    divResultado.innerHTML = "<span style='color: red;'>Não foi possível obter a cotação agora.</span>";
    console.error(erro);
  }
});