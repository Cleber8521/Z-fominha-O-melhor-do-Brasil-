"use strict";

const products = [
    { id: "x-burguer", name: "X-Burguer", description: "Pão, hambúrguer, queijo, alface, tomate e maionese.", price: 12, category: "Hambúrguer", icon: "lunch_dining" },
    { id: "x-egg", name: "X-Egg", description: "Pão, hambúrguer, queijo, ovo, alface, tomate e maionese.", price: 14, category: "Hambúrguer", icon: "lunch_dining" },
    { id: "x-tudo", name: "X-Tudo", description: "Dois hambúrgueres, queijo, ovo, bacon, alface, tomate e maionese.", price: 18, category: "Hambúrguer", icon: "lunch_dining" },
    { id: "x-bacon", name: "X-Bacon", description: "Pão, hambúrguer, queijo, bacon, alface, tomate e maionese.", price: 16, category: "Hambúrguer", icon: "lunch_dining" },
    { id: "x-calabresa", name: "X-Calabresa", description: "Pão, hambúrguer, queijo, calabresa, alface, tomate e maionese.", price: 16, category: "Hambúrguer", icon: "lunch_dining" },
    { id: "x-frango", name: "X-Frango", description: "Pão, filé de frango, queijo, alface, tomate e maionese.", price: 14, category: "Hambúrguer", icon: "lunch_dining" },
    { id: "x-salada", name: "X-Salada", description: "Pão, hambúrguer, queijo, alface, tomate, cebola e maionese.", price: 13, category: "Hambúrguer", icon: "lunch_dining" },
    { id: "combo-x-burguer", name: "Combo X-Burguer", description: "X-Burguer acompanhado de batata e refrigerante.", price: 20, category: "Combo", icon: "fastfood" },
    { id: "combo-x-egg", name: "Combo X-Egg", description: "X-Egg acompanhado de batata e refrigerante.", price: 23, category: "Combo", icon: "fastfood" },
    { id: "combo-x-tudo", name: "Combo X-Tudo", description: "X-Tudo acompanhado de batata e refrigerante.", price: 28, category: "Combo", icon: "fastfood" },
    { id: "combo-x-bacon", name: "Combo X-Bacon", description: "X-Bacon acompanhado de batata e refrigerante.", price: 26, category: "Combo", icon: "fastfood" },
    { id: "batata-frita", name: "Batata Frita", description: "Porção de batatas fritas crocantes.", price: 12, category: "Porção", icon: "tapas" },
    { id: "frango-passarinho", name: "Frango a Passarinho", description: "Porção de frango a passarinho.", price: 18, category: "Porção", icon: "tapas" },
    { id: "calabresa-acebolada", name: "Calabresa Acebolada", description: "Porção de calabresa acebolada.", price: 18, category: "Porção", icon: "tapas" },
    { id: "onion-rings", name: "Onion Rings", description: "Porção de anéis de cebola empanados.", price: 16, category: "Porção", icon: "tapas" },
    { id: "hot-dog", name: "Hot Dog Simples", description: "Pão, salsicha, molho e batata palha.", price: 10, category: "Hot dog", icon: "lunch_dining" },
    { id: "hot-dog-especial", name: "Hot Dog Especial", description: "Pão, salsicha, queijo, milho, ervilha, molho e batata palha.", price: 13, category: "Hot dog", icon: "lunch_dining" },
    { id: "hot-dog-duplo", name: "Hot Dog Duplo", description: "Duas salsichas, queijo, milho, ervilha, molho e batata palha.", price: 16, category: "Hot dog", icon: "lunch_dining" },
    { id: "nuggets", name: "Nuggets", description: "Porção de nuggets para compartilhar.", price: 16, category: "Porção", icon: "tapas" },
    { id: "refri-lata", name: "Refrigerante em lata", description: "Lata gelada para acompanhar seu lanche.", price: 6, category: "Bebida", icon: "local_drink" },
    { id: "refri-600", name: "Refrigerante 600 ml", description: "Refrigerante gelado para dividir.", price: 8, category: "Bebida", icon: "local_drink" },
    { id: "refri-1l", name: "Refrigerante 1 litro", description: "Refrigerante gelado para compartilhar.", price: 12, category: "Bebida", icon: "local_drink" },
    { id: "agua", name: "Água", description: "Água para acompanhar seu pedido.", price: 4, category: "Bebida", icon: "water_drop" },
    { id: "suco", name: "Suco Natural", description: "Suco natural, preparado para acompanhar seu lanche.", price: 7, category: "Bebida", icon: "local_cafe" },
    { id: "extra-queijo", name: "Extra de Queijo", description: "Adicione queijo ao seu lanche.", price: 2, category: "Extra", icon: "add" },
    { id: "extra-bacon", name: "Extra de Bacon", description: "Adicione bacon ao seu lanche.", price: 3, category: "Extra", icon: "add" },
    { id: "extra-ovo", name: "Extra de Ovo", description: "Adicione ovo ao seu lanche.", price: 2, category: "Extra", icon: "add" },
    { id: "extra-calabresa", name: "Extra de Calabresa", description: "Adicione calabresa ao seu lanche.", price: 3, category: "Extra", icon: "add" },
    { id: "extra-hamburguer", name: "Hambúrguer Extra", description: "Adicione mais um hambúrguer ao seu lanche.", price: 5, category: "Extra", icon: "add" }
];

