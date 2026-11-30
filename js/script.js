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
const addressKey = "ze-fominha-address-v1";
const addressesKey = "ze-fominha-addresses-v1";
const catalogCategories = ["Hambúrguer", "Combo", "Porção", "Hot dog", "Bebida"];
let activeCategory = "Todos";
let activeSearch = "";
let currentAddressUserId = null;
let catalogProductsOverride = null;
let featuredActiveIndex = 0;

function formatPrice(value) {
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function getAddressStorageKey() {
    return addressesKey + ":" + (currentAddressUserId || "guest");
}

function normalizeAddress(address) {
    if (!address || typeof address !== "object") return null;
    const fields = ["label", "name", "phone", "postalCode", "street", "number", "neighborhood", "city", "state", "complement", "reference"];
    const normalized = { id: typeof address.id === "string" ? address.id : "", isDefault: Boolean(address.isDefault) };
    fields.forEach(function (field) {
        normalized[field] = typeof address[field] === "string" ? address[field].trim().slice(0, field === "reference" || field === "complement" ? 120 : 100) : "";
    });
    normalized.postalCode = normalized.postalCode.replace(/\D/g, "").slice(0, 8);
    normalized.phone = normalized.phone.replace(/\D/g, "").slice(0, 11);
    normalized.state = normalized.state.toUpperCase().slice(0, 2);
    const required = ["name", "phone", "postalCode", "street", "number", "neighborhood", "city", "state"];
    if (required.some(function (field) { return !normalized[field]; })) return null;
    if (normalized.postalCode.length !== 8 || normalized.phone.length < 10 || normalized.state.length !== 2) return null;
    return normalized;
}

function loadAddresses() {
    try {
        let parsed = JSON.parse(localStorage.getItem(getAddressStorageKey()) || "[]");
        if (!Array.isArray(parsed)) parsed = [];
        if (!parsed.length) {
            const legacy = JSON.parse(localStorage.getItem(addressKey + ":" + (currentAddressUserId || "guest")) || "null");
            if (legacy && typeof legacy === "object") {
                parsed = [{
                    id: "address-migrated",
                    label: "Meu endereço",
                    name: legacy.name || "",
                    phone: legacy.phone || "",
                    postalCode: legacy.postalCode || "",
                    street: legacy.street || "",
                    number: legacy.number || "",
                    neighborhood: legacy.neighborhood || "",
                    city: legacy.city || "",
                    state: legacy.state || "",
                    complement: legacy.complement || "",
                    reference: legacy.reference || "",
                    isDefault: true
                }];
            }
        }
        if (!Array.isArray(parsed)) return [];
        const valid = parsed.map(normalizeAddress).filter(Boolean);
        const defaults = valid.filter(function (address) { return address.isDefault; });
        if (defaults.length > 1) {
            valid.forEach(function (address, index) { address.isDefault = index === valid.indexOf(defaults[0]); });
        } else if (!defaults.length && valid.length) {
            valid[0].isDefault = true;
        }
        valid.forEach(function (address) {
            if (!address.id) address.id = "address-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
        });
        return valid;
    } catch (error) {
        console.error("Não foi possível carregar os endereços salvos.", error);
        return [];
    }
}

function saveAddresses(addresses) {
    const normalized = addresses.map(normalizeAddress).filter(Boolean);
    const defaults = normalized.filter(function (address) { return address.isDefault; });
    normalized.forEach(function (address) { address.isDefault = Boolean(defaults[0] && address.id === defaults[0].id); });
    if (!normalized.some(function (address) { return address.isDefault; }) && normalized.length) normalized[0].isDefault = true;
    try {
        localStorage.setItem(getAddressStorageKey(), JSON.stringify(normalized));
        return true;
    } catch (error) {
        console.error("Não foi possível salvar os endereços neste navegador.", error);
        return false;
    }
}

function findAddressDuplicate(addresses, address, excludedId) {
    const signature = function (item) {
        return [item.postalCode, item.street, item.number, item.neighborhood, item.city, item.state, item.complement]
            .join("|").toLocaleLowerCase("pt-BR");
    };
    const target = signature(address);
    return addresses.some(function (item) {
        return item.id !== excludedId && signature(item) === target;
    });
}

function getProduct(id) {
    const source = catalogProductsOverride || products;
    return source.find(function (product) {
        return product.id === id;
    });
}

function getCatalogProducts() {
    const source = catalogProductsOverride || products;
    return source.filter(function (product) {
        return product.category !== "Extra";
    });
}

function getAddons() {
    const source = catalogProductsOverride || products;
    return source.filter(function (product) {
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
    card.dataset.productId = product.id;
    card.tabIndex = 0;
    card.setAttribute("role", "link");
    card.setAttribute("aria-label", "Ver detalhes de " + product.name);

    const categoryImages = {
        "Hambúrguer": "./Assets/products/produto-hamburguer.jpg",
        "Combo": "./Assets/products/produto-combo.jpg",
        "Hot dog": "./Assets/products/produto-hotdog.jpg",
        "Porção": "./Assets/products/produto-porcao.jpg",
        "Bebida": "./Assets/products/produto-bebida.jpg"
    };
    const productImages = {
        "agua": "./Assets/products/agua.png",
        "batata-frita": "./Assets/products/batata-frita.png",
        "calabresa-acebolada": "./Assets/products/calabresa-acebolada.png",
        "combo-x-bacon": "./Assets/products/combo-x-bacon.webp",
        "combo-x-burguer": "./Assets/products/combo-x-burguer.jpg",
        "combo-x-egg": "./Assets/products/combo-x-egg.webp",
        "combo-x-tudo": "./Assets/products/combo-x-tudo.png",
        "frango-passarinho": "./Assets/products/frango-a-passarinho.png",
        "hot-dog": "./Assets/products/hot-dog-simples.png",
        "hot-dog-duplo": "./Assets/products/hot-dog-duplo.webp",
        "hot-dog-especial": "./Assets/products/hot-dog-especial.webp",
        "nuggets": "./Assets/products/nuggets.webp",
        "onion-rings": "./Assets/products/onion-rings.webp",
        "refri-1l": "./Assets/products/refrigerante-1-litro.png",
        "refri-600": "./Assets/products/refrigerante-600-ml.png",
        "refri-lata": "./Assets/products/refrigerante-em-lata.png",
        "suco": "./Assets/products/suco-natural.webp",
        "x-bacon": "./Assets/products/x-bacon.png",
        "x-burguer": "./Assets/products/x-burguer.png",
        "x-calabresa": "./Assets/products/x-calabresa.png",
        "x-egg": "./Assets/products/x-egg.webp",
        "x-frango": "./Assets/products/x-frango.png",
        "x-salada": "./Assets/products/x-salada.png",
        "x-tudo": "./Assets/products/x-tudo.png"
    };
    const imagePath = product.image || productImages[product.id] || categoryImages[product.category];
    if (imagePath) {
        const imageWrap = document.createElement("div");
        imageWrap.className = "product-image-wrap";
        const image = document.createElement("img");
        image.className = "product-photo";
        image.src = imagePath;
        image.alt = "Imagem ilustrativa de " + product.name;
        image.width = 400;
        image.height = 300;
        image.loading = "lazy";
        image.addEventListener("error", function () { image.hidden = true; });
        imageWrap.appendChild(image);
        card.appendChild(imageWrap);
    }

    const configuredBadge = restaurantConfig.badges && restaurantConfig.badges[product.id];
    const badge = configuredBadge || (compact ? "Destaque" : "");
    if (badge) {
        const badgeElement = document.createElement("span");
        badgeElement.className = "product-badge";
        badgeElement.textContent = Array.isArray(badge) ? badge.join(" · ") : badge;
        const badgeText = badgeElement.textContent.toLocaleLowerCase("pt-BR");
        if (badgeText.includes("mais pedido")) badgeElement.dataset.badgeType = "most-ordered";
        else if (badgeText.includes("novo")) badgeElement.dataset.badgeType = "new";
        else if (badgeText.includes("combo")) badgeElement.dataset.badgeType = "combo";
        card.appendChild(badgeElement);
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
        button.textContent = compact ? "Pedir agora" : "Personalizar";
        button.setAttribute("aria-label", "Personalizar " + product.name + " e adicionar ao carrinho");
    } else {
        button.dataset.addToCart = product.id;
        button.textContent = compact ? "Pedir agora" : "Adicionar";
        button.setAttribute("aria-label", "Adicionar " + product.name + " ao carrinho");
    }
    button.disabled = getRestaurantStatus(new Date()) === false;

    const quantity = loadCart().filter(function (item) { return item.id === product.id; })
        .reduce(function (total, item) { return total + item.quantity; }, 0);
    const imageWrap = card.querySelector(".product-image-wrap");
    if (quantity > 0) {
        const quantityElement = document.createElement("span");
        quantityElement.className = "product-cart-quantity";
        quantityElement.textContent = quantity + " no carrinho";
        quantityElement.setAttribute("aria-live", "polite");
        (imageWrap || card).appendChild(quantityElement);
    }

    footer.append(category, price);
    if (compact) {
        const content = document.createElement("div");
        content.className = "featured-slide-content";
        content.append(icon, title, description, footer, button);
        card.appendChild(content);
    } else {
        if (imageWrap) imageWrap.appendChild(button);
        else card.appendChild(button);
        card.append(icon, title, description, footer);
    }
    card.addEventListener("click", function (event) {
        if (event.target.closest("button")) return;
        window.location.href = "./produto.html?id=" + encodeURIComponent(product.id);
    });
    card.addEventListener("keydown", function (event) {
        if ((event.key === "Enter" || event.key === " ") && !event.target.closest("button")) {
            event.preventDefault();
            window.location.href = "./produto.html?id=" + encodeURIComponent(product.id);
        }
    });
    return card;
}

function renderFeaturedProducts() {
    const list = document.getElementById("course-list");
    if (!list) return;
    list.hidden = false;
    list.replaceChildren();
    const dots = document.getElementById("featured-dots");
    if (dots) dots.replaceChildren();
    getFeaturedProducts().forEach(function (product) {
        const slide = createProductCard(product, true);
        slide.classList.add("featured-slide");
        slide.setAttribute("role", "group");
        slide.setAttribute("aria-roledescription", "slide");
        list.appendChild(slide);

        if (dots) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "featured-dot";
            dot.setAttribute("aria-label", "Exibir " + product.name);
            dots.appendChild(dot);
        }
    });
    updateFeaturedSlide(featuredActiveIndex);
}

function getFeaturedProducts() {
    const catalog = getCatalogProducts();
    const badges = restaurantConfig && restaurantConfig.badges ? restaurantConfig.badges : {};
    const configuredIds = Object.keys(badges).filter(function (id) {
        return catalog.some(function (product) { return product.id === id; });
    });
    const selected = [];
    configuredIds.concat(catalog.map(function (product) { return product.id; })).forEach(function (id) {
        const product = catalog.find(function (item) { return item.id === id; });
        if (product && !selected.some(function (item) { return item.id === product.id; }) && selected.length < 6) {
            selected.push(product);
        }
    });
    return selected;
}

function renderPopularMenu() {
    const grid = document.getElementById("popular-menu-grid");
    if (!grid) return;
    grid.replaceChildren();
    getFeaturedProducts().slice(0, 4).forEach(function (product) {
        grid.appendChild(createProductCard(product, false));
    });
}

function renderComboMenu() {
    const section = document.getElementById("combo-menu");
    const grid = document.getElementById("combo-menu-grid");
    if (!section || !grid) return;
    const combos = getCatalogProducts().filter(function (product) {
        return product.category === "Combo";
    });
    section.hidden = combos.length === 0;
    grid.replaceChildren();
    combos.forEach(function (product) {
        grid.appendChild(createProductCard(product, false));
    });
}

function updateFeaturedSlide(index) {
    const slides = Array.from(document.querySelectorAll(".featured-slide"));
    const dots = Array.from(document.querySelectorAll(".featured-dot"));
    if (!slides.length) return;
    const activeIndex = (index + slides.length) % slides.length;
    featuredActiveIndex = activeIndex;
    slides.forEach(function (slide, slideIndex) {
        const active = slideIndex === activeIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
        slide.tabIndex = active ? 0 : -1;
        slide.querySelectorAll("button").forEach(function (button) {
            button.tabIndex = active ? 0 : -1;
        });
    });
    dots.forEach(function (dot, dotIndex) {
        const active = dotIndex === activeIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
    });
}

function initializeCarousel() {
    const list = document.getElementById("course-list");
    const previousButton = document.getElementById("btn-prev");
    const nextButton = document.getElementById("btn-next");
    const carousel = document.getElementById("featured-carousel");
    const dots = document.getElementById("featured-dots");
    if (!list || !carousel) return;

    let activeIndex = featuredActiveIndex;
    let timer = null;
    let pointerStartX = null;
    let dragged = false;
    let suppressClick = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function showSlide(nextIndex) {
        const total = list.querySelectorAll(".featured-slide").length;
        if (!total) return;
        activeIndex = (nextIndex + total) % total;
        updateFeaturedSlide(activeIndex);
    }

    function stopAutoplay() {
        if (timer !== null) {
            window.clearInterval(timer);
            timer = null;
        }
    }

    function startAutoplay() {
        stopAutoplay();
        if (reduceMotion || list.querySelectorAll(".featured-slide").length < 2) return;
        timer = window.setInterval(function () {
            showSlide(activeIndex + 1);
        }, 4000);
    }

    function userNavigate(nextIndex) {
        showSlide(nextIndex);
        startAutoplay();
    }

    if (nextButton) nextButton.addEventListener("click", function () { userNavigate(activeIndex + 1); });
    if (previousButton) previousButton.addEventListener("click", function () { userNavigate(activeIndex - 1); });
    if (dots) {
        dots.addEventListener("click", function (event) {
            const dot = event.target.closest(".featured-dot");
            if (!dot) return;
            userNavigate(Array.prototype.indexOf.call(dots.children, dot));
        });
    }
    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);
    carousel.addEventListener("focusin", stopAutoplay);
    carousel.addEventListener("focusout", function (event) {
        if (!carousel.contains(event.relatedTarget)) startAutoplay();
    });
    carousel.addEventListener("pointerdown", function (event) {
        pointerStartX = event.clientX;
        dragged = false;
        stopAutoplay();
    });
    carousel.addEventListener("pointerup", function (event) {
        if (pointerStartX === null) return;
        const delta = event.clientX - pointerStartX;
        dragged = Math.abs(delta) > 45;
        pointerStartX = null;
        if (dragged) {
            suppressClick = true;
            userNavigate(activeIndex + (delta < 0 ? 1 : -1));
            window.setTimeout(function () { suppressClick = false; }, 500);
        } else {
            startAutoplay();
        }
    });
    carousel.addEventListener("pointercancel", function () {
        pointerStartX = null;
        startAutoplay();
    });
    carousel.addEventListener("click", function (event) {
        if (suppressClick) {
            event.preventDefault();
            event.stopImmediatePropagation();
        }
    }, true);
    startAutoplay();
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
            initializeCatalogCategories();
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

async function loadCatalogFromSupabase() {
    const grid = document.getElementById("menu-grid");
    const client = getSupabaseClient();
    if (!grid || !client) {
        if (grid) {
                grid.removeAttribute("aria-busy");
                renderMenu(activeSearch);
        }
        return;
    }
    grid.setAttribute("aria-busy", "true");
    try {
        const response = await client
                .from("products")
                .select("id,name,description,price_cents,category,icon,image_url,available")
                .eq("available", true);
        if (response.error) throw response.error;
        if (!Array.isArray(response.data) || !response.data.length) {
                if (grid) grid.removeAttribute("aria-busy");
                renderMenu(activeSearch);
                const feedback = document.getElementById("search-feedback");
                if (feedback) feedback.textContent = "Nenhum produto disponível no momento.";
                return;
        }
        catalogProductsOverride = response.data.map(function (product) {
                return {
                    id: String(product.id),
                    name: String(product.name || "Produto"),
                    description: String(product.description || ""),
                    price: Number(product.price_cents) / 100,
                    category: String(product.category || "Outros"),
                    icon: String(product.icon || "lunch_dining"),
                    image: typeof product.image_url === "string" ? product.image_url : ""
                };
        }).filter(function (product) {
                return product.id && Number.isFinite(product.price) && product.price >= 0;
        });
        renderCategoryFilters();
        renderMenu(activeSearch);
        renderComboMenu();
    } catch (error) {
        console.warn("Catálogo remoto indisponível; usando o catálogo local.", error);
        renderMenu(activeSearch);
        initializeCatalogCategories();
        const feedback = document.getElementById("search-feedback");
        if (feedback) feedback.textContent = "Não foi possível atualizar o catálogo. Exibindo os produtos disponíveis localmente.";
    } finally {
        grid.removeAttribute("aria-busy");
    }
}

function updateCartCount(cart) {
    const count = cart.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);
    document.querySelectorAll(".cart-count").forEach(function (element) {
        element.textContent = String(count);
    });
    updateMobileCartBar(cart);
}

function getCartTotalCents(cart) {
    return cart.reduce(function (total, item) {
        return total + getUnitPriceCents(item) * item.quantity;
    }, 0);
}

function ensureMobileCartBar() {
    let bar = document.getElementById("mobile-cart-bar");
    if (bar) return bar;
    bar = document.createElement("aside");
    bar.id = "mobile-cart-bar";
    bar.className = "mobile-cart-bar";
    bar.setAttribute("aria-label", "Resumo rápido do carrinho");
    const summary = document.createElement("div");
    summary.className = "mobile-cart-summary";
    const count = document.createElement("span");
    count.className = "mobile-cart-count";
    const total = document.createElement("strong");
    total.className = "mobile-cart-total";
    summary.append(count, total);
    const link = document.createElement("a");
    link.className = "mobile-cart-link";
    link.href = "./carrinho.html";
    link.textContent = "Ver carrinho";
    bar.append(summary, link);
    document.body.appendChild(bar);
    return bar;
}

function updateMobileCartBar(cart) {
    const bar = ensureMobileCartBar();
    const count = cart.reduce(function (total, item) { return total + item.quantity; }, 0);
    const countElement = bar.querySelector(".mobile-cart-count");
    const totalElement = bar.querySelector(".mobile-cart-total");
    const isCheckoutPage = /(?:carrinho|finalizar-compra)\.html$/.test(window.location.pathname);
    bar.hidden = count === 0 || isCheckoutPage;
    if (countElement) countElement.textContent = count === 1 ? "1 item" : count + " itens";
    if (totalElement) {
        totalElement.textContent = hasUnpricedComboDrink(cart)
            ? "Subtotal pendente"
            : formatPrice(getCartTotalCents(cart) / 100);
    }
}

function showCartToast(messageText, itemAdded) {
    const wasAdded = itemAdded !== false;
    let container = document.getElementById("cart-toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "cart-toast-container";
        container.className = "cart-toast-container";
        container.setAttribute("aria-live", "polite");
        container.setAttribute("aria-label", "Notificação do carrinho");
        document.body.appendChild(container);
    }
    container.replaceChildren();
    const toast = document.createElement("div");
    toast.className = "cart-toast";
    toast.setAttribute("role", "status");
    const message = document.createElement("span");
    message.textContent = wasAdded ? messageText + " adicionado ao carrinho" : messageText;
    const link = document.createElement("a");
    link.href = "./carrinho.html";
    link.textContent = "Ver carrinho";
    link.hidden = !wasAdded;
    const close = document.createElement("button");
    close.type = "button";
    close.setAttribute("aria-label", "Fechar notificação");
    close.textContent = "×";
    close.addEventListener("click", function () { toast.remove(); });
    toast.append(message, link, close);
    container.appendChild(toast);
    window.setTimeout(function () {
        if (toast.isConnected) toast.remove();
    }, 5000);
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
        increase.disabled = !isOrderingOpen();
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
    if (totalElement) totalElement.textContent = pricingPending ? "Bebida não informada" : formatPrice(totalCents / 100);
    const totalLabel = document.getElementById("cart-total-label");
    if (totalLabel) totalLabel.textContent = pricingPending ? "Subtotal parcial" : "Total dos itens";
}

function openProductCustomizer(productId) {
    const product = getProduct(productId);
    if (!product) return;
    if (!isOrderingOpen()) {
        showCartToast(getClosedStoreMessage(new Date()), false);
        return;
    }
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
        drinkHint.textContent = "A diferença de preço da bebida será calculada quando a opção estiver disponível.";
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
                ? " — diferença da bebida indisponível"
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
        if (updateCart(product.id, "add", options)) {
            dialog.close();
            showCartToast(product.name);
        }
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
    let effectiveFeeCents = feeCents;
    const freeDelivery = (restaurantConfig.promotions || []).find(function (promotion) {
        return promotion && promotion.type === "freeDelivery"
            && Number.isSafeInteger(promotion.minimumOrderCents)
            && promotion.minimumOrderCents >= 0
            && subtotalCents >= promotion.minimumOrderCents;
    });
    if (freeDelivery) effectiveFeeCents = 0;
    return {
        configured: true,
        supported: true,
        feeCents: effectiveFeeCents,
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

function getNextOpeningText(date) {
    const hours = restaurantConfig && restaurantConfig.openingHours;
    if (!hours || !Array.isArray(hours.days) || !hours.days.length || !/^([01]\d|2[0-3]):([0-5]\d)$/.test(hours.opensAt || "")) return null;
    const parseTime = function (value) {
        const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
        return match ? Number(match[1]) * 60 + Number(match[2]) : null;
    };
    const opens = parseTime(hours.opensAt);
    const closes = parseTime(hours.closesAt);
    if (opens === null || closes === null || opens === closes) return null;
    const current = date.getHours() * 60 + date.getMinutes();
    const day = date.getDay();
    if (opens < closes && hours.days.includes(day) && current < opens) return "Fechado · abre hoje às " + hours.opensAt;
    for (let offset = 1; offset <= 7; offset += 1) {
        const next = (day + offset) % 7;
        if (hours.days.includes(next)) {
            const label = offset === 1 ? "amanhã" : ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"][next];
            return "Fechado · abre " + label + " às " + hours.opensAt;
        }
    }
    return null;
}

function getClosedStoreMessage(date) {
    const nextOpening = getNextOpeningText(date || new Date());
    if (!nextOpening) return "A loja está fechada no momento. Consulte o horário de atendimento.";
    const openingText = nextOpening.replace(/^Fechado · /, "");
    return "A loja está fechada. " + openingText.charAt(0).toLocaleUpperCase("pt-BR") + openingText.slice(1) + ".";
}

function isOrderingOpen() {
    return getRestaurantStatus(new Date()) !== false;
}

function ensureHeaderRestaurantStatus() {
    const header = document.querySelector(".header");
    if (!header) return;
    let status = document.querySelector("[data-header-status]");
    if (!status) {
        status = document.createElement("div");
        status.className = "store-status-strip";
        status.setAttribute("data-header-status", "");
        status.setAttribute("role", "status");
        header.parentNode.insertBefore(status, header);
    }
    const open = getRestaurantStatus(new Date());
    const hours = restaurantConfig.openingHours || {};
    const nextOpening = getNextOpeningText(new Date());
    status.textContent = open === null
        ? "Horário de atendimento não informado"
        : open ? "Aberto agora · fecha às " + hours.closesAt : (nextOpening || "Fechado agora");
    status.classList.toggle("open", open === true);
    status.classList.toggle("closed", open === false);
    status.classList.toggle("neutral", open === null);
}

function updateOrderingAvailability() {
    const open = isOrderingOpen();
    document.querySelectorAll("[data-order-status-notice]").forEach(function (notice) {
        notice.hidden = open;
        notice.textContent = open ? "" : getClosedStoreMessage(new Date());
    });
    document.querySelectorAll("[data-order-entry]").forEach(function (link) {
        link.setAttribute("aria-disabled", String(!open));
        link.classList.toggle("is-disabled", !open);
        link.tabIndex = open ? 0 : -1;
    });
    document.querySelectorAll("button[data-add-to-cart], button[data-customize-product], button[data-cart-action='increase'], #checkout-submit, #product-customizer button[type='submit']").forEach(function (button) {
        button.disabled = !open;
    });
}

function renderDeliveryInfo() {
    const band = document.getElementById("delivery-info");
    if (!band) return;
    const delivery = restaurantConfig.delivery || {};
    const items = [];
    if (Number.isInteger(delivery.estimatedTimeMinutes) && delivery.estimatedTimeMinutes > 0) {
        items.push({ icon: "schedule", text: delivery.estimatedTimeMinutes + " min" });
    }
    if (Number.isSafeInteger(delivery.fixedFeeCents) && delivery.fixedFeeCents >= 0) {
        items.push({ icon: "delivery_dining", text: "Entrega " + formatPrice(delivery.fixedFeeCents / 100) });
    } else if (Object.keys(delivery.neighborhoodFeesCents || {}).length) {
        items.push({ icon: "delivery_dining", text: "Entrega por bairro" });
    }
    if (Number.isSafeInteger(delivery.minimumOrderCents) && delivery.minimumOrderCents >= 0) {
        items.push({ icon: "shopping_bag", text: "Pedido mínimo " + formatPrice(delivery.minimumOrderCents / 100) });
    }
    if (Array.isArray(restaurantConfig.promotions)) {
        restaurantConfig.promotions.slice(0, 2).forEach(function (promotion) {
            let label = promotion && (typeof promotion.title === "string" ? promotion.title : promotion.label);
            if (promotion && promotion.type === "freeDelivery" && Number.isSafeInteger(promotion.minimumOrderCents)) {
                label = "Frete grátis acima de " + formatPrice(promotion.minimumOrderCents / 100).replace(/,00$/, "");
            }
            if (typeof label === "string" && label.trim()) {
                items.push({ icon: "sell", text: label.trim(), isPromotion: promotion.type === "freeDelivery" });
            }
        });
    }
    band.replaceChildren();
    if (!items.length) {
        band.hidden = true;
        return;
    }
    band.hidden = false;
    items.forEach(function (item) {
        const span = document.createElement("span");
        span.className = item.isPromotion ? "delivery-info-item delivery-info-promo" : "delivery-info-item";
        const icon = document.createElement("span");
        icon.className = "material-symbols-outlined";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = item.icon;
        span.append(icon, document.createTextNode(item.text));
        band.appendChild(span);
    });
}

function ensureFloatingWhatsApp() {
    const number = String(restaurantConfig.whatsappNumber || "").replace(/\D/g, "");
    if (!number) return;
    let button = document.getElementById("floating-whatsapp");
    if (!button) {
        button = document.createElement("a");
        button.id = "floating-whatsapp";
        button.className = "floating-whatsapp";
        button.target = "_blank";
        button.rel = "noopener noreferrer";
        button.setAttribute("aria-label", "Fale com a gente pelo WhatsApp");
        button.title = "Fale com a gente";
        const icon = document.createElement("span");
        icon.className = "material-symbols-outlined";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "chat";
        const label = document.createElement("span");
        label.className = "floating-whatsapp-label";
        label.textContent = "Fale com a gente";
        button.append(icon, label);
        document.body.appendChild(button);
    }
    const digits = number.startsWith("55") ? number : "55" + number;
    button.href = "https://wa.me/" + digits;
    document.querySelectorAll("[data-footer-whatsapp]").forEach(function (link) {
        link.href = button.href;
        link.hidden = false;
    });
}

function ensureFooterBusinessInfo() {
    document.querySelectorAll(".footer-container").forEach(function (container) {
        if (container.querySelector("[data-footer-delivery-areas]") && container.querySelector("[data-footer-whatsapp]")) return;
        const column = document.createElement("div");
        column.className = "footer-column footer-service-column";
        const title = document.createElement("h4");
        title.textContent = "Entrega e contato";
        const areas = document.createElement("p");
        areas.append("Atendemos em: ");
        const areaList = document.createElement("span");
        areaList.dataset.footerDeliveryAreas = "";
        areas.appendChild(areaList);
        const links = document.createElement("ul");
        const whatsappItem = document.createElement("li");
        const whatsapp = document.createElement("a");
        whatsapp.href = "#";
        whatsapp.dataset.footerWhatsapp = "";
        whatsapp.hidden = true;
        whatsapp.textContent = "WhatsApp";
        whatsappItem.appendChild(whatsapp);
        const instagramItem = document.createElement("li");
        const instagram = document.createElement("a");
        instagram.href = "#";
        instagram.dataset.footerInstagram = "";
        instagram.target = "_blank";
        instagram.rel = "noopener noreferrer";
        instagram.hidden = true;
        instagram.textContent = "Instagram";
        instagramItem.appendChild(instagram);
        const paymentItem = document.createElement("li");
        const paymentLink = document.createElement("a");
        paymentLink.href = "./finalizar-compra.html";
        paymentLink.textContent = "Opções de pagamento no checkout";
        paymentItem.appendChild(paymentLink);
        links.append(whatsappItem, instagramItem, paymentItem);
        column.append(title, areas, links);
        container.appendChild(column);
    });
}

function initializeRestaurantInfo() {
    const config = restaurantConfig || {};
    document.querySelectorAll("[data-restaurant-phone]").forEach(function (element) {
        element.textContent = config.phone || "Não informado";
    });
    document.querySelectorAll("[data-restaurant-address]").forEach(function (element) {
        element.textContent = config.address || "Não informado";
    });
    document.querySelectorAll("[data-restaurant-instagram]").forEach(function (element) {
        element.textContent = config.instagramUrl || "Não informado";
    });
    document.querySelectorAll("[data-restaurant-contact]").forEach(function (element) {
        element.textContent = config.contactEmail || "Não informado";
    });
    document.querySelectorAll("[data-restaurant-status]").forEach(function (element) {
        const open = getRestaurantStatus(new Date());
        const nextOpening = getNextOpeningText(new Date());
        element.textContent = open === null
            ? "Horário não informado"
            : open
                ? "Aberto agora · fecha às " + config.openingHours.closesAt
                : nextOpening || "Fechado agora";
        element.classList.toggle("closed", open === false);
        element.classList.toggle("neutral", open === null);
    });

    ensureHeaderRestaurantStatus();
    updateOrderingAvailability();
    renderDeliveryInfo();
    ensureFooterBusinessInfo();
    ensureFloatingWhatsApp();
    document.querySelectorAll("[data-footer-instagram]").forEach(function (link) {
        const url = String(config.instagramUrl || "");
        const usableUrl = /^https:\/\/(www\.)?instagram\.com\/[a-zA-Z0-9._-]+\/?$/i.test(url);
        link.hidden = !usableUrl;
        if (usableUrl) {
            link.href = url;
            link.textContent = "Instagram";
        }
    });
    document.querySelectorAll("[data-footer-delivery-areas]").forEach(function (element) {
        const areas = config.delivery && Array.isArray(config.delivery.serviceAreas)
            ? config.delivery.serviceAreas.filter(function (area) { return typeof area === "string" && area.trim(); })
            : [];
        element.textContent = areas.join(", ");
        element.parentElement.hidden = areas.length === 0;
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
    if (subtotal) subtotal.textContent = pricingPending ? "Bebida não informada" : formatPrice(subtotalCents / 100);
    updateDeliverySummary(subtotalCents, pricingPending);
}

function updateDeliverySummary(subtotalCents, pricingPending) {
    const neighborhood = document.getElementById("delivery-neighborhood");
    const quote = getDeliveryQuote(neighborhood ? neighborhood.value : "", subtotalCents);
    const fee = document.getElementById("checkout-delivery");
    const total = document.getElementById("checkout-total");
    const note = document.getElementById("checkout-delivery-note");
    if (fee) fee.textContent = quote.configured && quote.supported ? formatPrice(quote.feeCents / 100) : "Não informado";
    if (total) total.textContent = !pricingPending && quote.configured && quote.supported ? formatPrice((subtotalCents + quote.feeCents) / 100) : "Indisponível";
    if (note) note.textContent = pricingPending
        ? "A opção de bebida deste combo ainda não está disponível para cálculo."
        : !quote.supported
        ? "O bairro informado não está entre as áreas de entrega configuradas."
        : !quote.configured
            ? "A entrega ainda não está disponível para este endereço."
            : quote.amountMissingCents > 0
                ? "Pedido mínimo: " + formatPrice(quote.minimumOrderCents / 100) + ". Faltam " + formatPrice(quote.amountMissingCents / 100) + "."
                : quote.feeCents === 0
                    ? "Entrega grátis conforme promoção configurada."
                    : "Taxa de entrega conforme atendimento do estabelecimento.";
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
            const pixInfo = document.getElementById("pix-payment-info");
            if (pixInfo) {
                pixInfo.hidden = !(input.checked && input.value === "Pix");
            }
        });
    });

    const client = getSupabaseClient();
    const remember = document.getElementById("remember-address");
    const saveAddressFields = document.getElementById("checkout-save-address-fields");
    const addressLabel = document.getElementById("checkout-address-label");
    const addressDefault = document.getElementById("checkout-address-default");
    if (remember && saveAddressFields) {
        remember.addEventListener("change", function () {
            saveAddressFields.hidden = !remember.checked;
            if (remember.checked && addressLabel) addressLabel.required = true;
        });
    }
    const savedAddressContainer = document.getElementById("saved-address-checkout");
    const savedAddressSelect = document.getElementById("saved-address-select");
    const newAddressButton = document.getElementById("checkout-new-address");

    function fillAddressFields(address) {
        if (!address) return;
        const mapping = {
            name: "delivery-name",
            phone: "delivery-phone",
            postalCode: "delivery-cep",
            street: "delivery-street",
            number: "delivery-number",
            neighborhood: "delivery-neighborhood",
            city: "delivery-city",
            state: "delivery-state",
            complement: "delivery-complement",
            reference: "delivery-reference"
        };
        Object.keys(mapping).forEach(function (field) {
            const input = document.getElementById(mapping[field]);
            if (input) input.value = address[field] || "";
        });
        const phoneField = document.getElementById("delivery-phone");
        if (phoneField) {
            const digits = String(address.phone || "").replace(/\D/g, "").slice(0, 11);
            phoneField.value = digits.length <= 10
                ? digits.replace(/(\d{2})(\d{0,4})(\d{0,4})/, function (_match, area, first, last) {
                    return "(" + area + ")" + (first ? " " + first : "") + (last ? "-" + last : "");
                })
                : digits.replace(/(\d{2})(\d{0,5})(\d{0,4})/, function (_match, area, first, last) {
                    return "(" + area + ")" + (first ? " " + first : "") + (last ? "-" + last : "");
                });
        }
        const postalField = document.getElementById("delivery-cep");
        if (postalField) {
            const digits = String(address.postalCode || "").replace(/\D/g, "").slice(0, 8);
            postalField.value = digits.length > 5 ? digits.slice(0, 5) + "-" + digits.slice(5) : digits;
        }
        renderCheckout();
    }

    function setupSavedAddresses(addresses) {
        if (!savedAddressSelect) return;
        savedAddressSelect.replaceChildren();
        const manual = document.createElement("option");
        manual.value = "";
        manual.textContent = "Preencher manualmente";
        savedAddressSelect.appendChild(manual);
        addresses.forEach(function (address) {
            const option = document.createElement("option");
            option.value = address.id;
            option.textContent = (address.label || "Endereço") + (address.isDefault ? " — Padrão" : "") + " — " + address.street + ", " + address.number;
            savedAddressSelect.appendChild(option);
        });
        if (savedAddressContainer) savedAddressContainer.hidden = addresses.length === 0;
        const defaultAddress = addresses.find(function (address) { return address.isDefault; }) || addresses[0];
        if (defaultAddress) {
            savedAddressSelect.value = defaultAddress.id;
            fillAddressFields(defaultAddress);
        }
    }

    if (savedAddressSelect) {
        savedAddressSelect.addEventListener("change", function () {
            const address = loadAddresses().find(function (item) { return item.id === savedAddressSelect.value; });
            if (address) fillAddressFields(address);
        });
    }
    if (newAddressButton) {
        newAddressButton.addEventListener("click", function () {
            if (savedAddressSelect) savedAddressSelect.value = "";
            ["delivery-name", "delivery-phone", "delivery-cep", "delivery-street", "delivery-number", "delivery-neighborhood", "delivery-city", "delivery-state", "delivery-complement", "delivery-reference"].forEach(function (id) {
                const input = document.getElementById(id);
                if (input) input.value = "";
            });
            const nameInput = document.getElementById("delivery-name");
            if (nameInput) nameInput.focus();
            renderCheckout();
        });
    }
    const pixCopyButton = document.getElementById("pix-copy-key");
    const pixKeyText = document.getElementById("pix-key-text");
    if (pixKeyText) {
        const pixKey = String(restaurantConfig.pixKey || "").trim();
        pixKeyText.textContent = pixKey || "Chave Pix ainda não informada.";
    }
    if (pixCopyButton) {
        pixCopyButton.disabled = !String(restaurantConfig.pixKey || "").trim();
        pixCopyButton.addEventListener("click", async function () {
            const pixKey = String(restaurantConfig.pixKey || "").trim();
            if (!pixKey) return;
            try {
                await navigator.clipboard.writeText(pixKey);
                pixCopyButton.textContent = "Chave copiada";
            } catch (error) {
                showMessage(message, "Não foi possível copiar automaticamente. Selecione e copie a chave exibida.", "erro");
            }
            window.setTimeout(function () {
                pixCopyButton.textContent = "Copiar chave Pix";
            }, 2000);
        });
    }
    if (client) {
        client.auth.getUser().then(function (response) {
            const user = response.data && response.data.user;
            currentAddressUserId = response.error || !user ? null : user.id;
            setupSavedAddresses(loadAddresses());
        }).catch(function () {
            currentAddressUserId = null;
            setupSavedAddresses(loadAddresses());
        });
    } else {
        setupSavedAddresses(loadAddresses());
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
            showMessage(message, getClosedStoreMessage(new Date()), "erro");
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
        if (payment === "Pix" && !String(restaurantConfig.pixKey || "").trim()) {
            showMessage(message, "A chave Pix ainda não está disponível. Escolha outra forma de pagamento.", "erro");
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
            showMessage(message, "A opção de bebida deste combo ainda não está disponível para cálculo.", "erro");
            return;
        }
        const subtotalCents = items.reduce(function (total, item) {
            return total + item.unitPriceCents * item.quantity;
        }, 0);
        const quote = getDeliveryQuote(String(formData.get("neighborhood") || ""), subtotalCents);
        if (!quote.configured) {
            showMessage(message, "A entrega ainda não está disponível para este endereço.", "erro");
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
            showMessage(message, "O atendimento pelo WhatsApp ainda não está disponível.", "erro");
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
            ...(payment === "Pix"
                ? ["Chave Pix: " + (String(restaurantConfig.pixKey || "").trim() || "Ainda não informada")]
                : []),
            "Subtotal: " + formatPrice(subtotalCents / 100),
            "Entrega: " + formatPrice(quote.feeCents / 100),
            "Total: " + formatPrice(totalCents / 100),
            "",
            "Mensagem preparada pelo site; aguardando envio e confirmação do estabelecimento."
        ].join("\n");
        const whatsappUrl = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);
        const remember = document.getElementById("remember-address");
        const saveAddress = function () {
            if (!remember || !remember.checked) return true;
            const label = String(document.getElementById("checkout-address-label").value || "").trim();
            if (!label) {
                showMessage(message, "Informe um nome para o endereço, como Casa ou Trabalho.", "erro");
                document.getElementById("checkout-address-label").focus();
                return false;
            }
            const address = normalizeAddress({
                id: "address-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8),
                label: label,
                name: String(formData.get("name") || ""),
                phone: String(formData.get("phone") || ""),
                postalCode: postalCode,
                street: String(formData.get("street") || ""),
                number: String(formData.get("number") || ""),
                neighborhood: String(formData.get("neighborhood") || ""),
                city: String(formData.get("city") || ""),
                state: String(formData.get("state") || ""),
                complement: String(formData.get("complement") || ""),
                reference: String(formData.get("reference") || ""),
                isDefault: Boolean(document.getElementById("checkout-address-default").checked)
            });
            if (!address) {
                showMessage(message, "Confira os dados do endereço antes de salvá-lo.", "erro");
                return false;
            }
            const addresses = loadAddresses();
            if (findAddressDuplicate(addresses, address)) {
                return true;
            }
            if (address.isDefault || !addresses.length) {
                addresses.forEach(function (item) { item.isDefault = false; });
                address.isDefault = true;
            }
            addresses.push(address);
            if (!saveAddresses(addresses)) {
                showMessage(message, "Não foi possível salvar o endereço neste navegador.", "erro");
                return false;
            }
            showMessage(message, "Endereço salvo para pedidos futuros.", "sucesso");
            return true;
        };

        if (!saveAddress()) return;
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
        try {
            const whatsappWindow = window.open(whatsappUrl, "_blank");
            if (whatsappWindow && result) {
                const opened = document.createElement("small");
                opened.textContent = "O WhatsApp foi aberto em outra aba. O pedido ainda depende de envio pelo cliente e confirmação do restaurante.";
                result.appendChild(opened);
            } else if (result) {
                const blocked = document.createElement("small");
                blocked.textContent = "O navegador bloqueou a nova aba. Use o botão “Abrir WhatsApp / WhatsApp Web” acima.";
                result.appendChild(blocked);
            }
        } catch (error) {
            console.error("Não foi possível abrir o WhatsApp.", error);
            showMessage(message, "Não foi possível abrir o WhatsApp. Use o link exibido na confirmação.", "erro");
        } finally {
            submitting = false;
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Preparar outro pedido";
            }
        }
    });
}

