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
const addressKey = "ze-fominha-address-v1";
const catalogCategories = ["Hambúrguer", "Combo", "Porção", "Hot dog", "Bebida"];
let activeCategory = "Todos";
let activeSearch = "";

function formatPrice(value) {
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function getProduct(id) {
    return products.find(function (product) {
        return product.id === id;
    });
}

function getCatalogProducts() {
    return products.filter(function (product) {
        return product.category !== "Extra";
    });
}

function getAddons() {
    return products.filter(function (product) {
        return product.category === "Extra";
    });
}

function getUnitPriceCents(item) {
    const product = getProduct(item.id);
    if (!product) return 0;
    const addonCents = (item.options && Array.isArray(item.options.addons) ? item.options.addons : [])
        .reduce(function (total, addonId) {
            const addon = getProduct(addonId);
            return total + (addon && addon.category === "Extra" ? Math.round(addon.price * 100) : 0);
        }, 0);
    let drinkUpgradeCents = 0;
    if (item.options && item.options.drinkId && Number.isSafeInteger(restaurantConfig.productPricing.comboIncludedDrinkCents)) {
        const drink = getProduct(item.options.drinkId);
        if (drink) drinkUpgradeCents = Math.max(0, Math.round(drink.price * 100) - restaurantConfig.productPricing.comboIncludedDrinkCents);
    }
    return Math.round(product.price * 100) + addonCents + drinkUpgradeCents;
}

function hasUnpricedComboDrink(cart) {
    const pricing = restaurantConfig && restaurantConfig.productPricing;
    return (!pricing || !Number.isSafeInteger(pricing.comboIncludedDrinkCents) || pricing.comboIncludedDrinkCents < 0)
        && cart.some(function (item) { return item.options && item.options.drinkId && getProduct(item.id).category === "Combo"; });
}

function loadCart() {
    try {
        const savedCart = localStorage.getItem(cartKey);
        if (!savedCart) return [];

        const parsedCart = JSON.parse(savedCart);
        if (!Array.isArray(parsedCart)) throw new Error("Formato de carrinho inválido.");

        return parsedCart.filter(function (item) {
            if (!item || !getProduct(item.id) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) return false;
            const options = item.options && typeof item.options === "object" ? item.options : {};
            const allowedAddons = getAddons().map(function (addon) { return addon.id; });
            item.options = {
                addons: Array.isArray(options.addons) ? options.addons.filter(function (id) { return allowedAddons.includes(id); }) : [],
                removedIngredients: Array.isArray(options.removedIngredients) ? options.removedIngredients.filter(function (value) { return typeof value === "string" && value.length <= 40; }) : [],
                notes: typeof options.notes === "string" ? options.notes.slice(0, 180) : "",
                drinkId: typeof options.drinkId === "string" && getProduct(options.drinkId) && getProduct(options.drinkId).category === "Bebida" ? options.drinkId : ""
            };
            item.key = typeof item.key === "string" ? item.key : "legacy-" + item.id;
            return true;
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

    const categoryImages = {
        "Hambúrguer": "./Assets/products/produto-hamburguer.jpg",
        "Combo": "./Assets/products/produto-combo.jpg",
        "Hot dog": "./Assets/products/produto-hotdog.jpg",
        "Porção": "./Assets/products/produto-porcao.jpg",
        "Bebida": "./Assets/products/produto-bebida.jpg"
    };
    const imagePath = categoryImages[product.category];
    if (imagePath) {
        const image = document.createElement("img");
        image.className = "product-photo";
        image.src = imagePath;
        image.alt = "Imagem ilustrativa de " + product.category.toLocaleLowerCase("pt-BR") + " do cardápio";
        image.loading = "lazy";
        image.addEventListener("error", function () { image.hidden = true; });
        card.appendChild(image);
    }

    const icon = document.createElement("div");
    icon.className = compact ? "course-icon icon-orange" : "product-icon";
    const iconLabel = document.createElement("span");
    iconLabel.className = "material-symbols-outlined";
    iconLabel.setAttribute("aria-hidden", "true");
    iconLabel.textContent = product.icon;
    icon.appendChild(iconLabel);
    if (imagePath) icon.hidden = true;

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
    const canCustomize = ["Hambúrguer", "Combo", "Hot dog"].includes(product.category);
    if (canCustomize) {
        button.dataset.customizeProduct = product.id;
        button.textContent = "Personalizar";
        button.setAttribute("aria-label", "Personalizar " + product.name + " e adicionar ao carrinho");
    } else {
        button.dataset.addToCart = product.id;
        button.textContent = "Adicionar";
        button.setAttribute("aria-label", "Adicionar " + product.name + " ao carrinho");
    }

    footer.append(category, price);
    card.append(icon, title, description, footer, button);
    return card;
}

function renderFeaturedProducts() {
    const list = document.getElementById("course-list");
    if (!list) return;
    list.replaceChildren();
    getCatalogProducts().slice(0, 6).forEach(function (product) {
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

function renderCategoryFilters() {
    const container = document.getElementById("category-filters");
    if (!container) return;
    container.replaceChildren();
    ["Todos"].concat(catalogCategories.filter(function (category) {
        return getCatalogProducts().some(function (product) { return product.category === category; });
    })).forEach(function (category) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "category-filter";
        button.textContent = category;
        button.setAttribute("aria-pressed", String(activeCategory === category));
        if (activeCategory === category) button.classList.add("active");
        button.addEventListener("click", function () {
            activeCategory = category;
            renderCategoryFilters();
            renderMenu(activeSearch);
        });
        container.appendChild(button);
    });
}

function renderMenu(query) {
    const grid = document.getElementById("menu-grid");
    if (!grid) return;

    const normalizeText = function (value) {
        return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
    };
    activeSearch = (query || "").trim();
    const searchTerm = normalizeText(activeSearch);
    const results = getCatalogProducts().filter(function (product) {
        const searchableText = normalizeText(product.name + " " + product.description + " " + product.category);
        return searchableText.includes(searchTerm) && (activeCategory === "Todos" || product.category === activeCategory);
    });

    grid.replaceChildren();
    results.forEach(function (product) {
        grid.appendChild(createProductCard(product, false));
    });

    const feedback = document.getElementById("search-feedback");
    if (feedback) {
        feedback.textContent = results.length === 0
            ? "Nenhum produto encontrado. Tente buscar por outro nome ou categoria."
            : searchTerm || activeCategory !== "Todos"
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

    let totalCents = 0;
    const pricingPending = hasUnpricedComboDrink(cart);
    cart.forEach(function (item) {
        const product = getProduct(item.id);
        if (!product) return;
        const unitPriceCents = getUnitPriceCents(item);
        totalCents += unitPriceCents * item.quantity;

        const row = document.createElement("article");
        row.className = "cart-item";
        row.dataset.itemKey = item.key;
        const details = document.createElement("div");
        const title = document.createElement("h2");
        title.textContent = product.name;
        const description = document.createElement("p");
        description.textContent = product.description;
        details.append(title, description);
        const options = item.options || {};
        const addonNames = (options.addons || []).map(function (addonId) {
            const addon = getProduct(addonId);
            return addon ? addon.name.replace(/^Extra de | Extra$/, "") : "";
        }).filter(Boolean);
        const optionDetails = [];
        if (addonNames.length) optionDetails.push("Adicionais: " + addonNames.join(", "));
        if (options.removedIngredients && options.removedIngredients.length) optionDetails.push("Sem: " + options.removedIngredients.join(", "));
        if (options.drinkId && getProduct(options.drinkId)) optionDetails.push("Bebida do combo: " + getProduct(options.drinkId).name);
        if (options.notes) optionDetails.push("Observações: " + options.notes);
        if (optionDetails.length) {
            const customization = document.createElement("p");
            customization.className = "cart-customization";
            customization.textContent = optionDetails.join(" · ");
            details.appendChild(customization);
        }

        const price = document.createElement("strong");
        price.className = "cart-item-price";
        price.textContent = hasUnpricedComboDrink([item]) ? "Preço da bebida pendente" : formatPrice(unitPriceCents * item.quantity / 100);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";
        controls.setAttribute("aria-label", "Quantidade de " + product.name);
        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.dataset.cartAction = "decrease";
        decrease.dataset.productId = product.id;
        decrease.dataset.itemKey = item.key;
        decrease.setAttribute("aria-label", "Diminuir quantidade de " + product.name);
        decrease.textContent = "−";
        const quantity = document.createElement("span");
        quantity.textContent = String(item.quantity);
        const increase = document.createElement("button");
        increase.type = "button";
        increase.dataset.cartAction = "increase";
        increase.dataset.productId = product.id;
        increase.dataset.itemKey = item.key;
        increase.setAttribute("aria-label", "Aumentar quantidade de " + product.name);
        increase.textContent = "+";
        controls.append(decrease, quantity, increase);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-item";
        remove.dataset.cartAction = "remove";
        remove.dataset.productId = product.id;
        remove.dataset.itemKey = item.key;
        remove.textContent = "Remover";

        row.append(details, price, controls, remove);
        itemsElement.appendChild(row);
    });

    const totalElement = document.getElementById("cart-total");
    if (totalElement) totalElement.textContent = pricingPending ? "Pendente de configuração" : formatPrice(totalCents / 100);
    const totalLabel = document.getElementById("cart-total-label");
    if (totalLabel) totalLabel.textContent = pricingPending ? "Subtotal parcial" : "Total dos itens";
}

function openProductCustomizer(productId) {
    const product = getProduct(productId);
    if (!product) return;
    let dialog = document.getElementById("product-customizer");
    if (!dialog) {
        dialog = document.createElement("dialog");
        dialog.id = "product-customizer";
        dialog.className = "customizer-dialog";
        document.body.appendChild(dialog);
    }

    dialog.replaceChildren();
    const form = document.createElement("form");
    form.method = "dialog";
    form.className = "customizer-form";
    const title = document.createElement("h2");
    title.textContent = "Personalize " + product.name;
    const addonsTitle = document.createElement("h3");
    addonsTitle.textContent = "Adicionais";
    const addons = document.createElement("div");
    addons.className = "customizer-options";
    getAddons().forEach(function (addon) {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "checkbox";
        input.name = "addon";
        input.value = addon.id;
        const text = document.createElement("span");
        text.textContent = addon.name + " (+" + formatPrice(addon.price) + ")";
        label.append(input, text);
        addons.appendChild(label);
    });

    const ingredientValues = product.description.replace(/\.$/, "").replace(/ e /g, ", ").split(",").map(function (value) {
        return value.trim();
    }).filter(function (value) {
        return value && !/^pão$/i.test(value) && !/^dois hambúrgueres$/i.test(value);
    });
    const ingredientsTitle = document.createElement("h3");
    ingredientsTitle.textContent = "Remover ingredientes (se permitido no preparo)";
    const ingredients = document.createElement("div");
    ingredients.className = "customizer-options";
    ingredientValues.forEach(function (ingredient) {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "checkbox";
        input.name = "remove";
        input.value = ingredient;
        const text = document.createElement("span");
        text.textContent = "Sem " + ingredient;
        label.append(input, text);
        ingredients.appendChild(label);
    });

    let drinkField;
    if (product.category === "Combo") {
        const drinkLabel = document.createElement("label");
        drinkLabel.className = "form-group";
        drinkLabel.htmlFor = "combo-drink";
        drinkLabel.textContent = "Refrigerante incluído no combo";
        const select = document.createElement("select");
        select.className = "form-control";
        select.name = "drinkId";
        select.id = "combo-drink";
        select.required = true;
        const prompt = document.createElement("option");
        prompt.value = "";
        prompt.textContent = "Escolha uma opção";
        select.appendChild(prompt);
        ["refri-lata", "refri-600", "refri-1l"].forEach(function (drinkId) {
            const drink = getProduct(drinkId);
            if (!drink) return;
            const option = document.createElement("option");
            option.value = drink.id;
            option.textContent = drink.name;
            select.appendChild(option);
        });
        drinkLabel.appendChild(select);
        const drinkHint = document.createElement("small");
        drinkHint.className = "form-hint";
        drinkHint.textContent = "Configure em js/config.js o valor incluído para calcular corretamente eventual diferença de preço.";
        drinkField = drinkLabel;
        drinkField.appendChild(drinkHint);
    }

    const notesLabel = document.createElement("label");
    notesLabel.className = "form-group";
    notesLabel.htmlFor = "product-notes";
    notesLabel.textContent = "Observação (opcional)";
    const notes = document.createElement("textarea");
    notes.className = "form-control";
    notes.id = "product-notes";
    notes.name = "notes";
    notes.maxLength = 180;
    notes.placeholder = "Ex.: pouco molho";
    notesLabel.appendChild(notes);

    const pricePreview = document.createElement("p");
    pricePreview.className = "customizer-price";
    const updatePricePreview = function () {
        const addonTotal = Array.from(form.querySelectorAll('input[name="addon"]:checked')).reduce(function (total, input) {
            const addon = getProduct(input.value);
            return total + (addon ? Math.round(addon.price * 100) : 0);
        }, 0);
        const basePrice = Math.round(product.price * 100) + addonTotal;
        const hasDrink = Boolean(drinkField && drinkField.querySelector("select").value);
        pricePreview.textContent = "Preço por unidade: " + formatPrice(basePrice / 100)
            + (hasDrink && !Number.isSafeInteger(restaurantConfig.productPricing.comboIncludedDrinkCents)
                ? " — diferença da bebida pendente de configuração"
                : "");
    };
    addons.addEventListener("change", updatePricePreview);
    if (drinkField) drinkField.addEventListener("change", updatePricePreview);
    updatePricePreview();

    const buttons = document.createElement("div");
    buttons.className = "customizer-actions";
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "btn-hero-outline";
    cancel.textContent = "Cancelar";
    cancel.addEventListener("click", function () { dialog.close(); });
    const add = document.createElement("button");
    add.type = "submit";
    add.className = "btn-hero";
    add.textContent = "Adicionar ao carrinho";
    buttons.append(cancel, add);

    form.append(title, addonsTitle, addons);
    if (ingredientValues.length) form.append(ingredientsTitle, ingredients);
    if (drinkField) form.appendChild(drinkField);
    form.append(notesLabel, pricePreview, buttons);
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const options = {
            addons: Array.from(form.querySelectorAll('input[name="addon"]:checked')).map(function (input) { return input.value; }),
            removedIngredients: Array.from(form.querySelectorAll('input[name="remove"]:checked')).map(function (input) { return input.value; }),
            notes: notes.value.trim(),
            drinkId: drinkField ? drinkField.querySelector("select").value : ""
        };
        if (updateCart(product.id, "add", options)) dialog.close();
    });
    dialog.appendChild(form);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
}

function getDeliveryQuote(neighborhood, subtotalCents) {
    const delivery = restaurantConfig && restaurantConfig.delivery ? restaurantConfig.delivery : {};
    const normalize = function (value) {
        return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLocaleLowerCase("pt-BR");
    };
    const areas = Array.isArray(delivery.serviceAreas) ? delivery.serviceAreas : [];
    const area = areas.find(function (value) { return normalize(value) === normalize(neighborhood); });
    if (areas.length && !area) return { configured: true, supported: false, feeCents: null };
    const feeMap = delivery.neighborhoodFeesCents || {};
    const key = Object.keys(feeMap).find(function (value) { return normalize(value) === normalize(neighborhood); });
    const feeCents = key ? feeMap[key] : delivery.fixedFeeCents;
    if (!Number.isSafeInteger(feeCents) || feeCents < 0) return { configured: false, supported: true, feeCents: null };
    const minimum = delivery.minimumOrderCents;
    return {
        configured: true,
        supported: true,
        feeCents: feeCents,
        minimumOrderCents: Number.isSafeInteger(minimum) && minimum >= 0 ? minimum : null,
        amountMissingCents: Number.isSafeInteger(minimum) && minimum >= 0 ? Math.max(0, minimum - subtotalCents) : 0
    };
}

function getRestaurantStatus(date) {
    const hours = restaurantConfig && restaurantConfig.openingHours;
    if (!hours || !Array.isArray(hours.days) || !hours.days.length || !hours.opensAt || !hours.closesAt) return null;
    const parseTime = function (value) {
        const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
        return match ? Number(match[1]) * 60 + Number(match[2]) : null;
    };
    const opens = parseTime(hours.opensAt);
    const closes = parseTime(hours.closesAt);
    if (opens === null || closes === null || opens === closes) return null;
    const current = date.getHours() * 60 + date.getMinutes();
    const day = date.getDay();
    const previousDay = (day + 6) % 7;
    if (opens < closes) return hours.days.includes(day) && current >= opens && current < closes;
    return (hours.days.includes(day) && current >= opens) || (hours.days.includes(previousDay) && current < closes);
}

function initializeRestaurantInfo() {
    const config = restaurantConfig || {};
    document.querySelectorAll("[data-restaurant-phone]").forEach(function (element) {
        element.textContent = config.phone || "Não configurado";
    });
    document.querySelectorAll("[data-restaurant-address]").forEach(function (element) {
        element.textContent = config.address || "Não configurado";
    });
    document.querySelectorAll("[data-restaurant-instagram]").forEach(function (element) {
        element.textContent = config.instagramUrl || "Não configurado";
    });
    document.querySelectorAll("[data-restaurant-contact]").forEach(function (element) {
        element.textContent = config.contactEmail || "Não configurado";
    });
    document.querySelectorAll("[data-restaurant-status]").forEach(function (element) {
        const open = getRestaurantStatus(new Date());
        element.textContent = open === null
            ? "Horário de funcionamento não configurado."
            : open ? "Aberto agora." : "Fechado no momento. Novos pedidos estão bloqueados.";
        element.classList.toggle("closed", open === false);
    });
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

    const pricingPending = hasUnpricedComboDrink(cart);
    const subtotalCents = cart.reduce(function (total, item) {
        return total + getUnitPriceCents(item) * item.quantity;
    }, 0);
    cart.forEach(function (item) {
        const product = getProduct(item.id);
        if (!product) return;
        const row = document.createElement("div");
        row.className = "checkout-line";
        const name = document.createElement("span");
        name.textContent = item.quantity + " × " + product.name;
        const price = document.createElement("strong");
        price.textContent = formatPrice(getUnitPriceCents(item) * item.quantity / 100);
        row.append(name, price);
        itemsElement.appendChild(row);

        const options = item.options || {};
        const details = [];
        (options.addons || []).forEach(function (id) {
            const addon = getProduct(id);
            if (addon) details.push(addon.name);
        });
        if (options.removedIngredients && options.removedIngredients.length) details.push("Sem " + options.removedIngredients.join(", "));
        if (options.drinkId && getProduct(options.drinkId)) details.push("Bebida: " + getProduct(options.drinkId).name);
        if (options.notes) details.push("Obs.: " + options.notes);
        if (details.length) {
            const note = document.createElement("small");
            note.className = "checkout-customization";
            note.textContent = details.join(" · ");
            itemsElement.appendChild(note);
        }
    });
    const subtotal = document.getElementById("checkout-subtotal");
    if (subtotal) subtotal.textContent = pricingPending ? "Pendente de configuração" : formatPrice(subtotalCents / 100);
    updateDeliverySummary(subtotalCents, pricingPending);
}

function updateDeliverySummary(subtotalCents, pricingPending) {
    const neighborhood = document.getElementById("delivery-neighborhood");
    const quote = getDeliveryQuote(neighborhood ? neighborhood.value : "", subtotalCents);
    const fee = document.getElementById("checkout-delivery");
    const total = document.getElementById("checkout-total");
    const note = document.getElementById("checkout-delivery-note");
    if (fee) fee.textContent = quote.configured && quote.supported ? formatPrice(quote.feeCents / 100) : "Pendente de configuração";
    if (total) total.textContent = !pricingPending && quote.configured && quote.supported ? formatPrice((subtotalCents + quote.feeCents) / 100) : "Indisponível";
    if (note) note.textContent = pricingPending
        ? "Configure o valor do refrigerante já incluído no combo em js/config.js para calcular a diferença da bebida escolhida."
        : !quote.supported
        ? "O bairro informado não está entre as áreas de entrega configuradas."
        : !quote.configured
            ? "Configure a taxa fixa ou as taxas por bairro em js/config.js antes de aceitar pedidos."
            : quote.amountMissingCents > 0
                ? "Pedido mínimo: " + formatPrice(quote.minimumOrderCents / 100) + ". Faltam " + formatPrice(quote.amountMissingCents / 100) + "."
                : "Taxa conforme configuração em js/config.js. O pedido depende da aceitação do estabelecimento.";
}

function initializeCheckout() {
    const form = document.getElementById("checkout-form");
    if (!form) return;
    const message = document.getElementById("checkout-message");
    const result = document.getElementById("checkout-result");
    const submitButton = document.getElementById("checkout-submit");
    const changeField = document.getElementById("change-field");
    const cashInput = document.getElementById("cash-change");
    const phoneInput = document.getElementById("delivery-phone");
    const cepInput = document.getElementById("delivery-cep");
    const cepStatus = document.getElementById("cep-status");
    let submitting = false;
    let cepRequest = 0;
    renderCheckout();

    if (phoneInput) phoneInput.addEventListener("input", function () {
        const digits = phoneInput.value.replace(/\D/g, "").slice(0, 11);
        phoneInput.value = digits.length <= 10
            ? digits.replace(/(\d{2})(\d{0,4})(\d{0,4})/, function (_match, area, first, last) {
                return "(" + area + ")" + (first ? " " + first : "") + (last ? "-" + last : "");
            })
            : digits.replace(/(\d{2})(\d{0,5})(\d{0,4})/, function (_match, area, first, last) {
                return "(" + area + ")" + (first ? " " + first : "") + (last ? "-" + last : "");
            });
    });

    if (cepInput) cepInput.addEventListener("input", function () {
        const digits = cepInput.value.replace(/\D/g, "").slice(0, 8);
        cepInput.value = digits.length > 5 ? digits.slice(0, 5) + "-" + digits.slice(5) : digits;
        if (digits.length !== 8) return;
        const requestId = ++cepRequest;
        if (cepStatus) cepStatus.textContent = "Consultando CEP…";
        fetch("https://viacep.com.br/ws/" + digits + "/json/")
            .then(function (response) {
                if (!response.ok) throw new Error("A consulta de CEP não respondeu corretamente.");
                return response.json();
            })
            .then(function (data) {
                if (requestId !== cepRequest) return;
                if (data.erro) {
                    if (cepStatus) cepStatus.textContent = "CEP não encontrado. Preencha o endereço manualmente.";
                    return;
                }
                const fields = { street: "delivery-street", neighborhood: "delivery-neighborhood", city: "delivery-city", state: "delivery-state" };
                Object.keys(fields).forEach(function (name) {
                    const input = document.getElementById(fields[name]);
                    const value = name === "state" ? (data.uf || "").toUpperCase() : data[name === "street" ? "logradouro" : name === "neighborhood" ? "bairro" : "localidade"] || "";
                    if (input && !input.value) input.value = value;
                });
                if (cepStatus) cepStatus.textContent = "Endereço localizado. Revise e edite os campos, se necessário.";
                renderCheckout();
            })
            .catch(function (error) {
                if (requestId !== cepRequest) return;
                console.error("Não foi possível consultar o CEP.", error);
                if (cepStatus) cepStatus.textContent = "Consulta indisponível. Preencha o endereço manualmente.";
            });
    });

    const neighborhood = document.getElementById("delivery-neighborhood");
    if (neighborhood) neighborhood.addEventListener("input", function () {
        const cart = loadCart();
        const subtotalCents = cart.reduce(function (total, item) {
            return total + getUnitPriceCents(item) * item.quantity;
        }, 0);
        updateDeliverySummary(subtotalCents, hasUnpricedComboDrink(cart));
    });
    form.querySelectorAll('input[name="payment"]').forEach(function (input) {
        input.addEventListener("change", function () {
            const isCash = input.checked && input.value === "Dinheiro";
            if (changeField) changeField.hidden = !isCash;
            if (cashInput && !isCash) cashInput.value = "";
        });
    });

    const client = getSupabaseClient();
    const remember = document.getElementById("remember-address");
    if (client && remember) {
        const rememberRow = document.getElementById("remember-address-row");
        client.auth.getUser().then(function (response) {
            const user = response.data && response.data.user;
            if (response.error || !user) return;
            if (rememberRow) rememberRow.hidden = false;
            try {
                const saved = JSON.parse(localStorage.getItem(addressKey + ":" + user.id) || "null");
                if (!saved) return;
                ["name", "phone", "postalCode", "street", "number", "neighborhood", "city", "state"].forEach(function (name) {
                    const field = form.elements.namedItem(name);
                    if (field && !field.value && typeof saved[name] === "string") field.value = saved[name];
                });
            } catch (error) {
                console.error("Não foi possível recuperar o endereço salvo.", error);
            }
        }).catch(function (error) {
            console.error("Não foi possível verificar a conta para recuperar o endereço.", error);
        });
    }

    window.addEventListener("storage", function (event) {
        if (event.key === cartKey) renderCheckout();
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (submitting || !form.reportValidity()) return;
        const cart = loadCart();
        if (!cart.length) {
            renderCheckout();
            showMessage(message, "Seu carrinho está vazio. Adicione produtos antes de continuar.", "erro");
            return;
        }
        if (getRestaurantStatus(new Date()) === false) {
            showMessage(message, "O estabelecimento está fechado no momento e não pode receber pedidos.", "erro");
            return;
        }
        const formData = new FormData(form);
        const phone = String(formData.get("phone") || "").trim();
        const phoneDigits = phone.replace(/\D/g, "");
        if (phoneDigits.length < 10 || phoneDigits.length > 11) {
            showMessage(message, "Informe um telefone válido com DDD (10 ou 11 dígitos).", "erro");
            phoneInput.focus();
            return;
        }
        const postalCode = String(formData.get("postalCode") || "").replace(/\D/g, "");
        if (postalCode.length !== 8) {
            showMessage(message, "Informe um CEP válido com 8 dígitos.", "erro");
            cepInput.focus();
            return;
        }
        const payment = String(formData.get("payment") || "");
        if (!["Pix", "Dinheiro", "Cartão de crédito", "Cartão de débito"].includes(payment)) {
            showMessage(message, "Escolha uma forma de pagamento válida.", "erro");
            return;
        }
        const items = [];
        for (const item of cart) {
            const product = getProduct(item.id);
            if (!product || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) {
                showMessage(message, "Um produto ou quantidade do carrinho não pôde ser validado.", "erro");
                return;
            }
            items.push({
                id: product.id,
                name: product.name,
                quantity: item.quantity,
                unitPriceCents: getUnitPriceCents(item),
                options: item.options || { addons: [], removedIngredients: [], notes: "", drinkId: "" }
            });
        }
        if (hasUnpricedComboDrink(cart)) {
            showMessage(message, "O preço incluído para bebida do combo não está configurado. Preencha productPricing.comboIncludedDrinkCents em js/config.js.", "erro");
            return;
        }
        const subtotalCents = items.reduce(function (total, item) {
            return total + item.unitPriceCents * item.quantity;
        }, 0);
        const quote = getDeliveryQuote(String(formData.get("neighborhood") || ""), subtotalCents);
        if (!quote.configured) {
            showMessage(message, "Configure uma taxa fixa ou taxas por bairro em js/config.js antes de aceitar pedidos.", "erro");
            return;
        }
        if (!quote.supported) {
            showMessage(message, "O bairro informado não está entre as áreas de entrega configuradas.", "erro");
            return;
        }
        if (quote.amountMissingCents > 0) {
            showMessage(message, "Pedido abaixo do mínimo. Faltam " + formatPrice(quote.amountMissingCents / 100) + " para continuar.", "erro");
            return;
        }
        const totalCents = subtotalCents + quote.feeCents;
        let cashChangeCents = null;
        if (payment === "Dinheiro" && String(formData.get("cashChange") || "").trim()) {
            const amount = Number(formData.get("cashChange"));
            cashChangeCents = Math.round(amount * 100);
            if (!Number.isFinite(amount) || cashChangeCents < totalCents) {
                showMessage(message, "O valor do troco deve ser igual ou maior que " + formatPrice(totalCents / 100) + ".", "erro");
                cashInput.focus();
                return;
            }
        }

        const configuredDigits = String(restaurantConfig.whatsappNumber || "").replace(/\D/g, "");
        const whatsappNumber = configuredDigits.startsWith("55") ? configuredDigits : "55" + configuredDigits;
        if (!/^\d{12,13}$/.test(whatsappNumber)) {
            showMessage(message, "Configure o WhatsApp do estabelecimento (DDD e número, sem o código do país) em js/config.js.", "erro");
            return;
        }

        const orderId = "ZF-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
        const address = [
            String(formData.get("street") || "").trim() + ", " + String(formData.get("number") || "").trim(),
            String(formData.get("neighborhood") || "").trim() + " — " + String(formData.get("city") || "").trim() + "/" + String(formData.get("state") || "").trim().toUpperCase(),
            "CEP " + postalCode.replace(/(\d{5})(\d{3})/, "$1-$2")
        ];
        if (String(formData.get("complement") || "").trim()) address.push("Complemento: " + String(formData.get("complement")).trim());
        if (String(formData.get("reference") || "").trim()) address.push("Referência: " + String(formData.get("reference")).trim());
        const itemLines = items.map(function (item) {
            const options = item.options;
            const details = [];
            (options.addons || []).forEach(function (id) {
                const addon = getProduct(id);
                if (addon) details.push(addon.name);
            });
            if (options.removedIngredients && options.removedIngredients.length) details.push("sem " + options.removedIngredients.join(", "));
            if (options.drinkId && getProduct(options.drinkId)) details.push("bebida: " + getProduct(options.drinkId).name);
            if (options.notes) details.push("obs.: " + options.notes);
            return item.quantity + " × " + item.name + " — " + formatPrice(item.unitPriceCents / 100) + (details.length ? " (" + details.join("; ") + ")" : "");
        });
        const text = [
            "*" + (restaurantConfig.name || "Pedido Zé Fominha") + "*",
            "Pedido " + orderId,
            "",
            "Cliente: " + String(formData.get("name") || "").trim(),
            "Contato: " + phone,
            "Endereço: " + address.join(", "),
            "",
            "Itens:",
            itemLines.join("\n"),
            "",
            "Pagamento: " + payment + (cashChangeCents ? " (troco para " + formatPrice(cashChangeCents / 100) + ")" : ""),
            "Subtotal: " + formatPrice(subtotalCents / 100),
            "Entrega: " + formatPrice(quote.feeCents / 100),
            "Total: " + formatPrice(totalCents / 100),
            "",
            "Mensagem preparada pelo site; aguardando envio e confirmação do estabelecimento."
        ].join("\n");
        const whatsappUrl = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);
        const remember = document.getElementById("remember-address");
        const saveAddress = function () {
            if (!remember || !remember.checked || !client) return;
            client.auth.getUser().then(function (response) {
                const user = response.data && response.data.user;
                if (response.error || !user) return;
                const saved = {};
                ["name", "phone", "postalCode", "street", "number", "neighborhood", "city", "state"].forEach(function (field) {
                    saved[field] = String(formData.get(field) || "").trim();
                });
                try {
                    localStorage.setItem(addressKey + ":" + user.id, JSON.stringify(saved));
                } catch (error) {
                    console.error("Não foi possível salvar o endereço neste navegador.", error);
                }
            }).catch(function (error) {
                console.error("Não foi possível associar o endereço à conta.", error);
            });
        };

        try {
            const history = JSON.parse(localStorage.getItem(ordersKey) || "[]");
            if (!Array.isArray(history)) throw new Error("O histórico local está em formato inválido.");
            history.push({
                id: orderId,
                createdAt: new Date().toISOString(),
                items: items.map(function (item) {
                    return { id: item.id, name: item.name, quantity: item.quantity, unitPriceCents: item.unitPriceCents, options: item.options };
                }),
                payment: payment,
                subtotalCents: subtotalCents,
                deliveryFeeCents: quote.feeCents,
                totalCents: totalCents,
                status: "Aguardando envio do cliente pelo WhatsApp"
            });
            localStorage.setItem(ordersKey, JSON.stringify(history));
        } catch (error) {
            console.error("Não foi possível salvar o histórico local do pedido.", error);
        }

        saveAddress();
        submitting = true;
        if (submitButton) submitButton.disabled = true;
        if (result) {
            result.replaceChildren();
            const heading = document.createElement("strong");
            heading.textContent = "Pedido " + orderId + " preparado.";
            const notice = document.createElement("span");
            notice.textContent = " A mensagem está pronta; revise e envie pelo WhatsApp. Isso não confirma recebimento nem aceitação pelo restaurante.";
            const link = document.createElement("a");
            link.href = whatsappUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "whatsapp-fallback";
            link.textContent = "Abrir WhatsApp / WhatsApp Web";
            result.append(heading, notice, document.createElement("br"), link);
            result.hidden = false;
        }
        const whatsappWindow = window.open(whatsappUrl, "_blank");
        if (whatsappWindow && result) {
            const opened = document.createElement("small");
            opened.textContent = "O WhatsApp foi aberto em outra aba. O pedido ainda depende de envio pelo cliente e confirmação do restaurante.";
            result.appendChild(opened);
        }
    });
}

function updateCart(productId, action, itemOptions, itemKey) {
    const product = getProduct(productId);
    if (!product) return false;

    const cart = loadCart();
    const defaultOptions = { addons: [], removedIngredients: [], notes: "", drinkId: "" };
    const options = itemOptions ? {
        addons: Array.from(new Set(itemOptions.addons || [])).filter(function (id) {
            return getAddons().some(function (addon) { return addon.id === id; });
        }),
        removedIngredients: Array.from(new Set(itemOptions.removedIngredients || [])).filter(function (value) {
            return typeof value === "string" && value.length <= 40;
        }),
        notes: typeof itemOptions.notes === "string" ? itemOptions.notes.trim().slice(0, 180) : "",
        drinkId: itemOptions.drinkId && getProduct(itemOptions.drinkId) && getProduct(itemOptions.drinkId).category === "Bebida"
            ? itemOptions.drinkId
            : ""
    } : defaultOptions;
    const optionsKey = JSON.stringify(options);
    let item;

    if (action === "add") {
        item = cart.find(function (entry) {
            return entry.id === productId && JSON.stringify(entry.options || defaultOptions) === optionsKey;
        });
        if (item) item.quantity = Math.min(99, item.quantity + 1);
        else cart.push({
            id: productId,
            key: window.crypto && typeof window.crypto.randomUUID === "function" ? window.crypto.randomUUID() : "line-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8),
            quantity: 1,
            options: options
        });
    } else {
        item = cart.find(function (entry) {
            return itemKey ? entry.key === itemKey : entry.id === productId;
        });
    }

    if (action === "increase" && item) item.quantity = Math.min(99, item.quantity + 1);
    else if (action === "decrease" && item) item.quantity -= 1;
    else if (action === "remove") {
        const itemIndex = cart.findIndex(function (entry) {
            return itemKey ? entry.key === itemKey : entry.id === productId;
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
    renderCategoryFilters();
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
    initializeRestaurantInfo();
    if (document.querySelector("[data-restaurant-status]")) {
        window.setInterval(initializeRestaurantInfo, 60000);
    }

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

        const customizeButton = event.target.closest("[data-customize-product]");
        if (customizeButton) {
        openProductCustomizer(customizeButton.dataset.customizeProduct);
        return;
        }

        const cartButton = event.target.closest("[data-cart-action]");
        if (cartButton) {
        updateCart(cartButton.dataset.productId, cartButton.dataset.cartAction, null, cartButton.dataset.itemKey);
        }
    });
});
