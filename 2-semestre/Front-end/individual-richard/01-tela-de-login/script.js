const botao = document.querySelector(".enviar");
const mensagem = document.querySelector(".mensagem");
botao.addEventListener("click", function () {
    const textoLogin = document.querySelector(".campoLogin").value;
    const textoSenha = document.querySelector(".campoSenha").value;

    if (textoLogin === "" || textoSenha === "") {
        mensagem.textContent = "Você precisa inserir login e senha!";
    } else if (textoLogin === "user" && textoSenha === "123") {
        window.location.href = "Entrou.html";
    } else {
        mensagem.textContent = "Login ou senha incorretos. \n Você digitou o login " + textoLogin + " e a senha " + textoSenha + ". \n Tente outra vez.";
        
    }


});