const cartKey = "ze-fominha-cart-v1";
const themeKey = "ze-fominha-theme";

function formatPrice(value) {
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function getProduct(id) {
    return products.find(function (product) {
        return product.id === id;
    });
}

function loadCart() {
    try {
        const savedCart = localStorage.getItem(cartKey);
        if (!savedCart) return [];

        const parsedCart = JSON.parse(savedCart);
        if (!Array.isArray(parsedCart)) throw new Error("Formato de carrinho inválido.");

        return parsedCart.filter(function (item) {
            return item && getProduct(item.id) && Number.isInteger(item.quantity) && item.quantity > 0;
        });
    } catch (error) {
        console.error("Não foi possível ler o carrinho salvo.", error);
        return [];
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem(cartKey, JSON.stringify(cart));
        return true;
    } catch (error) {
        console.error("Não foi possível salvar o carrinho neste navegador.", error);
        return false;
    }
}

function showMessage(element, text, type) {
    if (!element) return;
    element.textContent = text;
    element.className = type ? "form-message " + type : "form-message";
}

function createProductCard(product, compact) {
    const card = document.createElement("article");
    card.className = compact ? "course-card" : "product-card";

    const icon = document.createElement("div");
    icon.className = compact ? "course-icon icon-orange" : "product-icon";
    const iconLabel = document.createElement("span");
    iconLabel.className = "material-symbols-outlined";
    iconLabel.setAttribute("aria-hidden", "true");
    iconLabel.textContent = product.icon;
    icon.appendChild(iconLabel);

    const title = document.createElement(compact ? "h3" : "h2");
    title.className = compact ? "course-title" : "";
    title.textContent = product.name;

    const description = document.createElement("p");
    description.className = compact ? "course-text" : "";
    description.textContent = product.description;

    const footer = document.createElement("div");
    footer.className = compact ? "course-info" : "product-card-footer";

    const category = document.createElement("span");
    category.className = compact ? "course-level" : "product-category";
    category.textContent = product.category;

    const price = document.createElement("strong");
    price.className = compact ? "course-lessons" : "product-price";
    price.textContent = formatPrice(product.price);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "add-to-cart";
    button.dataset.addToCart = product.id;
    button.textContent = "Adicionar";
    button.setAttribute("aria-label", "Adicionar " + product.name + " ao carrinho");

    footer.append(category, price);
    card.append(icon, title, description, footer, button);
    return card;
}

function renderFeaturedProducts() {
    const list = document.getElementById("course-list");
    if (!list) return;
    list.replaceChildren();
    products.slice(0, 6).forEach(function (product) {
        list.appendChild(createProductCard(product, true));
    });
}

function initializeCarousel() {
    const list = document.getElementById("course-list");
    const previousButton = document.getElementById("btn-prev");
    const nextButton = document.getElementById("btn-next");
    if (!list || !previousButton || !nextButton) return;

    function scrollByCard(direction) {
        const card = list.querySelector(".course-card");
        if (!card) return;

        const gap = parseFloat(window.getComputedStyle(list).gap) || 0;
        const step = card.getBoundingClientRect().width + gap;
        const lastPosition = list.scrollWidth - list.clientWidth;
        if (direction > 0 && list.scrollLeft >= lastPosition - 10) {
            list.scrollTo({ left: 0, behavior: "smooth" });
        } else if (direction < 0 && list.scrollLeft <= 10) {
            list.scrollTo({ left: lastPosition, behavior: "smooth" });
        } else {
            list.scrollBy({ left: step * direction, behavior: "smooth" });
        }
    }

    nextButton.addEventListener("click", function () {
        scrollByCard(1);
    });
    previousButton.addEventListener("click", function () {
        scrollByCard(-1);
    });
}

function renderMenu(query) {
    const grid = document.getElementById("menu-grid");
    if (!grid) return;

    const normalizeText = function (value) {
        return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
    };
    const searchTerm = normalizeText((query || "").trim());
    const results = products.filter(function (product) {
        const searchableText = normalizeText(product.name + " " + product.description + " " + product.category);
        return searchableText.includes(searchTerm);
    });

    grid.replaceChildren();
    results.forEach(function (product) {
        grid.appendChild(createProductCard(product, false));
    });

    const feedback = document.getElementById("search-feedback");
    if (feedback) {
        feedback.textContent = results.length === 0
            ? "Nenhum produto encontrado. Tente buscar por outro nome ou categoria."
            : searchTerm
                ? results.length + (results.length === 1 ? " produto encontrado." : " produtos encontrados.")
                : "";
    }
}

function updateCartCount(cart) {
    const count = cart.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);
    document.querySelectorAll(".cart-count").forEach(function (element) {
        element.textContent = String(count);
    });
}