function updateCart(productId, action, itemOptions, itemKey) {
    const product = getProduct(productId);
    if (!product) return false;
    if ((action === "add" || action === "increase") && !isOrderingOpen()) {
        showCartToast(getClosedStoreMessage(new Date()), false);
        return false;
    }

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
        renderFeaturedProducts();
        renderMenu(activeSearch);
        renderPopularMenu();
        renderComboMenu();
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

function initializeMenuImageViewer() {
    const trigger = document.getElementById("menu-poster-trigger");
    const dialog = document.getElementById("menu-image-dialog");
    if (!trigger || !dialog) return;

    const image = dialog.querySelector(".menu-image-dialog-image");
    const closeButton = document.getElementById("menu-image-close");
    const zoomOutButton = document.getElementById("menu-image-zoom-out");
    const zoomInButton = document.getElementById("menu-image-zoom-in");
    const zoomResetButton = document.getElementById("menu-image-zoom-reset");
    const zoomLevel = document.getElementById("menu-image-zoom-level");
    if (!image || !closeButton || !zoomOutButton || !zoomInButton || !zoomResetButton || !zoomLevel) return;

    let zoom = 1;
    let baseWidth = 0;

    function updateZoom() {
        const zoomed = zoom > 1;
        image.style.width = zoomed ? Math.round(baseWidth * zoom) + "px" : "";
        image.style.maxWidth = zoomed ? "none" : "";
        image.style.maxHeight = zoomed ? "none" : "";
        zoomOutButton.disabled = zoom <= 1;
        zoomInButton.disabled = zoom >= 3;
        zoomResetButton.disabled = zoom === 1;
        zoomLevel.textContent = Math.round(zoom * 100) + "%";
    }

    function closeDialog() {
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
    }

    trigger.addEventListener("click", function () {
        zoom = 1;
        image.style.removeProperty("width");
        image.style.removeProperty("max-width");
        image.style.removeProperty("max-height");
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");

        window.requestAnimationFrame(function () {
            baseWidth = image.getBoundingClientRect().width;
            updateZoom();
        });
    });

    closeButton.addEventListener("click", closeDialog);
    zoomOutButton.addEventListener("click", function () {
        zoom = Math.max(1, zoom - 0.25);
        updateZoom();
    });
    zoomInButton.addEventListener("click", function () {
        zoom = Math.min(3, zoom + 0.25);
        updateZoom();
    });
    zoomResetButton.addEventListener("click", function () {
        zoom = 1;
        const viewer = dialog.querySelector(".menu-image-dialog-viewer");
        if (viewer) {
            viewer.scrollTop = 0;
            viewer.scrollLeft = 0;
        }
        updateZoom();
    });
    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) closeDialog();
    });

    updateZoom();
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

