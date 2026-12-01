
const formulario = document.getElementById("cadastroForm");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha =
        document.getElementById("confirmarSenha").value;

    if (nome.length < 3) {
        alert("Digite seu nome completo!");
        return;
    }

    if (senha.length < 8) {
        alert("A senha deve ter pelo menos 8 caracteres!");
        return;
    }

    if (senha !== confirmarSenha) {
        alert("As senhas não coincidem!");
        return;
    }

    alert("Cadastro validado com sucesso!");

    // Integrar futuramente com o banco de dados.
});

function loginSocial(rede) {
    alert("Integração com " + rede + " ainda não configurada.");
}
