
 // 1. Seleciona os elementos do menu
const botaoMenu = document.querySelector("#btn-menu");
const menu = document.querySelector(".main-nav");

// 2. Abre/fecha o menu e altera o texto do botão
botaoMenu.addEventListener("click", function () {
    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
        botaoMenu.textContent = "✕ Fechar";
    } else {
        botaoMenu.textContent = "☰ Menu";
    }
});

// 3. Seleciona o botão do modo escuro
const botaoTema = document.querySelector("#btn-tema");

// 4. Alterna entre o modo escuro e o modo claro
botaoTema.addEventListener("click", function () {
    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {
        botaoTema.textContent = "☀️ Modo claro";
    } else {
        botaoTema.textContent = "🌙 Modo escuro";
    }
});

// 5. Variáveis e função de soma
let a = 20;
let b = 30;

function somar(a, b) {
    const resultado = a + b;
    return resultado;
}

// 6. Altera o valor de a
a = 40;

// 7. Testes no console
console.log(somar(20, 30)); // 50
console.log(somar(a, b));   // 70