function initializeCatalogCategories() {
    document.querySelectorAll("[data-category-jump]").forEach(function (button) {
        const category = button.dataset.categoryJump;
        const hasProducts = getCatalogProducts().some(function (product) {
            return product.category === category;
        });
        if (!hasProducts) {
            button.hidden = true;
            return;
        }
        const selected = activeCategory === category;
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-pressed", String(selected));
        button.addEventListener("click", function () {
            document.querySelectorAll("[data-category-jump]").forEach(function (categoryButton) {
                const selected = categoryButton === button;
                categoryButton.classList.toggle("is-active", selected);
                categoryButton.setAttribute("aria-pressed", String(selected));
            });
            activeCategory = category;
            const filters = document.querySelector(".category-filters");
            if (!filters) {
                window.location.href = "./cardapio.html?categoria=" + encodeURIComponent(category);
                return;
            }
            renderCategoryFilters();
            renderMenu(activeSearch);
            filters.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });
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
    const password = document.getElementById("cadastro-senha");
    const confirmation = document.getElementById("cadastro-confirmar");
    let confirmationStatus = document.getElementById("password-confirmation-status");
    if (!confirmationStatus && confirmation) {
        confirmationStatus = document.createElement("small");
        confirmationStatus.id = "password-confirmation-status";
        confirmationStatus.className = "form-hint";
        confirmationStatus.setAttribute("aria-live", "polite");
        confirmation.parentNode.appendChild(confirmationStatus);
    }
    const validatePasswords = function () {
        if (!password || !confirmation || !confirmationStatus) return;
        if (!confirmation.value) {
            confirmationStatus.textContent = "";
            confirmation.setCustomValidity("");
            return;
        }
        const matches = password.value === confirmation.value;
        confirmationStatus.textContent = matches ? "As senhas coincidem." : "As senhas não coincidem.";
        confirmationStatus.style.color = matches ? "var(--color-success)" : "var(--brand-red)";
        confirmation.setCustomValidity(matches ? "" : "As senhas não coincidem.");
    };
    if (password) password.addEventListener("input", validatePasswords);
    if (confirmation) confirmation.addEventListener("input", validatePasswords);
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

function ensureHeaderAccountControls() {
    function renderAccountIcon(link) {
        const icon = document.createElement("span");
        icon.className = "material-symbols-outlined";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "person";
        link.replaceChildren(icon);
        link.setAttribute("aria-label", "Acessar conta");
        link.title = "Acessar conta";
    }

    document.querySelectorAll('a[href="./cadastro.html"], a[href="./entrar.html"]').forEach(function (link) {
        link.hidden = true;
    });
    document.querySelectorAll(".header-actions a[href='./cadastro.html']").forEach(function (link) {
        link.remove();
    });
    document.querySelectorAll(".header-actions a[href='./entrar.html']").forEach(function (link) {
        link.id = "account-login";
        link.classList.add("header-login");
        renderAccountIcon(link);
        link.hidden = true;
    });
    document.querySelectorAll(".header-actions").forEach(function (actions) {
        let login = actions.querySelector("#account-login");
        if (!login) {
            login = document.createElement("a");
            login.id = "account-login";
            login.className = "btn-primary header-login";
            login.href = "./entrar.html";
            renderAccountIcon(login);
            const cart = actions.querySelector(".header-cart");
            actions.insertBefore(login, cart || actions.firstChild);
        } else {
            login.classList.add("header-login");
            renderAccountIcon(login);
        }

        if (!actions.querySelector("#user-greeting")) {
            const greeting = document.createElement("span");
            greeting.id = "user-greeting";
            greeting.className = "user-greeting";
            greeting.hidden = true;
            actions.insertBefore(greeting, login.nextSibling);
        }
        if (!actions.querySelector("#btn-logout")) {
            const logout = document.createElement("button");
            logout.type = "button";
            logout.id = "btn-logout";
            logout.className = "btn-primary";
            logout.textContent = "Sair";
            logout.hidden = true;
            actions.insertBefore(logout, actions.querySelector(".header-cart") || actions.firstChild);
        }
    });

    document.querySelectorAll(".main-nav").forEach(function (nav) {
        nav.querySelectorAll("a[href='./cadastro.html']").forEach(function (link) {
            link.remove();
        });
        nav.querySelectorAll("a[href='./entrar.html']").forEach(function (link) {
            link.id = "nav-login";
            link.classList.add("nav-link-mobile");
            link.textContent = "Entrar";
            link.hidden = true;
        });
        let login = nav.querySelector("#nav-login");
        if (!login) {
            login = document.createElement("a");
            login.id = "nav-login";
            login.className = "nav-link nav-link-mobile";
            login.href = "./entrar.html";
            login.textContent = "Entrar";
            const logout = nav.querySelector("#nav-logout");
            nav.insertBefore(login, logout || null);
        } else {
            login.textContent = "Entrar";
        }
        const register = nav.querySelector("#nav-register");
        if (register) register.remove();
        if (!nav.querySelector("#nav-logout")) {
            const logout = document.createElement("a");
            logout.href = "#";
            logout.id = "nav-logout";
            logout.className = "nav-link nav-link-mobile";
            logout.textContent = "Sair";
            logout.hidden = true;
            nav.appendChild(logout);
        }
        if (!nav.querySelector("#nav-addresses")) {
            const addresses = document.createElement("a");
            addresses.href = "./meus-enderecos.html";
            addresses.id = "nav-addresses";
            addresses.className = "nav-link";
            addresses.textContent = "Meus endereços";
            nav.insertBefore(addresses, nav.querySelector("#nav-logout") || null);
        }
    });
}

function initializeAddressesPage() {
    const form = document.getElementById("address-form");
    const list = document.getElementById("address-list");
    if (!form || !list) return;
    const message = document.getElementById("address-message");
    const submitButton = document.getElementById("address-submit");
    const cancelButton = document.getElementById("address-cancel");
    const title = document.getElementById("address-form-title");
    let editingId = null;
    let deleteId = null;

    const fields = {
        label: "address-label",
        name: "address-name",
        phone: "address-phone",
        postalCode: "address-postal",
        street: "address-street",
        number: "address-number",
        neighborhood: "address-neighborhood",
        city: "address-city",
        state: "address-state",
        complement: "address-complement",
        reference: "address-reference"
    };

    function readAddress() {
        const address = { id: editingId || "address-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), isDefault: document.getElementById("address-default").checked };
        Object.keys(fields).forEach(function (field) {
            address[field] = document.getElementById(fields[field]).value;
        });
        address.phone = address.phone.replace(/\D/g, "");
        address.postalCode = address.postalCode.replace(/\D/g, "");
        address.state = address.state.trim().toUpperCase();
        return normalizeAddress(address);
    }

    function fillForm(address) {
        Object.keys(fields).forEach(function (field) {
            document.getElementById(fields[field]).value = address[field] || "";
        });
        document.getElementById("address-default").checked = Boolean(address.isDefault);
    }

    function resetForm() {
        editingId = null;
        form.reset();
        if (title) title.textContent = "Novo endereço";
        if (submitButton) submitButton.textContent = "Salvar endereço";
        if (cancelButton) cancelButton.hidden = true;
    }

    function renderAddresses() {
        const addresses = loadAddresses();
        list.replaceChildren();
        if (!addresses.length) {
            const empty = document.createElement("p");
            empty.className = "empty-addresses";
            empty.textContent = "Nenhum endereço salvo.";
            list.appendChild(empty);
            return;
        }
        addresses.forEach(function (address) {
            const card = document.createElement("article");
            card.className = "address-card";
            if (address.isDefault) card.classList.add("address-card-default");
            const heading = document.createElement("div");
            heading.className = "address-card-heading";
            const label = document.createElement("h3");
            label.textContent = address.label || "Endereço";
            heading.appendChild(label);
            if (address.isDefault) {
                const badge = document.createElement("span");
                badge.className = "address-default-badge";
                badge.textContent = "Padrão";
                heading.appendChild(badge);
            }
            const details = document.createElement("div");
            details.className = "address-card-details";
            const lines = [
                address.name,
                address.street + ", " + address.number,
                address.neighborhood + " — " + address.city + "/" + address.state,
                "CEP " + address.postalCode.replace(/(\d{5})(\d{3})/, "$1-$2"),
                address.complement ? "Complemento: " + address.complement : "",
                address.reference ? "Referência: " + address.reference : "",
                "Telefone: " + address.phone
            ].filter(Boolean);
            lines.forEach(function (line) {
                const p = document.createElement("p");
                p.text = line;
                p.textContent = line;
                details.appendChild(p);
            });
            const actions = document.createElement("div");
            actions.className = "address-card-actions";
            const edit = document.createElement("button");
            edit.type = "button";
            edit.className = "address-action";
            edit.textContent = "Editar";
            edit.addEventListener("click", function () {
                editingId = address.id;
                fillForm(address);
                if (title) title.textContent = "Editar endereço";
                if (submitButton) submitButton.textContent = "Atualizar endereço";
                if (cancelButton) cancelButton.hidden = false;
                form.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
            });
            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "address-action address-action-danger";
            remove.textContent = "Excluir";
            remove.addEventListener("click", function () {
                deleteId = address.id;
                document.getElementById("address-delete-text").textContent = "Excluir \"" + (address.label || "este endereço") + "\"?";
                const dialog = document.getElementById("address-delete-dialog");
                if (typeof dialog.showModal === "function") dialog.showModal();
                else dialog.setAttribute("open", "");
            });
            actions.append(edit, remove);
            if (!address.isDefault) {
                const makeDefault = document.createElement("button");
                makeDefault.type = "button";
                makeDefault.className = "address-action address-action-primary";
                makeDefault.textContent = "Definir como padrão";
                makeDefault.addEventListener("click", function () {
                    const updated = loadAddresses();
                    updated.forEach(function (item) { item.isDefault = item.id === address.id; });
                    if (saveAddresses(updated)) {
                        showMessage(message, "Endereço definido como padrão.", "sucesso");
                        renderAddresses();
                    }
                });
                actions.appendChild(makeDefault);
            }
            card.append(heading, details, actions);
            list.appendChild(card);
        });
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            showMessage(message, "Preencha os campos obrigatórios corretamente.", "erro");
            return;
        }
        const address = readAddress();
        if (!address) {
            showMessage(message, "Informe CEP, telefone e os demais dados obrigatórios corretamente.", "erro");
            return;
        }
        const addresses = loadAddresses();
        if (findAddressDuplicate(addresses, address, editingId)) {
            showMessage(message, "Este endereço já está salvo.", "erro");
            return;
        }
        if (editingId) {
            const index = addresses.findIndex(function (item) { return item.id === editingId; });
            if (index === -1) return;
            addresses[index] = address;
            if (address.isDefault) addresses.forEach(function (item) { item.isDefault = item.id === editingId; });
        } else {
            if (address.isDefault || !addresses.length) {
                addresses.forEach(function (item) { item.isDefault = false; });
                address.isDefault = true;
            }
            addresses.push(address);
        }
        if (!saveAddresses(addresses)) {
            showMessage(message, "Não foi possível salvar o endereço neste navegador.", "erro");
            return;
        }
        showMessage(message, editingId ? "Endereço atualizado." : "Endereço salvo.", "sucesso");
        resetForm();
        renderAddresses();
    });

    if (cancelButton) cancelButton.addEventListener("click", resetForm);
    document.getElementById("address-delete-cancel").addEventListener("click", function () {
        const dialog = document.getElementById("address-delete-dialog");
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
    });
    document.getElementById("address-delete-confirm").addEventListener("click", function () {
        if (!deleteId) return;
        const addresses = loadAddresses();
        const removed = addresses.find(function (address) { return address.id === deleteId; });
        const remaining = addresses.filter(function (address) { return address.id !== deleteId; });
        if (removed && removed.isDefault && remaining.length) remaining[0].isDefault = true;
        if (saveAddresses(remaining)) {
            showMessage(message, "Endereço excluído.", "sucesso");
            renderAddresses();
        }
        deleteId = null;
        const dialog = document.getElementById("address-delete-dialog");
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
    });

    const postal = document.getElementById("address-postal");
    if (postal) postal.addEventListener("input", function () {
        const digits = postal.value.replace(/\D/g, "").slice(0, 8);
        postal.value = digits.length > 5 ? digits.slice(0, 5) + "-" + digits.slice(5) : digits;
    });
    const phone = document.getElementById("address-phone");
    if (phone) phone.addEventListener("input", function () {
        phone.value = phone.value.replace(/\D/g, "").slice(0, 11);
    });
    const client = getSupabaseClient();
    if (client) {
        client.auth.getUser().then(function (response) {
            const user = response.data && response.data.user;
            currentAddressUserId = response.error || !user ? null : user.id;
            renderAddresses();
        }).catch(function () {
            currentAddressUserId = null;
            renderAddresses();
        });
    } else {
        renderAddresses();
    }
}

function initializeHomeAuth() {
    const status = document.getElementById("auth-status");

    function showRegistrationNotice() {
        const registrationStatus = new URLSearchParams(window.location.search).get("cadastro");
        if (registrationStatus === "confirmacao") {
            if (status) showMessage(status, "Cadastro concluído. Confirme seu e-mail para ativar a conta.", "sucesso");
        } else if (registrationStatus === "sucesso") {
            if (status) showMessage(status, "Conta criada com sucesso.", "sucesso");
        }
        if (registrationStatus) {
            window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
        }
    }

    showRegistrationNotice();
    const client = getSupabaseClient();
    if (!client) {
        document.querySelectorAll('a[href="./cadastro.html"], a[href="./entrar.html"]').forEach(function (element) {
            element.hidden = false;
        });
        document.querySelectorAll('[data-auth-guest]').forEach(function (element) {
            element.hidden = false;
        });
        document.querySelectorAll('[data-auth-user]').forEach(function (element) {
            element.hidden = true;
        });
        const greeting = document.getElementById("user-greeting");
        const logoutButton = document.getElementById("btn-logout");
        const mobileLogoutLink = document.getElementById("nav-logout");
        if (greeting) greeting.hidden = true;
        if (logoutButton) logoutButton.hidden = true;
        if (mobileLogoutLink) mobileLogoutLink.hidden = true;
        return;
    }

    function showAuthState(user) {
        currentAddressUserId = user ? user.id : null;
        const registerLink = document.getElementById("account-register");
        const loginLink = document.getElementById("account-login");
        const mobileRegisterLink = document.getElementById("nav-register");
        const mobileLoginLink = document.getElementById("nav-login");
        const greeting = document.getElementById("user-greeting");
        const logoutButton = document.getElementById("btn-logout");
        const mobileLogoutLink = document.getElementById("nav-logout");
        const authenticated = Boolean(user);

        document.querySelectorAll('a[href="./cadastro.html"], a[href="./entrar.html"]').forEach(function (element) {
            element.hidden = authenticated;
        });
        document.querySelectorAll('[data-auth-guest]').forEach(function (element) {
            element.hidden = authenticated;
        });
        document.querySelectorAll('[data-auth-user]').forEach(function (element) {
            element.hidden = !authenticated;
        });

        let addressesLink = document.getElementById("nav-addresses");
        if (!addressesLink) {
            const nav = document.querySelector(".main-nav");
            if (nav) {
                addressesLink = document.createElement("a");
                addressesLink.id = "nav-addresses";
                addressesLink.className = "nav-link nav-link-mobile";
                addressesLink.href = "./meus-enderecos.html";
                addressesLink.textContent = "Meus endereços";
                nav.appendChild(addressesLink);
            }
        }
        if (addressesLink) addressesLink.hidden = !authenticated;

        [registerLink, loginLink, mobileRegisterLink, mobileLoginLink].forEach(function (element) {
            if (element) element.hidden = authenticated;
        });
        if (greeting) {
            const metadataName = user && user.user_metadata && user.user_metadata.nome;
            const displayName = metadataName || (user && user.email ? user.email.split("@")[0] : "");
            greeting.textContent = displayName ? "Olá, " + displayName + "!" : "";
            greeting.hidden = !authenticated;
        }
        if (logoutButton) logoutButton.hidden = !authenticated;
        if (mobileLogoutLink) mobileLogoutLink.hidden = !authenticated;
    }

    async function loadSession() {
        try {
            const response = await client.auth.getSession();
            if (response.error) throw response.error;
            showAuthState(response.data.session ? response.data.session.user : null);
        } catch (error) {
            console.error("Não foi possível verificar a sessão do usuário.", error);
            if (status) showMessage(status, "Não foi possível verificar sua sessão. Atualize a página ou tente novamente.", "erro");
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
            if (status) showMessage(status, "Você saiu da sua conta.", "sucesso");
        } catch (error) {
            console.error("Não foi possível encerrar a sessão.", error);
            if (status) showMessage(status, "Não foi possível sair da conta. Tente novamente.", "erro");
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

    const categoryFromUrl = new URLSearchParams(window.location.search).get("categoria");
    if (categoryFromUrl && catalogCategories.includes(categoryFromUrl)) activeCategory = categoryFromUrl;
    renderFeaturedProducts();
    initializeCarousel();
    renderCategoryFilters();
    renderMenu(new URLSearchParams(window.location.search).get("q") || "");
    renderPopularMenu();
    renderComboMenu();
    updateCartCount(loadCart());
    renderCart();
    initializeTheme();
    initializeMenu();
    initializeMenuImageViewer();
    initializeSearch();
    initializeCatalogCategories();
    ensureHeaderAccountControls();
    initializeLogin();
    initializeRegistration();
    initializeHomeAuth();
    initializeCheckout();
    initializeAddressesPage();
    initializeRestaurantInfo();
    loadCatalogFromSupabase();
    if (document.querySelector("[data-header-status]")) {
        window.setInterval(initializeRestaurantInfo, 60000);
    }

    document.addEventListener("click", function (event) {
        const orderEntry = event.target.closest("[data-order-entry]");
        if (orderEntry && !isOrderingOpen()) {
            event.preventDefault();
            showCartToast(getClosedStoreMessage(new Date()), false);
            return;
        }

        const addButton = event.target.closest("[data-add-to-cart]");
        if (addButton) {
            const saved = updateCart(addButton.dataset.addToCart, "add");
            if (!saved && !isOrderingOpen()) return;
            const originalText = addButton.textContent;
            addButton.textContent = saved ? "Adicionado" : "Falha ao salvar";
            if (saved) {
                const product = getProduct(addButton.dataset.addToCart);
                if (product) showCartToast(product.name);
            }
            window.setTimeout(function () {
                addButton.textContent = originalText;
            }, 900);
            return;
        }

        const customizeButton = event.target.closest("[data-customize-product]");
        if (customizeButton) {
            if (!isOrderingOpen()) {
                showCartToast(getClosedStoreMessage(new Date()), false);
                return;
            }
            openProductCustomizer(customizeButton.dataset.customizeProduct);
            return;
        }

        const cartButton = event.target.closest("[data-cart-action]");
        if (cartButton) {
        updateCart(cartButton.dataset.productId, cartButton.dataset.cartAction, null, cartButton.dataset.itemKey);
        }
    });
});
