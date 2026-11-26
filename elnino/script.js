
// MOSTRAR LOGIN

function mostrarLogin() {

    document.getElementById("formLogin").style.display = "block";

    document.getElementById("formCadastro").style.display = "none";

    document.getElementById("abaLogin").classList.add("ativa");

    document.getElementById("abaCadastro").classList.remove("ativa");
}


// MOSTRAR CADASTRO

function mostrarCadastro() {

    document.getElementById("formLogin").style.display = "none";

    document.getElementById("formCadastro").style.display = "block";

    document.getElementById("abaCadastro").classList.add("ativa");

    document.getElementById("abaLogin").classList.remove("ativa");
}


// MOSTRAR E OCULTAR SENHA

function mostrarSenha(id, elemento) {

    const campo = document.getElementById(id);

    if (campo.type === "password") {

        campo.type = "text";

    } else {

        campo.type = "password";

    }
}


// LOGIN

document.getElementById("formLogin")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("emailLogin").value;

    const senha = document.getElementById("senhaLogin").value;

    alert("Login enviado!\nE-mail: " + email);

});


// CADASTRO

document.getElementById("formCadastro")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("emailCadastro").value;

    const senha = document.getElementById("senhaCadastro").value;

    const confirmar = document.getElementById("confirmarSenha").value;

    const nome = document.getElementById("nome").value;

    const telefone = document.getElementById("telefone").value;


    if (senha !== confirmar) {

        alert("As senhas não são iguais!");

        return;
    }


    if (senha.length < 6) {

        alert("A senha deve ter pelo menos 6 caracteres!");

        return;
    }


    alert("Cadastro realizado com sucesso!\nBem-vindo(a), " + nome);

});


// RECUPERAR SENHA

function recuperarSenha() {

    const email = prompt("Digite seu e-mail para recuperar a senha:");

    if (email) {

        alert("Solicitação de recuperação para: " + email);

    }

}


// LOGIN GOOGLE

function loginGoogle() {

    alert("Para ativar o login Google, é necessário configurar a autenticação Google.");

}