function renderCart() {
    const itemsElement = document.getElementById("cart-items");
    const emptyElement = document.getElementById("empty-cart");
    const layoutElement = document.getElementById("cart-layout");
    if (!itemsElement || !emptyElement || !layoutElement) return;

    const cart = loadCart();
    updateCartCount(cart);
    itemsElement.replaceChildren();
    emptyElement.hidden = cart.length > 0;
    layoutElement.hidden = cart.length === 0;

    let total = 0;
    cart.forEach(function (item) {
        const product = getProduct(item.id);
        if (!product) return;
        total += product.price * item.quantity;

        const row = document.createElement("article");
        row.className = "cart-item";
        const details = document.createElement("div");
        const title = document.createElement("h2");
        title.textContent = product.name;
        const description = document.createElement("p");
        description.textContent = product.description;
        details.append(title, description);

        const price = document.createElement("strong");
        price.className = "cart-item-price";
        price.textContent = formatPrice(product.price * item.quantity);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";
        controls.setAttribute("aria-label", "Quantidade de " + product.name);
        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.dataset.cartAction = "decrease";
        decrease.dataset.productId = product.id;
        decrease.setAttribute("aria-label", "Diminuir quantidade de " + product.name);
        decrease.textContent = "−";
        const quantity = document.createElement("span");
        quantity.textContent = String(item.quantity);
        const increase = document.createElement("button");
        increase.type = "button";
        increase.dataset.cartAction = "increase";
        increase.dataset.productId = product.id;
        increase.setAttribute("aria-label", "Aumentar quantidade de " + product.name);
        increase.textContent = "+";
        controls.append(decrease, quantity, increase);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-item";
        remove.dataset.cartAction = "remove";
        remove.dataset.productId = product.id;
        remove.textContent = "Remover";

        row.append(details, price, controls, remove);
        itemsElement.appendChild(row);
    });

    const totalElement = document.getElementById("cart-total");
    if (totalElement) totalElement.textContent = formatPrice(total);
}

function updateCart(productId, action) {
    const product = getProduct(productId);
    if (!product) return false;

    const cart = loadCart();
    const item = cart.find(function (entry) {
        return entry.id === productId;
    });

    if (action === "add" && item) item.quantity += 1;
    else if (action === "add") cart.push({ id: productId, quantity: 1 });
    else if (action === "increase" && item) item.quantity += 1;
    else if (action === "decrease" && item) item.quantity -= 1;
    else if (action === "remove") {
        const itemIndex = cart.findIndex(function (entry) {
            return entry.id === productId;
        });
        if (itemIndex !== -1) cart.splice(itemIndex, 1);
    }

    const updatedCart = cart.filter(function (entry) {
        return entry.quantity > 0;
    });
    if (saveCart(updatedCart)) {
        updateCartCount(updatedCart);
        renderCart();
        return true;
    }
    showMessage(
        document.getElementById("checkout-message"),
        "Não foi possível salvar as alterações do carrinho neste navegador.",
        "erro"
    );
    return false;
}

