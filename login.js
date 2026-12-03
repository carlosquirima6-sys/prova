let card = document.querySelector(".card");
let loginButton = document.querySelector(".loginButton");
let cadastroButton = document.querySelector(".cadastroButton");

loginButton.onclick = () => {
    card.classList.add("loginActive");
    card.classList.remove("cadastroActive");
}

cadastroButton.onclick = () => {
    card.classList.remove("loginActive");
    card.classList.add("cadastroActive");
}

document.getElementById("btnlogin").addEventListener("click", function () {

    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("pass").value.trim();

    if (email === "" || pass === "") {
        alert("Preencha todos os campos!");
    } 
    if (email === "") {
        alert("Preencha o email!");
        return;
    }
    if (!email.endsWith("@gmail.com")) {
        alert("Digite um Gmail válido!");
        return;
    }
    
    if (pass === "" ) {
        alert("coloque a senha");
        return;
    }
    if (pass.length < 8) {
    alert("A senha deve ter pelo menos 8 letras!");
    return;
    }

    alert("login realizado com sucesso✅")
    window.location.href = "principal.html"
    alert("seja bem vindo✅");

});
document.getElementById("btnCadastro").addEventListener("click", function () {
    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("emailCadastro").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let confirmar = document.getElementById("confirmar").value.trim();

    if (nome === "" || email === "" || senha === "" || confirmar === "") {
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

    if (!email.endsWith("@gmail.com")) {
        alert("Digite um Gmail válido!");
        return;
    }

    if (senha.length < 8) {
        alert("A senha deve ter pelo menos 8 letras!");
        return;
    }

    if (confirmar.length < 8) {
        alert("A confirmação da senha deve ter pelo menos 8 letras!");
        return;
    }

    if (senha !== confirmar) {
        alert("As senhas não coincidem!");
        return;
    }

    alert("Cadastro realizado com sucesso✅");
    window.location.href = "principal.html";
});