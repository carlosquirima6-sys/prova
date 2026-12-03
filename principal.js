document.getElementById("bbbb").addEventListener("click", function () {
    let nome = document.getElementById("nome").value.trim(); 
    let email = document.getElementById("gmail").value.trim();

    if (nome === "" || gmail === "") {
        alert("Preencha todos os campos!");
        return;
    }
    if (nome === "") {
        alert("Preencha o nome!");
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
    
    if (email === "") {
        alert("Preencha o email!");
        return;
    }
    if (!email.endsWith("@gmail.com")) {
        alert("Digite um Gmail válido!");
        return;
    }
    window.location.href = "principal.html"
    alert("enviado✅");;

});