function initializeTheme() {
    const themeButton = document.getElementById("btn-tema");
    let isDark = false;
    try {
        isDark = localStorage.getItem(themeKey) === "dark";
    } catch (error) {
        console.error("Não foi possível carregar a preferência de tema.", error);
    }

    document.body.classList.toggle("escuro", isDark);
    if (!themeButton) return;
    updateThemeButton(themeButton, isDark);

    themeButton.addEventListener("click", function () {
        const nextIsDark = !document.body.classList.contains("escuro");
        document.body.classList.toggle("escuro", nextIsDark);
        updateThemeButton(themeButton, nextIsDark);
        try {
            localStorage.setItem(themeKey, nextIsDark ? "dark" : "light");
        } catch (error) {
            console.error("Não foi possível salvar a preferência de tema.", error);
        }
    });
}

function updateThemeButton(button, isDark) {
    button.textContent = isDark ? "☀️" : "🌙";
    button.setAttribute("aria-label", isDark ? "Ativar modo claro" : "Ativar modo escuro");
    button.setAttribute("aria-pressed", String(isDark));
    button.title = isDark ? "Ativar modo claro" : "Ativar modo escuro";
}

function initializeMenu() {
    const button = document.getElementById("btn-menu");
    const menu = document.getElementById("main-nav");
    if (!button || !menu) return;

    button.addEventListener("click", function () {
        const isOpen = menu.classList.toggle("active");
        button.setAttribute("aria-expanded", String(isOpen));
        button.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
        button.textContent = isOpen ? "×" : "☰";
    });

    menu.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
            menu.classList.remove("active");
            button.setAttribute("aria-expanded", "false");
            button.setAttribute("aria-label", "Abrir menu");
            button.textContent = "☰";
        }
    });
}

function initializeSearch() {
    const queryFromUrl = new URLSearchParams(window.location.search).get("q") || "";
    const queryInput = document.getElementById("search-query");
    const catalogInput = document.getElementById("catalog-query");
    if (queryInput) queryInput.value = queryFromUrl;
    if (catalogInput) catalogInput.value = queryFromUrl;

    document.querySelectorAll(".search-box").forEach(function (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            const input = form.querySelector('input[name="q"]');
            const query = input ? input.value.trim() : "";
            window.location.href = "./cardapio.html?q=" + encodeURIComponent(query);
        });
    });

    if (catalogInput) {
        catalogInput.addEventListener("input", function () {
            renderMenu(catalogInput.value);
        });
    }
}

function showAuthError(error) {
    const message = error && error.message ? error.message : String(error);
    console.error("Falha na autenticação.", error);
    if (message.includes("Invalid login credentials")) return "E-mail ou senha incorretos.";
    if (message.includes("User already registered")) return "Este e-mail já está cadastrado. Tente acessar sua conta.";
    if (message.includes("Email not confirmed")) return "Confirme seu e-mail antes de entrar.";
    if (message.includes("rate limit") || message.includes("security purposes")) return "Muitas tentativas. Aguarde um pouco e tente novamente.";
    if (message.includes("Failed to fetch") || message.includes("NetworkError")) return "Não foi possível conectar ao serviço de autenticação. Verifique sua internet.";
    return "Não foi possível concluir a operação: " + message;
}

function getSupabaseClient() {
    if (typeof supabaseClient === "undefined" || !supabaseClient) return null;
    return supabaseClient;
}

