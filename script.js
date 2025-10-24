// Atualiza o ano automaticamente no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Validação do formulário de contato
const form = document.getElementById("formContato");
const msg = document.getElementById("mensagem");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!nome || !email) {
    msg.textContent = "Preencha todos os campos!";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "Mensagem enviada com sucesso!";
  msg.style.color = "green";
  form.reset();
});
