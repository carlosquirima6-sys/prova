document.getElementById("btnn").addEventListener("click", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const cartao = document.getElementById("cartao").value.trim();
  const validade = document.getElementById("validade").value.trim();
  const cod = document.getElementById("cod").value.trim();

  if (!nome || !cartao || !validade || !cod) {
    alert("Preencha todos os campos!");
    return;
  }

  if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(nome)) {
    alert("O nome não pode conter números!");
    return;
  }

  if (nome.length < 4) {
    alert("O nome deve ter pelo menos 4 letras!");
    return;
  }

  if (!/^\d{16}$/.test(cartao)) {
    alert("O número do cartão deve conter exatamente 16 dígitos numéricos!");
    return;
  }

  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(validade)) {
    alert("Digite uma validade válida no formato MM/AA!");
    return;
  }

  if (!/^\d{4}$/.test(cod)) {
    alert("O Cod deve conter exatamente 4 dígitos numéricos!");
    return;
  }

  alert("Pagamento realizado com sucesso!");
  window.location.href = "./principal.html";
});