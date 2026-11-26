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
const ordersKey = "ze-fominha-demo-orders-v1";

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
    const baseClass = element.classList.contains("auth-status") ? "auth-status" : "form-message";
    element.className = type ? baseClass + " " + type : baseClass;
    element.hidden = false;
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

function renderCheckout() {
    const layout = document.getElementById("checkout-layout");
    const empty = document.getElementById("checkout-empty");
    const itemsElement = document.getElementById("checkout-items");
    if (!layout || !empty || !itemsElement) return;

    const cart = loadCart();
    updateCartCount(cart);
    layout.hidden = cart.length === 0;
    empty.hidden = cart.length > 0;
    itemsElement.replaceChildren();

    let totalCents = 0;
    cart.forEach(function (item) {
        const product = getProduct(item.id);
        if (!product) return;
        const lineTotalCents = Math.round(product.price * 100) * item.quantity;
        totalCents += lineTotalCents;

        const row = document.createElement("div");
        row.className = "checkout-line";
        const name = document.createElement("span");
        name.textContent = item.quantity + " × " + product.name;
        const price = document.createElement("strong");
        price.textContent = formatPrice(lineTotalCents / 100);
        row.append(name, price);
        itemsElement.appendChild(row);
    });

    const subtotal = document.getElementById("checkout-subtotal");
    if (subtotal) subtotal.textContent = formatPrice(totalCents / 100);
}

