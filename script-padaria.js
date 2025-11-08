
const botoesComprar = document.querySelectorAll(".comprar");
const listaCarrinho = document.getElementById("listacarrinho");
const totalCarrinho = document.getElementById("totalCarrinho");
const limparCarrinho = document.getElementById("limparCarrinho");

// Variável para armazenar o total
let total = 0;

// Função para adicionar item ao carrinho
botoesComprar.forEach((botao) => {
  botao.addEventListener("click", () => {
    const produto = botao.dataset.produto;
    const preco = parseFloat(botao.dataset.preco);

    // Cria o item da lista
    const li = document.createElement("li");
    li.textContent = `${produto}- R$ ${preco.toFixed(2)}`;

    // Adiciona ao carrinho
    listaCarrinho.appendChild(li);

    // Atualiza o total
    total += preco;
    totalCarrinho.textContent = total.toFixed(2);
  });
})

// Função para limpar o carrinho
limparCarrinho.addEventListener("click", () => {
  listaCarrinho.innerHTML = ""; // limpa os itens
  total = 0; // zera o total
  totalCarrinho.textContent = total.toFixed(2);
})

function calcularItem(nome, preco, idQuantidade, idResultado) {
  const qtd = parseInt(document.getElementById(idQuantidade).value);
  const total = qtd * preco;
  const resultado = document.getElementById(idResultado);
  
  resultado.textContent = `${qtd} ${nome}(s) — Total: R$ ${total.toFixed(2)}`;
  
}

