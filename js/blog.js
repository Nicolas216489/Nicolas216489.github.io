// Alternância de tema claro/escuro com persistência
(function () {
    const STORAGE_KEY = "tema";

    function aplicarTema(tema) {
        const body = document.body;
        const icone = document.getElementById("theme-icon");
        if (tema === "light") {
            body.classList.add("light-mode");
            // No modo claro, o botão oferece voltar ao escuro
            if (icone) {
                icone.src = icone.src.replace("light-mode.svg", "dark-mode.svg");
                icone.alt = "Ativar modo escuro";
            }
        } else {
            body.classList.remove("light-mode");
            if (icone) {
                icone.src = icone.src.replace("dark-mode.svg", "light-mode.svg");
                icone.alt = "Ativar modo claro";
            }
        }
    }

    // Aplica o tema salvo ao carregar
    const temaSalvo = localStorage.getItem(STORAGE_KEY) || "dark";
    document.addEventListener("DOMContentLoaded", function () {
        aplicarTema(temaSalvo);

        const botao = document.getElementById("theme-toggle");
        if (botao) {
            botao.addEventListener("click", function () {
                const temaAtual = document.body.classList.contains("light-mode")
                    ? "dark"
                    : "light";
                localStorage.setItem(STORAGE_KEY, temaAtual);
                aplicarTema(temaAtual);
            });
        }
    });
})();

function validarFormulario() {

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;

    if (nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos!");
        return false;
    }

    return true;
}

let tamanhoFonte = 16;

function aumentarFonte() {
    if (tamanhoFonte < 30) {
        tamanhoFonte += 2;
        document.body.style.fontSize = tamanhoFonte + "px";
    }
}

function diminuirFonte() {
    if (tamanhoFonte > 10) {
        tamanhoFonte -= 2;
        document.body.style.fontSize = tamanhoFonte + "px";
    }
}