function initializeCheckout() {
    const form = document.getElementById("checkout-form");
    if (!form) return;

    const message = document.getElementById("checkout-message");
    const submitButton = document.getElementById("checkout-submit");
    const changeField = document.getElementById("change-field");
    const cashInput = document.getElementById("cash-change");
    const layout = document.getElementById("checkout-layout");
    const success = document.getElementById("checkout-success");
    let submitting = false;

    renderCheckout();

    form.querySelectorAll('input[name="payment"]').forEach(function (input) {
        input.addEventListener("change", function () {
            const isCash = input.checked && input.value === "Dinheiro";
            if (changeField) changeField.hidden = !isCash;
            if (cashInput) {
                cashInput.required = false;
                if (!isCash) cashInput.value = "";
            }
        });
    });

    window.addEventListener("storage", function (event) {
        if (event.key === cartKey) renderCheckout();
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (submitting) return;

        const cart = loadCart();
        if (cart.length === 0) {
            renderCheckout();
            showMessage(message, "Seu carrinho está vazio. Adicione produtos antes de continuar.", "erro");
            return;
        }

        const formData = new FormData(form);
        const requiredAddressFields = [
            { name: "name", id: "delivery-name", label: "nome de quem recebe" },
            { name: "street", id: "delivery-street", label: "rua ou avenida" },
            { name: "number", id: "delivery-number", label: "número" },
            { name: "neighborhood", id: "delivery-neighborhood", label: "bairro" }
        ];
        const emptyAddressField = requiredAddressFields.find(function (field) {
            return !String(formData.get(field.name) || "").trim();
        });
        if (emptyAddressField) {
            showMessage(message, "Informe " + emptyAddressField.label + " para continuar.", "erro");
            document.getElementById(emptyAddressField.id).focus();
            return;
        }

        const phone = String(formData.get("phone") || "").trim();
        const phoneDigits = phone.replace(/\D/g, "");
        if (phoneDigits.length < 10 || phoneDigits.length > 11) {
            showMessage(message, "Informe um telefone válido com DDD (10 ou 11 dígitos).", "erro");
            document.getElementById("delivery-phone").focus();
            return;
        }

        const postalCode = String(formData.get("postalCode") || "").replace(/\D/g, "");
        if (postalCode.length !== 8) {
            showMessage(message, "Informe um CEP válido com 8 dígitos.", "erro");
            document.getElementById("delivery-cep").focus();
            return;
        }

        const payment = String(formData.get("payment") || "");
        if (!payment) {
            showMessage(message, "Escolha uma forma de pagamento para continuar.", "erro");
            return;
        }

        const items = [];
        let totalCents = 0;
        cart.forEach(function (item) {
            const product = getProduct(item.id);
            if (!product) return;
            const unitPriceCents = Math.round(product.price * 100);
            totalCents += unitPriceCents * item.quantity;
            items.push({
                id: product.id,
                name: product.name,
                quantity: item.quantity,
                unitPriceCents: unitPriceCents
            });
        });
        if (items.length === 0) {
            showMessage(message, "Não foi possível validar os itens do carrinho. Volte ao carrinho e tente novamente.", "erro");
            return;
        }

        let cashChangeCents = null;
        if (payment === "Dinheiro" && String(formData.get("cashChange") || "").trim()) {
            const cashValue = Number(formData.get("cashChange"));
            cashChangeCents = Math.round(cashValue * 100);
            if (!Number.isFinite(cashValue) || cashChangeCents < totalCents) {
                showMessage(message, "O valor informado para troco deve ser igual ou maior que o total dos itens (" + formatPrice(totalCents / 100) + ").", "erro");
                if (cashInput) cashInput.focus();
                return;
            }
        }

        submitting = true;
        if (submitButton) submitButton.disabled = true;
        let originalOrders;
        let ordersWereSaved = false;
        let rollbackFailed = false;
        let savedOrder;
        try {
            const storedOrders = localStorage.getItem(ordersKey);
            const orders = storedOrders ? JSON.parse(storedOrders) : [];
            if (!Array.isArray(orders)) throw new Error("O histórico local de pedidos está em formato inválido.");
            originalOrders = storedOrders;

            const orderId = window.crypto && typeof window.crypto.randomUUID === "function"
                ? window.crypto.randomUUID()
                : "ZF-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
            savedOrder = {
                id: orderId,
                createdAt: new Date().toISOString(),
                recipient: {
                    name: String(formData.get("name") || "").trim(),
                    phone: phone,
                    postalCode: postalCode,
                    street: String(formData.get("street") || "").trim(),
                    number: String(formData.get("number") || "").trim(),
                    neighborhood: String(formData.get("neighborhood") || "").trim(),
                    complement: String(formData.get("complement") || "").trim(),
                    reference: String(formData.get("reference") || "").trim()
                },
                payment: payment,
                cashChangeCents: cashChangeCents,
                items: items,
                subtotalCents: totalCents,
                deliveryFeeCents: null,
                status: "Demonstração local — não enviado"
            };

            localStorage.setItem(ordersKey, JSON.stringify(orders.concat(savedOrder)));
            ordersWereSaved = true;
            localStorage.removeItem(cartKey);
        } catch (error) {
            console.error("Não foi possível registrar a demonstração do pedido.", error);
            if (ordersWereSaved) {
                try {
                    if (originalOrders === null) localStorage.removeItem(ordersKey);
                    else localStorage.setItem(ordersKey, originalOrders);
                } catch (rollbackError) {
                    rollbackFailed = true;
                    console.error("Não foi possível reverter o registro local após uma falha.", rollbackError);
                }
            }
            const failureMessage = rollbackFailed
                ? "Não foi possível concluir o registro com segurança. O carrinho foi mantido e o resumo pode ter sido salvo; verifique os dados locais antes de tentar novamente."
                : "Não foi possível registrar o resumo neste navegador. O carrinho foi mantido; tente novamente.";
            showMessage(message, failureMessage, "erro");
            submitting = false;
            if (submitButton) submitButton.disabled = false;
            return;
        }

        updateCartCount([]);
        if (layout) layout.hidden = true;
        if (success) {
            success.replaceChildren();
            const icon = document.createElement("span");
            icon.className = "material-symbols-outlined checkout-success-icon";
            icon.setAttribute("aria-hidden", "true");
            icon.textContent = "task_alt";
            const heading = document.createElement("h2");
            heading.textContent = "Resumo registrado neste navegador";
            const id = document.createElement("p");
            id.append("Identificador local: ");
            const idValue = document.createElement("strong");
            idValue.textContent = savedOrder.id;
            id.appendChild(idValue);
            const notice = document.createElement("p");
            notice.className = "checkout-disclaimer";
            notice.textContent = "Este é apenas um registro de demonstração. O pedido não foi enviado ao restaurante, não foi confirmado para preparo e nenhum pagamento foi processado.";
            const link = document.createElement("a");
            link.className = "btn-hero";
            link.href = "./cardapio.html";
            link.textContent = "Voltar ao cardápio";
            success.append(icon, heading, id, notice, link);
            success.hidden = false;
            success.setAttribute("tabindex", "-1");
            success.focus();
        }
    });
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
        let redirecting = false;
        try {
            const response = await client.auth.signInWithPassword({
                email: document.getElementById("login-email").value.trim(),
                password: document.getElementById("login-senha").value
            });
            if (response.error) {
                showMessage(message, showAuthError(response.error), "erro");
                return;
            }
            if (!response.data || !response.data.session) {
                showMessage(message, "Não foi possível iniciar sua sessão. Confira seus dados e tente novamente.", "erro");
                return;
            }
            showMessage(message, "Acesso realizado. Redirecionando...", "sucesso");
            redirecting = true;
            window.setTimeout(function () {
                window.location.href = "./index.html";
            }, 900);
        } catch (error) {
            showMessage(message, showAuthError(error), "erro");
        } finally {
            if (!redirecting) {
                submitButton.disabled = false;
                submitButton.textContent = "Entrar";
            }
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
        let redirecting = false;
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
            const user = response.data && response.data.user;
            if (!user || (Array.isArray(user.identities) && user.identities.length === 0)) {
                showMessage(message, "Não foi possível concluir o cadastro. Confira os dados ou tente acessar sua conta.", "erro");
                return;
            }

            const needsConfirmation = !response.data.session;
            showMessage(
                message,
                needsConfirmation
                    ? "Cadastro concluído. Confira seu e-mail para confirmar a conta. Redirecionando..."
                    : "Conta criada com sucesso. Redirecionando...",
                "sucesso"
            );
            redirecting = true;
            window.setTimeout(function () {
                window.location.href = needsConfirmation
                    ? "./index.html?cadastro=confirmacao"
                    : "./index.html?cadastro=sucesso";
            }, 900);
        } catch (error) {
            showMessage(message, showAuthError(error), "erro");
        } finally {
            if (!redirecting) {
                submitButton.disabled = false;
                submitButton.textContent = "Criar conta";
            }
        }
    });
}

