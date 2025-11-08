document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("pedidos");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Impede o envio padrão

        const nome = document.getElementById("nome").value.trim();  // Coleta dos dados pessoais
        const telefone = document.getElementById("telefone").value.trim();
        const email = document.getElementById("email").value.trim();
        const endereco = document.getElementById("Endereco").value.trim();

        const produto = document.querySelector('input[name="opção"]:checked');  // Opção de produto         
        const sabor = document.querySelector(".sabor").value;  // Sabor/recheio        
        const quantidade = document.querySelector('input[name="quantidade"]').value; // Quantidade e tamanho
              
        const dataEntrega = document.getElementById("data-de-entrega").value;  // Data da entrega
       
        const observacoes = document.querySelector("textarea").value.trim();   // Observações

        // Monta a mensagem para envio via WhatsApp
        const mensagem = 
        `*Novo Pedido!*

        *Cliente:* ${nome}
        *Telefone:* ${telefone}
        *E-mail:* ${email}
        *Endereço:* ${endereco}

        *Produto:* ${produto.value}
        *Sabor/Recheio:* ${sabor}
        *Quantidade:* ${quantidade}
        *Data da Entrega:* ${dataEntrega}

        *Observações:* ${observacoes || "Nenhuma"}
        `;

        // Codifica a mensagem para o link do WhatsApp
        const mensagemCodificada = encodeURIComponent(mensagem);
        const numeroWpp = "5515996449664"; // número de destino
        const url = `https://wa.me/${numeroWpp}?text=${mensagemCodificada}`;

        // Redireciona para o WhatsApp com a mensagem preenchida
        window.open(url, "_blank");
    });
})

//Contato

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    
    const nome = document.getElementById("Nome").value.trim(); // Coleta dos dados
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("Telefone").value.trim();
    const assunto = document.getElementById("select").value;
    const mensagem = document.querySelector("textarea").value.trim();

    // Monta a mensagem para envio via WhatsApp
    const texto = 
    `*Nova Mensagem de Contato*

    *Nome:* ${nome}
    *Telefone:* ${telefone}
    *E-mail:* ${email}
    *Assunto:* ${assunto}

    *Mensagem:*
    ${mensagem}
    `;

    const confirmar = confirm("Deseja enviar esta mensagem?\n\n" + texto); //Confirmação antes do envio
    if (!confirmar) return;

    //Envia via WhatsApp
    const numeroWpp = "5515996449664"; // altere para o número desejado
    const mensagemCodificada = encodeURIComponent(texto);
    const url = `https://wa.me/${numeroWpp}?text=${mensagemCodificada}`;

    window.open(url, "_blank");
 });
})

// feedback

document.addEventListener("DOMContentLoaded", () => {
  const pesquisaSatisfacao = document.getElementById("pesquisa-satisfacao");

  pesquisaSatisfacao = document.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const nota = document.getElementById("nota").value;
    const mensagem = document.querySelector("textarea").value

    const texto = `
    *Pesquisa de Satisfação:*
    
    *Nome:* ${nome}
    *Telefone:* ${telefone}
    *Nota:* ${nota}
    *Mensagem:* ${mensagem}
    `;

    const numeroWpp = "5515996449664";
    const mensagemCodificada = encodeURIComponent(texto);
    const url = `https://wa.me/${numeroWpp}?text=${mensagemCodificada}`;

    window.open(url, "_blank");

  });
})

//cadastro

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("inform-news");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();

    const recado = `
    *Cadastro de informes*
    
    *Nome:* ${nome}
    *E-mail:* ${email}
    *Telefone:* ${telefone}
    `;

    const numeroWpp = "5515996449664";
     const url = `https://wa.me/${numeroWpp}?text=${encodeURIComponent(recado)}`;

    window.open(url, "_blank");

  })
})