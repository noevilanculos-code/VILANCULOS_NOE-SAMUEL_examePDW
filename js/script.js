/* =====================================================
   SCRIPT DA NOVA PRINT
   Cada bloco só funciona se o elemento existir na página.
   Por isso testamos: if (elemento !== null)
   ===================================================== */

/* ===== 1) INÍCIO: o texto muda quando o rato passa por cima de um serviço ===== */
const detalhe = document.getElementById("detalhe");
const textoInicial = "Passe o rato por cima de um serviço para ver mais detalhes.";

// mouseover = o rato entra no cartão | mouseout = o rato sai do cartão
function ligar(idDoCartao, texto) {
  const cartao = document.getElementById(idDoCartao);
  cartao.addEventListener("mouseover", function () {
    detalhe.textContent = texto;
  });
  cartao.addEventListener("mouseout", function () {
    detalhe.textContent = textoInicial;
  });
}

if (detalhe !== null) {
  ligar("cartao-impressao", "Impressão a preto e branco e a cores, em A4 e A3, para trabalhos, relatórios e apresentações.");
  ligar("cartao-copias", "Fotocópias rápidas, plastificação e encadernação em espiral para documentos e monografias.");
  ligar("cartao-design", "Logótipos, cartazes, flyers, convites e cartões de visita com design profissional.");
}

/* ===== 2) SERVIÇOS: simulador de orçamento ===== */
const botaoCalcular = document.getElementById("calcular");
const botaoLimpar = document.getElementById("limpar");
const resultado = document.getElementById("resultado");

if (botaoCalcular !== null) {
  // EVENTO click: calcula o orçamento
  botaoCalcular.addEventListener("click", function () {
    // passo 1: ler os valores (o value é sempre texto, por isso usamos Number)
    const preco = Number(document.getElementById("servico").value);
    const formato = Number(document.getElementById("formato").value);
    const prazo = Number(document.getElementById("prazo").value);
    const quantidade = Number(document.getElementById("quantidade").value);

    // passo 2: validar
    if (quantidade < 1) {
      resultado.textContent = "Escreva uma quantidade de 1 ou mais.";
      resultado.style.color = "red";
    } else {
      // passo 3: calcular e mostrar
      let total = preco * formato * prazo * quantidade;

      if (quantidade >= 100) {
        total = total * 0.9;   // desconto de 10%
        resultado.textContent = "Total do orçamento: " + Math.round(total) + " MT (com 10% de desconto).";
      } else {
        resultado.textContent = "Total do orçamento: " + Math.round(total) + " MT.";
      }
      resultado.style.color = "green";
    }
  });

  // EVENTO click: limpa o simulador
  botaoLimpar.addEventListener("click", function () {
    document.getElementById("quantidade").value = "";
    resultado.textContent = "";
  });
}

/* ===== 3) CONTACTO: validação do formulário ===== */
const formContacto = document.getElementById("form-contacto");

if (formContacto !== null) {
  // EVENTO submit: acontece quando se clica em "Enviar mensagem"
  formContacto.addEventListener("submit", function (evento) {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const assunto = document.getElementById("assunto").value;
    const data = document.getElementById("data").value;
    const mensagem = document.getElementById("mensagem").value.trim();
    const aviso = document.getElementById("aviso");

    // guarda o primeiro erro encontrado (vazio = sem erros)
    let erro = "";

    if (nome === "") {
      erro = "Escreva o seu nome.";
    } else if (email === "") {
      erro = "Escreva o seu email.";
    } else if (email.includes("@") === false || email.includes(".") === false) {
      erro = "O email não é válido. Exemplo: nome@gmail.com";
    } else if (telefone.length !== 9 || isNaN(telefone)) {
      erro = "O telefone deve ter 9 dígitos (só números).";
    } else if (assunto === "") {
      erro = "Escolha o assunto.";
    } else if (data === "") {
      erro = "Escolha a data.";
    } else if (mensagem === "") {
      erro = "Escreva a sua mensagem.";
    }

    if (erro !== "") {
      evento.preventDefault();   // só bloqueia o envio quando há erro
      aviso.textContent = erro;
      aviso.style.color = "red";
    } else {
      alert("Obrigado, " + nome + "! A sua mensagem foi enviada.");
    }
  });
}