function initializeHomeAuth() {
    const status = document.getElementById("auth-status");
    if (!status) return;

    function showRegistrationNotice() {
        const registrationStatus = new URLSearchParams(window.location.search).get("cadastro");
        if (registrationStatus === "confirmacao") {
            showMessage(status, "Cadastro concluído. Confirme seu e-mail para ativar a conta.", "sucesso");
        } else if (registrationStatus === "sucesso") {
            showMessage(status, "Conta criada com sucesso.", "sucesso");
        }
        if (registrationStatus) {
            window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
        }
    }

    showRegistrationNotice();
    const client = getSupabaseClient();
    if (!client) return;

    function showAuthState(user) {
        const registerLink = document.getElementById("account-register");
        const loginLink = document.getElementById("account-login");
        const mobileRegisterLink = document.getElementById("nav-register");
        const mobileLoginLink = document.getElementById("nav-login");
        const greeting = document.getElementById("user-greeting");
        const logoutButton = document.getElementById("btn-logout");
        const mobileLogoutLink = document.getElementById("nav-logout");

        [registerLink, loginLink, mobileRegisterLink, mobileLoginLink].forEach(function (element) {
            if (element) element.hidden = Boolean(user);
        });
        if (greeting) {
            const metadataName = user && user.user_metadata && user.user_metadata.nome;
            const displayName = metadataName || (user && user.email ? user.email.split("@")[0] : "");
            greeting.textContent = displayName ? "Olá, " + displayName + "!" : "";
            greeting.hidden = !user;
        }
        if (logoutButton) logoutButton.hidden = !user;
        if (mobileLogoutLink) mobileLogoutLink.hidden = !user;
    }

    async function loadSession() {
        try {
            const response = await client.auth.getSession();
            if (response.error) throw response.error;
            showAuthState(response.data.session ? response.data.session.user : null);
        } catch (error) {
            console.error("Não foi possível verificar a sessão do usuário.", error);
            showMessage(status, "Não foi possível verificar sua sessão. Atualize a página ou tente novamente.", "erro");
        }
    }

    async function logout() {
        const buttons = [
            document.getElementById("btn-logout"),
            document.getElementById("nav-logout")
        ].filter(Boolean);
        buttons.forEach(function (button) {
            button.setAttribute("aria-disabled", "true");
        });
        try {
            const response = await client.auth.signOut();
            if (response.error) throw response.error;
            showAuthState(null);
            showMessage(status, "Você saiu da sua conta.", "sucesso");
        } catch (error) {
            console.error("Não foi possível encerrar a sessão.", error);
            showMessage(status, "Não foi possível sair da conta. Tente novamente.", "erro");
        } finally {
            buttons.forEach(function (button) {
                button.removeAttribute("aria-disabled");
            });
        }
    }

    const logoutButton = document.getElementById("btn-logout");
    const mobileLogoutLink = document.getElementById("nav-logout");
    if (logoutButton) logoutButton.addEventListener("click", logout);
    if (mobileLogoutLink) {
        mobileLogoutLink.addEventListener("click", function (event) {
            event.preventDefault();
            logout();
        });
    }

    loadSession();
    client.auth.onAuthStateChange(function (_event, session) {
        showAuthState(session ? session.user : null);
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
    initializeHomeAuth();
    initializeCheckout();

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
});