function initializeLogin() {
    const form = document.getElementById("form-login");
    if (!form) return;

    const message = document.getElementById("msg-login");
    const submitButton = form.querySelector('button[type="submit"]');
    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (!form.reportValidity()) return;

        const client = getSupabaseClient();
        if (!client) {
            showMessage(message, "O serviço de autenticação não está disponível. Verifique a conexão e tente novamente.", "erro");
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Entrando...";
        try {
            const response = await client.auth.signInWithPassword({
                email: document.getElementById("login-email").value.trim(),
                password: document.getElementById("login-senha").value
            });
            if (response.error) {
                showMessage(message, showAuthError(response.error), "erro");
                return;
            }
            showMessage(message, "Acesso realizado. Redirecionando...", "sucesso");
            window.setTimeout(function () {
                window.location.href = "./index.html";
            }, 900);
        } catch (error) {
            showMessage(message, showAuthError(error), "erro");
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Entrar";
        }
    });

    const resetButton = document.getElementById("forgot-password");
    if (resetButton) {
        resetButton.addEventListener("click", async function () {
            const emailInput = document.getElementById("login-email");
            if (!emailInput.value.trim()) {
                showMessage(message, "Informe seu e-mail para solicitar a recuperação da senha.", "erro");
                emailInput.focus();
                return;
            }
            if (!emailInput.checkValidity()) {
                showMessage(message, "Informe um e-mail válido.", "erro");
                emailInput.focus();
                return;
            }

            const client = getSupabaseClient();
            if (!client) {
                showMessage(message, "O serviço de autenticação não está disponível. Verifique a conexão e tente novamente.", "erro");
                return;
            }

            resetButton.disabled = true;
            try {
                const response = await client.auth.resetPasswordForEmail(emailInput.value.trim());
                if (response.error) {
                    showMessage(message, showAuthError(response.error), "erro");
                    return;
                }
                showMessage(message, "Se este e-mail estiver cadastrado, você receberá as instruções de recuperação.", "sucesso");
            } catch (error) {
                showMessage(message, showAuthError(error), "erro");
            } finally {
                resetButton.disabled = false;
            }
        });
    }
}

function initializeRegistration() {
    const form = document.getElementById("form-cadastro");
    if (!form) return;

    const message = document.getElementById("msg-cadastro");
    const submitButton = form.querySelector('button[type="submit"]');
    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (!form.reportValidity()) return;

        const name = document.getElementById("cadastro-nome").value.trim();
        const email = document.getElementById("cadastro-email").value.trim();
        const password = document.getElementById("cadastro-senha").value;
        const confirmation = document.getElementById("cadastro-confirmar").value;
        if (name.length < 3) {
            showMessage(message, "Digite seu nome completo.", "erro");
            return;
        }
        if (password.length < 6) {
            showMessage(message, "A senha deve ter pelo menos 6 caracteres.", "erro");
            return;
        }
        if (password !== confirmation) {
            showMessage(message, "As senhas não correspondem.", "erro");
            return;
        }

        const client = getSupabaseClient();
        if (!client) {
            showMessage(message, "O serviço de autenticação não está disponível. Verifique a conexão e tente novamente.", "erro");
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Criando conta...";
        try {
            const response = await client.auth.signUp({
                email: email,
                password: password,
                options: { data: { nome: name } }
            });
            if (response.error) {
                showMessage(message, showAuthError(response.error), "erro");
                return;
            }
            const needsConfirmation = !response.data.session;
            showMessage(
                message,
                needsConfirmation
                    ? "Cadastro iniciado. Confira seu e-mail para confirmar a conta."
                    : "Conta criada com sucesso. Você já pode acessar o cardápio.",
                "sucesso"
            );
            form.reset();
        } catch (error) {
            showMessage(message, showAuthError(error), "erro");
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Criar conta";
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const year = document.getElementById("ano");
    if (year) year.textContent = String(new Date().getFullYear());

    renderFeaturedProducts();
    initializeCarousel();
    renderMenu(new URLSearchParams(window.location.search).get("q") || "");
    updateCartCount(loadCart());
    renderCart();
    initializeTheme();
    initializeMenu();
    initializeSearch();
    initializeLogin();
    initializeRegistration();

    document.addEventListener("click", function (event) {
        const addButton = event.target.closest("[data-add-to-cart]");
        if (addButton) {
            const saved = updateCart(addButton.dataset.addToCart, "add");
            const originalText = addButton.textContent;
            addButton.textContent = saved ? "Adicionado" : "Falha ao salvar";
            window.setTimeout(function () {
                addButton.textContent = originalText;
            }, 900);
            return;
        }

        const cartButton = event.target.closest("[data-cart-action]");
        if (cartButton) {
            updateCart(cartButton.dataset.productId, cartButton.dataset.cartAction);
        }
    });

    const checkoutButton = document.getElementById("checkout-button");
    if (checkoutButton) {
        checkoutButton.addEventListener("click", function () {
            showMessage(
                document.getElementById("checkout-message"),
                "A lista e o total foram calculados localmente. Para enviar ou confirmar o pedido, é necessário conectar um backend de delivery.",
                ""
            );
        });
    }
});
