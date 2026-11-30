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
let currentAuthUser = null;
let checkoutAddressRefresh = null;
let catalogProductsOverride = null;
let featuredActiveIndex = 0;
let productDetailsDialog = null;
let productDetailsCloseTimer = null;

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

function mapSupabaseAddress(row) {
    if (!row || typeof row !== "object") return null;
    return normalizeAddress({
        id: String(row.id || ""),
        label: row.label || "",
        name: row.name || "",
        phone: row.phone || "",
        postalCode: row.postal_code || "",
        street: row.street || "",
        number: row.number || "",
        neighborhood: row.neighborhood || "",
        city: row.city || "",
        state: row.state || "",
        complement: row.complement || "",
        reference: row.reference || "",
        isDefault: Boolean(row.is_default)
    });
}

function toSupabaseAddress(address, userId) {
    return {
        user_id: userId,
        label: address.label || "Endereço",
        name: address.name,
        phone: address.phone,
        postal_code: address.postalCode,
        street: address.street,
        number: address.number,
        neighborhood: address.neighborhood,
        city: address.city,
        state: address.state,
        complement: address.complement || "",
        reference: address.reference || "",
        is_default: false
    };
}

function removeMigratedAddressStorage(userId) {
    try {
        localStorage.removeItem(addressesKey + ":" + userId);
        localStorage.removeItem(addressKey + ":" + userId);
    } catch (error) {
        console.error("Não foi possível remover a cópia local dos endereços migrados.", error);
    }
}

async function getSavedAddresses() {
    if (!currentAddressUserId) return loadAddresses();
    const client = getSupabaseClient();
    if (!client) throw new Error("O serviço de endereços não está disponível.");

    const response = await client.from("addresses")
        .select("*")
        .eq("user_id", currentAddressUserId)
        .order("created_at", { ascending: true });
    if (response.error) throw response.error;

    let rows = Array.isArray(response.data) ? response.data : [];
    if (!rows.length) {
        const legacyAddresses = loadAddresses();
        if (legacyAddresses.length) {
            const migration = await client.from("addresses")
                .insert(legacyAddresses.map(function (address) {
                    return toSupabaseAddress(address, currentAddressUserId);
                }))
                .select("*");
            if (migration.error) throw migration.error;
            rows = Array.isArray(migration.data) ? migration.data : [];
            removeMigratedAddressStorage(currentAddressUserId);
        }
    }

    const addresses = rows.map(mapSupabaseAddress).filter(Boolean);
    const defaultIndex = addresses.findIndex(function (address) { return address.isDefault; });
    addresses.forEach(function (address, index) {
        address.isDefault = index === defaultIndex || (defaultIndex === -1 && index === 0);
    });
    return addresses;
}

async function saveAddressRecord(address, addresses, editingId) {
    const existing = addresses || [];
    const normalized = normalizeAddress(address);
    if (!normalized) throw new Error("Confira os dados obrigatórios do endereço.");

    const hasOtherDefault = existing.some(function (item) {
        return item.isDefault && item.id !== editingId;
    });
    normalized.isDefault = Boolean(normalized.isDefault || !hasOtherDefault);

    if (!currentAddressUserId) {
        const updated = existing.map(function (item) {
            return item.id === editingId ? normalized : Object.assign({}, item);
        });
        if (!editingId) {
            normalized.id = "address-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
            updated.push(normalized);
        }
        updated.forEach(function (item) { item.isDefault = item.id === normalized.id ? normalized.isDefault : item.isDefault && !normalized.isDefault; });
        if (!saveAddresses(updated)) throw new Error("Não foi possível salvar o endereço neste navegador.");
        return normalized;
    }

    const client = getSupabaseClient();
    if (!client) throw new Error("O serviço de endereços não está disponível.");
    const payload = toSupabaseAddress(normalized, currentAddressUserId);
    let response;
    if (editingId) {
        response = await client.from("addresses")
            .update(payload)
            .eq("id", editingId)
            .eq("user_id", currentAddressUserId)
            .select("*")
            .single();
    } else {
        response = await client.from("addresses")
            .insert(payload)
            .select("*")
            .single();
    }
    if (response.error) throw response.error;

    let saved = mapSupabaseAddress(response.data);
    if (normalized.isDefault && saved) {
        const clearDefaults = await client.from("addresses")
            .update({ is_default: false })
            .eq("user_id", currentAddressUserId);
        if (clearDefaults.error) throw clearDefaults.error;
        const setDefault = await client.from("addresses")
            .update({ is_default: true })
            .eq("id", saved.id)
            .eq("user_id", currentAddressUserId)
            .select("*")
            .single();
        if (setDefault.error) throw setDefault.error;
        saved = mapSupabaseAddress(setDefault.data);
    }
    return saved;
}

async function setSavedAddressDefault(addressId, addresses) {
    if (!currentAddressUserId) {
        const updated = addresses.map(function (address) {
            return Object.assign({}, address, { isDefault: address.id === addressId });
        });
        if (!saveAddresses(updated)) throw new Error("Não foi possível atualizar o endereço neste navegador.");
        return;
    }

    const client = getSupabaseClient();
    if (!client) throw new Error("O serviço de endereços não está disponível.");
    const clearDefaults = await client.from("addresses")
        .update({ is_default: false })
        .eq("user_id", currentAddressUserId);
    if (clearDefaults.error) throw clearDefaults.error;
    const response = await client.from("addresses")
        .update({ is_default: true })
        .eq("id", addressId)
        .eq("user_id", currentAddressUserId)
        .select("id")
        .single();
    if (response.error) throw response.error;
}

async function deleteSavedAddress(addressId, addresses) {
    const address = addresses.find(function (item) { return item.id === addressId; });
    const remaining = addresses.filter(function (item) { return item.id !== addressId; });
    if (!address) throw new Error("O endereço selecionado não foi encontrado.");

    if (!currentAddressUserId) {
        if (address.isDefault && remaining.length) remaining[0].isDefault = true;
        if (!saveAddresses(remaining)) throw new Error("Não foi possível excluir o endereço neste navegador.");
        return;
    }

    const client = getSupabaseClient();
    if (!client) throw new Error("O serviço de endereços não está disponível.");
    if (address.isDefault && remaining.length) {
        await setSavedAddressDefault(remaining[0].id, remaining);
    }
    const response = await client.from("addresses")
        .delete()
        .eq("id", addressId)
        .eq("user_id", currentAddressUserId);
    if (response.error) throw response.error;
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

function closeProductDetailsDialog() {
    const dialog = productDetailsDialog;
    if (!dialog || !dialog.open || productDetailsCloseTimer !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
        return;
    }

    dialog.classList.add("is-closing");
    productDetailsCloseTimer = window.setTimeout(function () {
        productDetailsCloseTimer = null;
        if (!dialog.open) return;
        if (typeof dialog.close === "function") dialog.close();
        else {
            dialog.removeAttribute("open");
            dialog.classList.remove("is-closing");
        }
    }, 180);
}

function createProductDetailsDialog() {
    const dialog = document.createElement("dialog");
    dialog.id = "product-details-dialog";
    dialog.className = "product-details-dialog";
    dialog.setAttribute("aria-labelledby", "product-details-title");
    dialog.setAttribute("aria-describedby", "product-details-description");

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "product-details-close";
    closeButton.setAttribute("aria-label", "Fechar detalhes do produto");
    closeButton.textContent = "×";
    closeButton.addEventListener("click", closeProductDetailsDialog);

    const layout = document.createElement("div");
    layout.className = "product-details-layout";
    const imageWrap = document.createElement("div");
    imageWrap.className = "product-details-image-wrap";
    const image = document.createElement("img");
    image.className = "product-details-image";
    image.loading = "eager";
    image.decoding = "async";
    image.addEventListener("error", function () { image.hidden = true; });
    imageWrap.appendChild(image);

    const content = document.createElement("div");
    content.className = "product-details-content";
    const category = document.createElement("span");
    category.className = "product-details-category";
    const badge = document.createElement("span");
    badge.className = "product-details-badge";
    const title = document.createElement("h2");
    title.className = "product-details-title";
    title.id = "product-details-title";
    const description = document.createElement("p");
    description.className = "product-details-description";
    description.id = "product-details-description";
    const price = document.createElement("strong");
    price.className = "product-details-price";
    const cartQuantity = document.createElement("p");
    cartQuantity.className = "product-details-cart-quantity";
    const action = document.createElement("button");
    action.type = "button";
    action.className = "btn-form product-details-action";

    content.append(category, badge, title, description, price, cartQuantity, action);
    layout.append(imageWrap, content);
    dialog.append(closeButton, layout);

    dialog.addEventListener("cancel", function (event) {
        event.preventDefault();
        closeProductDetailsDialog();
    });
    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) {
            closeProductDetailsDialog();
            return;
        }
        if (event.target.closest(".product-details-action")) {
            window.setTimeout(closeProductDetailsDialog, 0);
        }
    });
    dialog.addEventListener("close", function () {
        dialog.classList.remove("is-closing");
        if (productDetailsCloseTimer !== null) {
            window.clearTimeout(productDetailsCloseTimer);
            productDetailsCloseTimer = null;
        }
    });
    document.body.appendChild(dialog);
    return dialog;
}

function openProductDetails(productId, sourceCard) {
    const product = getProduct(productId);
    if (!product) {
        console.error("Não foi possível exibir os detalhes: produto não encontrado.", productId);
        return;
    }

    if (!productDetailsDialog) productDetailsDialog = createProductDetailsDialog();
    if (productDetailsCloseTimer !== null) {
        window.clearTimeout(productDetailsCloseTimer);
        productDetailsCloseTimer = null;
    }
    const dialog = productDetailsDialog;
    dialog.classList.remove("is-closing");

    const image = dialog.querySelector(".product-details-image");
    const sourceImage = sourceCard.querySelector(".product-photo");
    image.hidden = !sourceImage;
    image.alt = sourceImage ? "Imagem ilustrativa de " + product.name : "";
    if (sourceImage) image.src = sourceImage.currentSrc || sourceImage.src;

    dialog.querySelector(".product-details-category").textContent = product.category;
    const badgeElement = dialog.querySelector(".product-details-badge");
    const configuredBadge = restaurantConfig.badges && restaurantConfig.badges[product.id];
    badgeElement.textContent = Array.isArray(configuredBadge) ? configuredBadge.join(" · ") : (configuredBadge || "");
    badgeElement.hidden = !configuredBadge;
    dialog.querySelector(".product-details-title").textContent = product.name;
    dialog.querySelector(".product-details-description").textContent = product.description;
    dialog.querySelector(".product-details-price").textContent = formatPrice(product.price);

    const quantity = loadCart().filter(function (item) { return item.id === product.id; })
        .reduce(function (total, item) { return total + item.quantity; }, 0);
    const cartQuantity = dialog.querySelector(".product-details-cart-quantity");
    cartQuantity.textContent = quantity > 0 ? "No carrinho: " + quantity : "";
    cartQuantity.hidden = quantity === 0;

    const action = dialog.querySelector(".product-details-action");
    action.removeAttribute("data-add-to-cart");
    action.removeAttribute("data-customize-product");
    const canCustomize = ["Hambúrguer", "Combo", "Hot dog"].includes(product.category);
    if (canCustomize) {
        action.dataset.customizeProduct = product.id;
        action.textContent = "Personalizar e adicionar";
    } else {
        action.dataset.addToCart = product.id;
        action.textContent = "Adicionar ao carrinho";
    }
    action.disabled = getRestaurantStatus(new Date()) === false;

    if (!dialog.open) {
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
    }
}

function createProductCard(product, compact) {
    const card = document.createElement("article");
    card.className = compact ? "course-card" : "product-card";
    card.dataset.productId = product.id;
    card.tabIndex = 0;
    card.setAttribute("role", "link");
    card.setAttribute("aria-label", "Ver detalhes de " + product.name);
    card.setAttribute("aria-haspopup", "dialog");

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
        openProductDetails(product.id, card);
    });
    card.addEventListener("keydown", function (event) {
        if ((event.key === "Enter" || event.key === " ") && !event.target.closest("button")) {
            event.preventDefault();
            openProductDetails(product.id, card);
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
    getFeaturedProducts().forEach(function (product, index) {
        const slide = createProductCard(product, true);
        slide.classList.add("featured-slide");
        slide.setAttribute("role", "group");
        slide.setAttribute("aria-roledescription", "slide");
        const image = slide.querySelector(".product-photo");
        if (image) {
            image.loading = index === 0 ? "eager" : "lazy";
            image.decoding = "async";
        }
        const content = slide.querySelector(".featured-slide-content");
        if (content) {
            const progress = document.createElement("span");
            progress.className = "featured-progress";
            progress.setAttribute("aria-hidden", "true");
            content.prepend(progress);
        }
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
    let isHovered = false;
    let hasFocus = false;
    let navigationVersion = 0;

    function isPaused() {
        return isHovered || hasFocus || document.hidden;
    }

    function updatePauseState() {
        carousel.classList.toggle("is-paused", isPaused());
    }

    function prepareSlideImage(index) {
        const slides = list.querySelectorAll(".featured-slide");
        const slide = slides[index];
        const image = slide && slide.querySelector(".product-photo");
        if (!image || image.complete) return Promise.resolve();

        return new Promise(function (resolve) {
            function finishLoading() {
                image.removeEventListener("load", finishLoading);
                image.removeEventListener("error", finishLoading);
                resolve();
            }
            image.addEventListener("load", finishLoading, { once: true });
            image.addEventListener("error", finishLoading, { once: true });
            image.loading = "eager";
            if (image.complete) finishLoading();
        });
    }

    function showSlide(nextIndex, automatic) {
        const total = list.querySelectorAll(".featured-slide").length;
        if (!total) return Promise.resolve(false);
        const targetIndex = (nextIndex + total) % total;
        const requestVersion = ++navigationVersion;
        return prepareSlideImage(targetIndex).then(function () {
            if (requestVersion !== navigationVersion || (automatic && isPaused())) return false;
            activeIndex = targetIndex;
            updateFeaturedSlide(activeIndex);
            return true;
        });
    }

    function stopAutoplay() {
        if (timer !== null) {
            window.clearTimeout(timer);
            timer = null;
        }
        updatePauseState();
    }

    function startAutoplay() {
        stopAutoplay();
        if (isPaused() || list.querySelectorAll(".featured-slide").length < 2) return;
        const nextIndex = (activeIndex + 1) % list.querySelectorAll(".featured-slide").length;
        prepareSlideImage(nextIndex);
        timer = window.setTimeout(function () {
            timer = null;
            showSlide(nextIndex, true).then(function (changed) {
                if (changed) startAutoplay();
            });
        }, 5000);
    }

    function userNavigate(nextIndex) {
        stopAutoplay();
        showSlide(nextIndex, false).then(function (changed) {
            if (changed) startAutoplay();
        });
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
    carousel.addEventListener("mouseenter", function () {
        isHovered = true;
        stopAutoplay();
    });
    carousel.addEventListener("mouseleave", function () {
        isHovered = false;
        startAutoplay();
    });
    carousel.addEventListener("focusin", function () {
        hasFocus = true;
        stopAutoplay();
    });
    carousel.addEventListener("focusout", function (event) {
        if (!carousel.contains(event.relatedTarget)) {
            hasFocus = false;
            startAutoplay();
        }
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
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) stopAutoplay();
        else startAutoplay();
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
    if (!nextOpening) return "O restaurante está fechado no momento. Consulte o horário de atendimento.";
    const openingText = nextOpening.replace(/^Fechado · /, "");
    return "O restaurante está fechado. " + openingText.charAt(0).toLocaleUpperCase("pt-BR") + openingText.slice(1) + ".";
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

function getOpeningHoursSummary() {
    const hours = restaurantConfig && restaurantConfig.openingHours;
    const dayNames = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
    if (!hours || !Array.isArray(hours.days) || !hours.opensAt || !hours.closesAt) return "Horário não informado";
    const days = hours.days.filter(function (day, index, list) {
        return Number.isInteger(day) && day >= 0 && day < dayNames.length && list.indexOf(day) === index;
    });
    if (!days.length) return "Horário não informado";
    const daySummary = days.length === dayNames.length ? "Todos os dias" : days.map(function (day) { return dayNames[day]; }).join(", ");
    return daySummary + " · " + hours.opensAt + "–" + hours.closesAt;
}

function ensureFooterHours(container) {
    if (container.querySelector("[data-footer-hours]")) return;
    const deliveryAreas = container.querySelector("[data-footer-delivery-areas]");
    const column = (deliveryAreas && deliveryAreas.closest(".footer-column"))
        || container.querySelector(".footer-service-column");
    if (!column) return;

    const paragraph = document.createElement("p");
    paragraph.className = "footer-hours";
    const label = document.createElement("strong");
    label.textContent = "Horário: ";
    const value = document.createElement("span");
    value.dataset.footerHours = "";
    paragraph.append(label, value);
    column.appendChild(paragraph);
}

function setFooterSocialLink(link, iconName, label) {
    const icon = document.createElement("span");
    icon.className = "material-symbols-outlined footer-social-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = iconName;
    const text = document.createElement("span");
    text.textContent = label;
    link.classList.add("footer-social-link");
    link.replaceChildren(icon, text);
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
        setFooterSocialLink(link, "chat", "WhatsApp");
    });
}

function ensureFooterBusinessInfo() {
    document.querySelectorAll(".footer-container").forEach(function (container) {
        if (container.querySelector("[data-footer-delivery-areas]") && container.querySelector("[data-footer-whatsapp]")) {
            ensureFooterHours(container);
            return;
        }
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
        ensureFooterHours(container);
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
            setFooterSocialLink(link, "photo_camera", "Instagram");
        }
    });
    document.querySelectorAll("[data-footer-hours]").forEach(function (element) {
        element.textContent = getOpeningHoursSummary();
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
    let availableSavedAddresses = [];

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

    function setupSavedAddresses(addresses, authenticated) {
        if (!savedAddressSelect) return;
        availableSavedAddresses = addresses;
        savedAddressSelect.replaceChildren();
        const manual = document.createElement("option");
        manual.value = "";
        manual.textContent = "Usar outro endereço";
        savedAddressSelect.appendChild(manual);
        addresses.forEach(function (address) {
            const option = document.createElement("option");
            option.value = address.id;
            option.textContent = (address.label || "Endereço") + (address.isDefault ? " — Padrão" : "") + " — " + address.street + ", " + address.number;
            savedAddressSelect.appendChild(option);
        });
        if (savedAddressContainer) {
            savedAddressContainer.hidden = !authenticated;
            let emptyNote = savedAddressContainer.querySelector("[data-saved-address-empty]");
            if (authenticated && !addresses.length) {
                if (!emptyNote) {
                    emptyNote = document.createElement("small");
                    emptyNote.dataset.savedAddressEmpty = "";
                    emptyNote.className = "form-hint";
                    emptyNote.textContent = "Você ainda não salvou endereços. Preencha os campos abaixo.";
                    savedAddressContainer.appendChild(emptyNote);
                }
            } else if (emptyNote) {
                emptyNote.remove();
            }
        }
        const defaultAddress = addresses.find(function (address) { return address.isDefault; }) || addresses[0];
        if (defaultAddress) {
            savedAddressSelect.value = defaultAddress.id;
            fillAddressFields(defaultAddress);
        } else {
            savedAddressSelect.value = "";
        }
    }

    if (savedAddressSelect) {
        savedAddressSelect.addEventListener("change", function () {
            const address = availableSavedAddresses.find(function (item) { return item.id === savedAddressSelect.value; });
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
    checkoutAddressRefresh = async function (user) {
        currentAuthUser = user || null;
        currentAddressUserId = user ? user.id : null;
        const addresses = user ? await getSavedAddresses() : [];
        setupSavedAddresses(addresses, Boolean(user));
    };
    if (client) {
        client.auth.getUser().then(async function (response) {
            if (response.error) throw response.error;
            const user = response.data && response.data.user;
            currentAuthUser = user || null;
            await checkoutAddressRefresh(user);
        }).catch(function (error) {
            console.error("Não foi possível carregar os endereços salvos do checkout.", error);
            currentAddressUserId = null;
            setupSavedAddresses([], false);
            showMessage(message, "Não foi possível carregar seus endereços salvos. Você ainda pode preencher o endereço manualmente.", "erro");
        });
    } else {
        setupSavedAddresses([], false);
    }

    window.addEventListener("storage", function (event) {
        if (event.key === cartKey) renderCheckout();
    });

    form.addEventListener("submit", async function (event) {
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
        const addressRecord = {
            label: "",
            name: String(formData.get("name") || "").trim(),
            phone: phoneDigits,
            postalCode: postalCode,
            street: String(formData.get("street") || "").trim(),
            number: String(formData.get("number") || "").trim(),
            neighborhood: String(formData.get("neighborhood") || "").trim(),
            city: String(formData.get("city") || "").trim(),
            state: String(formData.get("state") || "").trim().toUpperCase(),
            complement: String(formData.get("complement") || "").trim(),
            reference: String(formData.get("reference") || "").trim(),
            isDefault: Boolean(addressDefault && addressDefault.checked)
        };
        const address = [
            addressRecord.street + ", " + addressRecord.number,
            addressRecord.neighborhood + " — " + addressRecord.city + "/" + addressRecord.state,
            "CEP " + postalCode.replace(/(\d{5})(\d{3})/, "$1-$2")
        ];
        if (addressRecord.complement) address.push("Complemento: " + addressRecord.complement);
        if (addressRecord.reference) address.push("Referência: " + addressRecord.reference);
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
        let addressToSave = null;
        if (remember && remember.checked) {
            addressRecord.label = String(addressLabel ? addressLabel.value : "").trim();
            if (!addressRecord.label) {
                showMessage(message, "Informe um nome para o endereço, como Casa ou Trabalho.", "erro");
                if (addressLabel) addressLabel.focus();
                return;
            }
            addressToSave = normalizeAddress(addressRecord);
            if (!addressToSave) {
                showMessage(message, "Confira os dados do endereço antes de salvá-lo.", "erro");
                return;
            }
        }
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
            let whatsappWindow = null;
            try {
                whatsappWindow = window.open(whatsappUrl, "_blank");
            } catch (error) {
                console.error("Não foi possível abrir uma nova aba do WhatsApp.", error);
            }
            if (whatsappWindow && result) {
                const opened = document.createElement("small");
                opened.textContent = "O WhatsApp foi aberto em outra aba. O pedido ainda depende de envio pelo cliente e confirmação do restaurante.";
                result.appendChild(opened);
            } else if (result) {
                const blocked = document.createElement("small");
                blocked.textContent = "O navegador bloqueou a nova aba. Use o botão “Abrir WhatsApp / WhatsApp Web” acima.";
                result.appendChild(blocked);
            }
            let user = currentAuthUser;
            if (client && !user) {
                const sessionResponse = await client.auth.getSession();
                if (sessionResponse.error) throw sessionResponse.error;
                user = sessionResponse.data && sessionResponse.data.session ? sessionResponse.data.session.user : null;
                currentAuthUser = user;
                currentAddressUserId = user ? user.id : null;
            }

            if (addressToSave) {
                try {
                    const addresses = await getSavedAddresses();
                    if (!findAddressDuplicate(addresses, addressToSave)) {
                        await saveAddressRecord(addressToSave, addresses, "");
                        if (user) {
                            availableSavedAddresses = await getSavedAddresses();
                            setupSavedAddresses(availableSavedAddresses, true);
                        }
                    }
                } catch (error) {
                    console.error("Não foi possível salvar o endereço escolhido no checkout.", error);
                    if (result) {
                        const addressNotice = document.createElement("small");
                        addressNotice.className = "checkout-save-warning";
                        addressNotice.textContent = " O endereço não foi salvo para pedidos futuros; a mensagem do WhatsApp continua disponível.";
                        result.appendChild(addressNotice);
                    }
                }
            }

            if (user) {
                const storedItems = items.map(function (item) {
                    const options = item.options || { addons: [], removedIngredients: [], notes: "", drinkId: "" };
                    const addonNames = (options.addons || []).map(function (id) {
                        const addon = getProduct(id);
                        return addon ? addon.name : id;
                    });
                    const selectedDrink = options.drinkId ? getProduct(options.drinkId) : null;
                    return {
                        product_id: item.id,
                        name: item.name,
                        quantity: item.quantity,
                        price_cents: item.unitPriceCents,
                        unit_price_cents: item.unitPriceCents,
                        total_cents: item.unitPriceCents * item.quantity,
                        addons: addonNames,
                        removed_ingredients: options.removedIngredients || [],
                        drink: selectedDrink ? selectedDrink.name : "",
                        observation: options.notes || "",
                        options: options
                    };
                });
                const observations = storedItems.map(function (item) {
                    return item.observation ? item.name + ": " + item.observation : "";
                }).filter(Boolean).join(" · ");
                const savedOrder = await client.from("orders").insert({
                    public_code: orderId,
                    user_id: user.id,
                    customer_name: addressRecord.name,
                    customer_phone: phone,
                    address: addressRecord,
                    payment_method: payment,
                    cash_change_cents: cashChangeCents,
                    subtotal_cents: subtotalCents,
                    delivery_cents: quote.feeCents,
                    delivery_fee_cents: quote.feeCents,
                    total_cents: totalCents,
                    observations: observations,
                    items: storedItems,
                    status: "Enviado ao WhatsApp"
                }).select("id,public_code").single();
                if (savedOrder.error) throw savedOrder.error;
                if (result) {
                    const savedNotice = document.createElement("small");
                    savedNotice.className = "checkout-save-success";
                    savedNotice.textContent = " Pedido salvo em Minha conta. Isso não significa que o restaurante o confirmou.";
                    result.appendChild(savedNotice);
                }
            }
        } catch (error) {
            console.error("Não foi possível registrar o pedido ou abrir o WhatsApp.", error);
            if (result) {
                const failure = document.createElement("small");
                failure.className = "checkout-save-warning";
                failure.textContent = " Não foi possível salvar o pedido na conta; se o WhatsApp não abriu, use o link acima. O pedido não foi confirmado pelo restaurante.";
                result.appendChild(failure);
            } else {
                showMessage(message, "Não foi possível registrar o pedido. A mensagem do WhatsApp continua disponível.", "erro");
            }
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
    const catalogInput = document.getElementById("catalog-query");
    document.querySelectorAll('.search-box input[name="q"]').forEach(function (input) {
        input.value = queryFromUrl;
    });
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

    const returnTarget = getSafeAuthRedirect(new URLSearchParams(window.location.search).get("redirect"));
    document.querySelectorAll('a[href="./cadastro.html"]').forEach(function (link) {
        link.href = "./cadastro.html?redirect=" + encodeURIComponent(returnTarget);
    });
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
                window.location.href = returnTarget;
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

    const returnTarget = getSafeAuthRedirect(new URLSearchParams(window.location.search).get("redirect"));
    document.querySelectorAll('a[href="./entrar.html"]').forEach(function (link) {
        link.href = "./entrar.html?redirect=" + encodeURIComponent(returnTarget);
    });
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
                    : returnTarget === "./index.html"
                        ? "./index.html?cadastro=sucesso"
                        : returnTarget;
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

function getSafeAuthRedirect(value) {
    const fallback = "./index.html";
    const target = typeof value === "string" ? value.trim() : "";
    if (!target || target.length > 500 || target.startsWith("/") || target.includes("\\") || target.includes(":")) return fallback;

    const page = target.split(/[?#]/)[0].replace(/^\.\//, "");
    const allowedPages = ["index.html", "cardapio.html", "carrinho.html", "finalizar-compra.html", "sobre.html", "privacidade.html", "minha-conta.html", "meus-enderecos.html"];
    if (!allowedPages.includes(page) || page.includes("..")) return fallback;
    return "./" + page + target.slice(target.split(/[?#]/)[0].length);
}

function getCurrentReturnTarget() {
    const page = window.location.pathname.split("/").pop() || "index.html";
    if (page === "entrar.html" || page === "cadastro.html") {
        return getSafeAuthRedirect(new URLSearchParams(window.location.search).get("redirect"));
    }
    return getSafeAuthRedirect(page + window.location.search + window.location.hash);
}

function getLoginHref(returnTarget) {
    return "./entrar.html?redirect=" + encodeURIComponent(getSafeAuthRedirect(returnTarget));
}

function ensureHeaderAccountControls() {
    const iconStylesheet = document.querySelector('link[rel="stylesheet"][href*="Material+Symbols"]');
    if (!iconStylesheet && document.head) {
        const icons = document.createElement("link");
        icons.rel = "stylesheet";
        icons.href = "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined";
        document.head.appendChild(icons);
    }

    document.querySelectorAll(".header").forEach(function (header) {
        const container = header.querySelector(".header-container");
        if (!container) return;

        let nav = container.querySelector(".main-nav");
        if (!nav) {
            nav = document.createElement("nav");
            nav.className = "main-nav";
            nav.id = "main-nav";
            container.appendChild(nav);
        }
        nav.setAttribute("aria-label", "Navegação principal");

        nav.querySelectorAll('a[href="./cadastro.html"], a[href="./entrar.html"], a[href="./meus-enderecos.html"], #nav-login, #nav-register, #nav-account, #nav-greeting, #nav-logout').forEach(function (link) {
            link.remove();
        });

        let actions = container.querySelector(".header-actions");
        if (!actions) {
            actions = document.createElement("div");
            actions.className = "header-actions";
            container.appendChild(actions);
        }

        actions.querySelectorAll('a[href="./cadastro.html"]').forEach(function (link) { link.remove(); });

        let search = actions.querySelector(".search-box");
        if (!search) {
            search = document.createElement("form");
            search.className = "search-box";
            search.id = "search-form";
            search.setAttribute("role", "search");
            const label = document.createElement("label");
            label.className = "visually-hidden";
            label.htmlFor = "search-query";
            label.textContent = "Buscar no cardápio";
            const input = document.createElement("input");
            input.type = "search";
            input.id = "search-query";
            input.name = "q";
            input.placeholder = "Buscar no cardápio";
            input.setAttribute("aria-label", "Buscar no cardápio");
            const submit = document.createElement("button");
            submit.type = "submit";
            submit.className = "search-submit";
            submit.setAttribute("aria-label", "Pesquisar");
            const searchIcon = document.createElement("span");
            searchIcon.className = "material-symbols-outlined";
            searchIcon.setAttribute("aria-hidden", "true");
            searchIcon.textContent = "search";
            submit.appendChild(searchIcon);
            search.append(label, input, submit);
        } else {
            search.id = "search-form";
            if (!search.querySelector('input[name="q"]')) {
                const input = document.createElement("input");
                input.type = "search";
                input.id = "search-query";
                input.name = "q";
                input.placeholder = "Buscar no cardápio";
                input.setAttribute("aria-label", "Buscar no cardápio");
                search.appendChild(input);
            }
        }
        actions.insertBefore(search, actions.firstChild);

        let mobileSearch = nav.querySelector(".mobile-search");
        if (!mobileSearch) {
            mobileSearch = document.createElement("form");
            mobileSearch.className = "search-box mobile-search";
            mobileSearch.setAttribute("role", "search");
            const label = document.createElement("label");
            label.className = "visually-hidden";
            label.htmlFor = "mobile-search-query";
            label.textContent = "Buscar no cardápio";
            const input = document.createElement("input");
            input.type = "search";
            input.id = "mobile-search-query";
            input.name = "q";
            input.placeholder = "Buscar no cardápio";
            input.setAttribute("aria-label", "Buscar no cardápio");
            const submit = document.createElement("button");
            submit.type = "submit";
            submit.className = "search-submit";
            submit.setAttribute("aria-label", "Pesquisar");
            const icon = document.createElement("span");
            icon.className = "material-symbols-outlined";
            icon.setAttribute("aria-hidden", "true");
            icon.textContent = "search";
            submit.appendChild(icon);
            mobileSearch.append(label, input, submit);
        }
        nav.insertBefore(mobileSearch, nav.firstChild);

        let login = actions.querySelector("#account-login") || actions.querySelector('a[href="./entrar.html"]');
        if (!login) {
            login = document.createElement("a");
            actions.appendChild(login);
        }
        login.id = "account-login";
        login.className = "header-account-control header-login";
        login.href = getLoginHref(getCurrentReturnTarget());
        login.setAttribute("aria-label", "Entrar");
        login.title = "Entrar";
        const personIcon = document.createElement("span");
        personIcon.className = "material-symbols-outlined";
        personIcon.setAttribute("aria-hidden", "true");
        personIcon.textContent = "person";
        login.replaceChildren(personIcon);

        let greeting = actions.querySelector("#user-greeting");
        if (!greeting) {
            greeting = document.createElement("span");
            greeting.id = "user-greeting";
            actions.appendChild(greeting);
        }
        greeting.className = "user-greeting header-account-control";
        greeting.hidden = true;

        let accountLink = actions.querySelector("#header-account");
        if (!accountLink) {
            accountLink = document.createElement("a");
            actions.appendChild(accountLink);
        }
        accountLink.id = "header-account";
        accountLink.className = "header-account-control header-account-link";
        accountLink.href = "./minha-conta.html";
        accountLink.textContent = "Minha conta";
        accountLink.hidden = true;

        let logout = actions.querySelector("#btn-logout");
        if (!logout) {
            logout = document.createElement("button");
            logout.type = "button";
            logout.id = "btn-logout";
            actions.appendChild(logout);
        }
        logout.type = "button";
        logout.className = "header-account-control header-logout";
        logout.textContent = "Sair";
        logout.hidden = true;

        let cart = actions.querySelector(".header-cart");
        if (!cart) {
            cart = document.createElement("a");
            cart.href = "./carrinho.html";
            cart.className = "header-cart";
            cart.setAttribute("aria-label", "Abrir carrinho");
            const cartIcon = document.createElement("span");
            cartIcon.className = "material-symbols-outlined";
            cartIcon.setAttribute("aria-hidden", "true");
            cartIcon.textContent = "shopping_cart";
            const cartLabel = document.createElement("span");
            cartLabel.textContent = "Carrinho";
            const count = document.createElement("span");
            count.className = "cart-count";
            count.id = "cart-count";
            count.setAttribute("aria-live", "polite");
            count.textContent = "0";
            cart.append(cartIcon, cartLabel, count);
        }
        cart.setAttribute("aria-label", "Abrir carrinho");
        if (!cart.querySelector(".material-symbols-outlined")) {
            const cartIcon = document.createElement("span");
            cartIcon.className = "material-symbols-outlined";
            cartIcon.setAttribute("aria-hidden", "true");
            cartIcon.textContent = "shopping_cart";
            cart.insertBefore(cartIcon, cart.firstChild);
        }
        if (!cart.querySelector(".cart-count")) {
            const count = document.createElement("span");
            count.className = "cart-count";
            count.id = "cart-count";
            count.setAttribute("aria-live", "polite");
            count.textContent = "0";
            cart.appendChild(count);
        }
        actions.insertBefore(login, cart);
        actions.insertBefore(greeting, cart);
        actions.insertBefore(accountLink, cart);
        actions.insertBefore(logout, cart);

        let theme = actions.querySelector("#btn-tema");
        if (!theme) {
            theme = document.createElement("button");
            theme.id = "btn-tema";
            theme.type = "button";
            theme.setAttribute("aria-pressed", "false");
            actions.appendChild(theme);
        }
        theme.classList.remove("btn-primary");
        theme.classList.add("theme-icon");
        theme.setAttribute("aria-label", "Ativar modo escuro");
        theme.title = "Ativar modo escuro";
        actions.appendChild(theme);

        let menuButton = actions.querySelector("#btn-menu");
        if (!menuButton) {
            menuButton = document.createElement("button");
            menuButton.type = "button";
            menuButton.id = "btn-menu";
            menuButton.className = "hamburguer";
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-controls", nav.id);
            menuButton.setAttribute("aria-label", "Abrir menu");
            menuButton.textContent = "☰";
            actions.appendChild(menuButton);
        }
        actions.appendChild(menuButton);

        const mobileLogin = document.createElement("a");
        mobileLogin.id = "nav-login";
        mobileLogin.className = "nav-link nav-link-mobile";
        mobileLogin.href = getLoginHref(getCurrentReturnTarget());
        mobileLogin.textContent = "Entrar";
        const mobileGreeting = document.createElement("span");
        mobileGreeting.id = "nav-greeting";
        mobileGreeting.className = "nav-link nav-link-mobile";
        mobileGreeting.hidden = true;
        const mobileAccount = document.createElement("a");
        mobileAccount.id = "nav-account";
        mobileAccount.className = "nav-link nav-link-mobile";
        mobileAccount.href = "./minha-conta.html";
        mobileAccount.textContent = "Minha conta";
        mobileAccount.hidden = true;
        const mobileLogout = document.createElement("a");
        mobileLogout.id = "nav-logout";
        mobileLogout.className = "nav-link nav-link-mobile";
        mobileLogout.href = "#";
        mobileLogout.textContent = "Sair";
        mobileLogout.hidden = true;
        nav.append(mobileLogin, mobileGreeting, mobileAccount, mobileLogout);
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
        const address = { id: editingId || "", isDefault: document.getElementById("address-default").checked };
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

    async function renderAddresses() {
        list.replaceChildren();
        let addresses;
        try {
            addresses = await getSavedAddresses();
        } catch (error) {
            console.error("Não foi possível carregar os endereços da conta.", error);
            showMessage(message, "Não foi possível carregar os endereços. Verifique a configuração do Supabase e tente novamente.", "erro");
            const failure = document.createElement("p");
            failure.className = "empty-addresses";
            failure.textContent = "Os endereços não puderam ser carregados.";
            list.appendChild(failure);
            return;
        }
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
                makeDefault.addEventListener("click", async function () {
                    try {
                        await setSavedAddressDefault(address.id, addresses);
                        showMessage(message, "Endereço definido como padrão.", "sucesso");
                        await renderAddresses();
                    } catch (error) {
                        console.error("Não foi possível atualizar o endereço padrão.", error);
                        showMessage(message, "Não foi possível atualizar o endereço padrão. Tente novamente.", "erro");
                    }
                });
                actions.appendChild(makeDefault);
            }
            card.append(heading, details, actions);
            list.appendChild(card);
        });
    }

    form.addEventListener("submit", async function (event) {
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
        if (submitButton) submitButton.disabled = true;
        try {
            const addresses = await getSavedAddresses();
            if (findAddressDuplicate(addresses, address, editingId)) {
                showMessage(message, "Este endereço já está salvo.", "erro");
                return;
            }
            await saveAddressRecord(address, addresses, editingId);
            showMessage(message, editingId ? "Endereço atualizado." : "Endereço salvo.", "sucesso");
            resetForm();
            await renderAddresses();
        } catch (error) {
            console.error("Não foi possível salvar o endereço.", error);
            showMessage(message, "Não foi possível salvar o endereço. Verifique a conexão e as permissões no Supabase.", "erro");
        } finally {
            if (submitButton) submitButton.disabled = false;
        }
    });

    if (cancelButton) cancelButton.addEventListener("click", resetForm);
    const deleteCancelButton = document.getElementById("address-delete-cancel");
    const deleteConfirmButton = document.getElementById("address-delete-confirm");
    if (deleteCancelButton) deleteCancelButton.addEventListener("click", function () {
        const dialog = document.getElementById("address-delete-dialog");
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
    });
    if (deleteConfirmButton) deleteConfirmButton.addEventListener("click", async function () {
        if (!deleteId) return;
        deleteConfirmButton.disabled = true;
        try {
            const addresses = await getSavedAddresses();
            await deleteSavedAddress(deleteId, addresses);
            showMessage(message, "Endereço excluído.", "sucesso");
            await renderAddresses();
        } catch (error) {
            console.error("Não foi possível excluir o endereço.", error);
            showMessage(message, "Não foi possível excluir o endereço. Tente novamente.", "erro");
        } finally {
            deleteConfirmButton.disabled = false;
            deleteId = null;
            const dialog = document.getElementById("address-delete-dialog");
            if (typeof dialog.close === "function") dialog.close();
            else dialog.removeAttribute("open");
        }
    });

    const postal = document.getElementById("address-postal");
    const postalStatus = document.getElementById("address-cep-status");
    let postalRequest = 0;
    if (postal) postal.addEventListener("input", function () {
        const digits = postal.value.replace(/\D/g, "").slice(0, 8);
        postal.value = digits.length > 5 ? digits.slice(0, 5) + "-" + digits.slice(5) : digits;
        if (digits.length !== 8) return;
        const requestId = ++postalRequest;
        if (postalStatus) postalStatus.textContent = "Consultando CEP…";
        fetch("https://viacep.com.br/ws/" + digits + "/json/")
            .then(function (response) {
                if (!response.ok) throw new Error("A consulta de CEP não respondeu corretamente.");
                return response.json();
            })
            .then(function (data) {
                if (requestId !== postalRequest) return;
                if (data.erro) {
                    if (postalStatus) postalStatus.textContent = "CEP não encontrado. Preencha o endereço manualmente.";
                    return;
                }
                const values = {
                    street: data.logradouro || "",
                    neighborhood: data.bairro || "",
                    city: data.localidade || "",
                    state: String(data.uf || "").toUpperCase()
                };
                Object.keys(values).forEach(function (field) {
                    const input = document.getElementById(fields[field]);
                    if (input && !input.value) input.value = values[field];
                });
                if (postalStatus) postalStatus.textContent = "Endereço localizado. Revise e edite os campos, se necessário.";
            })
            .catch(function (error) {
                if (requestId !== postalRequest) return;
                console.error("Não foi possível consultar o CEP.", error);
                if (postalStatus) postalStatus.textContent = "Consulta indisponível. Preencha o endereço manualmente.";
            });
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
            return renderAddresses();
        }).catch(function (error) {
            console.error("Não foi possível verificar a sessão para os endereços.", error);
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
        if (!status) return;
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
    function showAuthState(user) {
        currentAuthUser = user || null;
        currentAddressUserId = user ? user.id : null;
        const loginLink = document.getElementById("account-login");
        const mobileLoginLink = document.getElementById("nav-login");
        const greeting = document.getElementById("user-greeting");
        const accountLink = document.getElementById("header-account");
        const logoutButton = document.getElementById("btn-logout");
        const mobileGreeting = document.getElementById("nav-greeting");
        const mobileAccountLink = document.getElementById("nav-account");
        const mobileLogoutLink = document.getElementById("nav-logout");
        const authenticated = Boolean(user);
        const currentPage = window.location.pathname.split("/").pop();
        const loginPage = currentPage === "entrar.html";
        const metadata = user && user.user_metadata ? user.user_metadata : {};
        const fullName = metadata.nome || metadata.full_name || metadata.name || "";
        const firstName = fullName.trim().split(/\s+/)[0] || (user && user.email ? user.email.split("@")[0] : "");
        const greetingText = firstName ? "Olá, " + firstName + "!" : "";

        document.querySelectorAll('[data-auth-guest]').forEach(function (element) {
            element.hidden = authenticated;
        });
        document.querySelectorAll('[data-auth-user]').forEach(function (element) {
            element.hidden = !authenticated;
        });

        if (loginLink) {
            loginLink.hidden = authenticated || loginPage;
            loginLink.href = getLoginHref(getCurrentReturnTarget());
        }
        if (mobileLoginLink) {
            mobileLoginLink.hidden = authenticated || loginPage;
            mobileLoginLink.href = getLoginHref(getCurrentReturnTarget());
        }
        if (greeting) {
            greeting.textContent = greetingText;
            greeting.hidden = !authenticated;
        }
        if (mobileGreeting) {
            mobileGreeting.textContent = greetingText;
            mobileGreeting.hidden = !authenticated;
        }
        if (accountLink) accountLink.hidden = !authenticated;
        if (mobileAccountLink) mobileAccountLink.hidden = !authenticated;
        if (logoutButton) logoutButton.hidden = !authenticated;
        if (mobileLogoutLink) mobileLogoutLink.hidden = !authenticated;
        if (client && !authenticated && currentPage === "minha-conta.html") {
            const target = "minha-conta.html" + window.location.search + window.location.hash;
            window.setTimeout(function () {
                window.location.replace(getLoginHref(target));
            }, 0);
        }

        if (checkoutAddressRefresh) {
            window.setTimeout(function () {
                checkoutAddressRefresh(user).catch(function (error) {
                    console.error("Não foi possível atualizar os endereços do checkout.", error);
                    showMessage(
                        document.getElementById("checkout-message"),
                        "Não foi possível carregar seus endereços salvos. Você ainda pode preencher manualmente.",
                        "erro"
                    );
                });
            }, 0);
        }
    }

    if (!client) {
        showAuthState(null);
        document.querySelectorAll('[data-auth-guest]').forEach(function (element) { element.hidden = false; });
        document.querySelectorAll('[data-auth-user]').forEach(function (element) { element.hidden = true; });
        return;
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

function initializeAccountPage() {
    const root = document.getElementById("account-content");
    if (!root) return;

    const loading = document.getElementById("account-loading");
    const message = document.getElementById("account-message");
    const client = getSupabaseClient();
    const allowedTabs = ["perfil", "pedidos", "enderecos", "seguranca"];
    const requestedTab = new URLSearchParams(window.location.search).get("aba");
    const initialTab = allowedTabs.includes(requestedTab) ? requestedTab : "perfil";
    const tabLinks = Array.from(document.querySelectorAll("[data-account-tab]"));
    const panels = Array.from(document.querySelectorAll("[data-account-panel]"));
    const ordersList = document.getElementById("account-orders-list");
    const ordersEmpty = document.getElementById("account-orders-empty");
    const ordersDialog = document.getElementById("order-details-dialog");
    const ordersDialogContent = document.getElementById("order-details-content");
    const ordersDialogTitle = document.getElementById("order-details-title");
    const ordersDialogClose = document.getElementById("order-details-close");
    let activeUser = null;
    let ordersLoaded = false;

    if (!client) {
        if (loading) loading.textContent = "A autenticação está indisponível. Tente novamente mais tarde.";
        return;
    }

    function activateTab(tab, updateUrl) {
        const selected = allowedTabs.includes(tab) ? tab : "perfil";
        tabLinks.forEach(function (link) {
            const active = link.dataset.accountTab === selected;
            if (active) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
            link.setAttribute("aria-selected", String(active));
        });
        panels.forEach(function (panel) {
            panel.hidden = panel.dataset.accountPanel !== selected;
        });
        if (updateUrl) {
            const query = "?aba=" + encodeURIComponent(selected);
            window.history.replaceState({}, document.title, window.location.pathname + query);
        }
        if (selected === "pedidos" && !ordersLoaded) loadOrders();
    }

    function orderStatusLabel(status) {
        const labels = ["Enviado ao WhatsApp", "Confirmado", "Em preparo", "Saiu para entrega", "Entregue", "Cancelado"];
        if (labels.includes(status)) return status;
        const legacy = {
            pending: "Enviado ao WhatsApp",
            confirmed: "Confirmado",
            preparing: "Em preparo",
            out_for_delivery: "Saiu para entrega",
            delivered: "Entregue",
            cancelled: "Cancelado",
            canceled: "Cancelado"
        };
        return legacy[status] || "Status não reconhecido";
    }

    function orderItems(order) {
        return Array.isArray(order.items) ? order.items : [];
    }

    function getOrderAddressText(address) {
        if (typeof address === "string") return address;
        if (!address || typeof address !== "object") return "Endereço não informado.";
        const street = [address.street, address.number].filter(Boolean).join(", ");
        const city = [address.neighborhood, address.city].filter(Boolean).join(" — ");
        const region = [address.city, address.state].filter(Boolean).join("/");
        return [address.name, street, city, region, address.postal_code || address.postalCode, address.complement, address.reference]
            .filter(Boolean)
            .join(" · ") || "Endereço não informado.";
    }

    function appendOrderDetailsLine(container, label, value) {
        const line = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = label + ": ";
        line.appendChild(strong);
        line.appendChild(document.createTextNode(value || "Não informado"));
        container.appendChild(line);
    }

    function showOrderDetails(order) {
        if (!ordersDialog || !ordersDialogContent || !ordersDialogTitle) return;
        const code = order.public_code || String(order.id || "").slice(0, 8).toUpperCase();
        ordersDialogTitle.textContent = "Pedido " + code;
        ordersDialogContent.replaceChildren();

        const date = new Date(order.created_at);
        appendOrderDetailsLine(
            ordersDialogContent,
            "Data",
            Number.isNaN(date.getTime()) ? "Não informada" : new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(date)
        );
        appendOrderDetailsLine(ordersDialogContent, "Status", orderStatusLabel(order.status));
        appendOrderDetailsLine(ordersDialogContent, "Pagamento", order.payment_method || "");
        appendOrderDetailsLine(ordersDialogContent, "Endereço", getOrderAddressText(order.address));

        const itemsHeading = document.createElement("h3");
        itemsHeading.textContent = "Itens";
        ordersDialogContent.appendChild(itemsHeading);
        const items = orderItems(order);
        if (!items.length) {
            const empty = document.createElement("p");
            empty.textContent = "Os itens deste pedido não estão disponíveis.";
            ordersDialogContent.appendChild(empty);
        }
        items.forEach(function (item) {
            const itemLine = document.createElement("p");
            const name = item.name || item.product_name || item.product_id || "Produto";
            itemLine.textContent = (Number(item.quantity) || 0) + " × " + name;
            const itemCents = Number.isSafeInteger(item.total_cents)
                ? item.total_cents
                : (Number(item.unit_price_cents || item.price_cents) || 0) * (Number(item.quantity) || 0);
            if (itemCents >= 0) itemLine.textContent += " — " + formatPrice(itemCents / 100);
            ordersDialogContent.appendChild(itemLine);

            const notes = [];
            if (Array.isArray(item.addons) && item.addons.length) notes.push("Adicionais: " + item.addons.join(", "));
            if (Array.isArray(item.removed_ingredients) && item.removed_ingredients.length) notes.push("Sem: " + item.removed_ingredients.join(", "));
            if (item.drink) notes.push("Bebida: " + item.drink);
            if (item.observation) notes.push("Observação: " + item.observation);
            if (!notes.length && item.options) {
                if (Array.isArray(item.options.addons) && item.options.addons.length) {
                    notes.push("Adicionais: " + item.options.addons.map(function (id) {
                        const product = getProduct(id);
                        return product ? product.name : id;
                    }).join(", "));
                }
                if (item.options.notes) notes.push("Observação: " + item.options.notes);
            }
            if (notes.length) {
                const note = document.createElement("small");
                note.textContent = notes.join(" · ");
                ordersDialogContent.appendChild(note);
            }
        });
        appendOrderDetailsLine(ordersDialogContent, "Total", formatPrice((Number(order.total_cents) || 0) / 100));
        if (typeof ordersDialog.showModal === "function") ordersDialog.showModal();
        else ordersDialog.setAttribute("open", "");
    }

    function reorderOrder(order) {
        const items = orderItems(order);
        if (!items.length) {
            showMessage(message, "Os itens deste pedido não estão disponíveis para adicionar ao carrinho.", "erro");
            return;
        }
        if (!isOrderingOpen()) {
            showMessage(message, getClosedStoreMessage(new Date()), "erro");
            return;
        }
        const entries = items.map(function (item) {
            return {
                productId: item.product_id || item.id,
                quantity: Number(item.quantity),
                options: item.options || { addons: [], removedIngredients: [], notes: "", drinkId: "" }
            };
        });
        if (entries.some(function (item) {
            return !getProduct(item.productId) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99;
        })) {
            showMessage(message, "Um ou mais produtos não estão mais disponíveis para refazer este pedido.", "erro");
            return;
        }
        for (const entry of entries) {
            for (let count = 0; count < entry.quantity; count += 1) {
                if (!updateCart(entry.productId, "add", entry.options)) {
                    showMessage(message, "Não foi possível adicionar todos os itens ao carrinho.", "erro");
                    return;
                }
            }
        }
        showMessage(message, "Os itens foram adicionados ao carrinho. Seus itens anteriores foram mantidos.", "sucesso");
    }

    async function loadOrders() {
        if (!activeUser || !ordersList || ordersLoaded) return;
        ordersList.replaceChildren();
        try {
            const response = await client.from("orders")
                .select("id,public_code,created_at,items,total_cents,delivery_fee_cents,status,address,payment_method")
                .eq("user_id", activeUser.id)
                .order("created_at", { ascending: false });
            if (response.error) throw response.error;
            const orders = Array.isArray(response.data) ? response.data : [];
            ordersLoaded = true;
            ordersEmpty.hidden = orders.length > 0;
            ordersList.hidden = orders.length === 0;
            orders.forEach(function (order) {
                const card = document.createElement("article");
                card.className = "account-order-card";
                const heading = document.createElement("h3");
                heading.textContent = "Pedido " + (order.public_code || String(order.id || "").slice(0, 8).toUpperCase());
                const date = document.createElement("time");
                date.className = "account-order-date";
                const createdAt = new Date(order.created_at);
                if (!Number.isNaN(createdAt.getTime())) {
                    date.dateTime = createdAt.toISOString();
                    date.textContent = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(createdAt);
                } else {
                    date.textContent = "Data não informada";
                }
                const summary = document.createElement("p");
                summary.textContent = orderItems(order).map(function (item) {
                    return (Number(item.quantity) || 0) + " × " + (item.name || item.product_name || item.product_id || "Produto");
                }).join(" · ") || "Itens não disponíveis";
                const status = document.createElement("span");
                status.className = "account-order-status";
                status.textContent = orderStatusLabel(order.status);
                const total = document.createElement("strong");
                total.textContent = formatPrice((Number(order.total_cents) || 0) / 100);
                const actions = document.createElement("div");
                actions.className = "account-order-actions";
                const details = document.createElement("button");
                details.type = "button";
                details.className = "btn-hero-outline";
                details.textContent = "Ver detalhes";
                details.addEventListener("click", function () { showOrderDetails(order); });
                const reorder = document.createElement("button");
                reorder.type = "button";
                reorder.className = "btn-hero";
                reorder.textContent = "Pedir de novo";
                reorder.addEventListener("click", function () { reorderOrder(order); });
                actions.append(details, reorder);
                card.append(heading, date, summary, status, total, actions);
                ordersList.appendChild(card);
            });
        } catch (error) {
            console.error("Não foi possível carregar o histórico de pedidos.", error);
            ordersEmpty.hidden = true;
            ordersList.hidden = false;
            const failure = document.createElement("p");
            failure.className = "empty-addresses";
            failure.textContent = "O histórico não pôde ser carregado. Verifique a tabela orders e suas políticas RLS no Supabase.";
            ordersList.appendChild(failure);
        }
    }

    tabLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            activateTab(link.dataset.accountTab, true);
        });
    });

    if (ordersDialogClose) ordersDialogClose.addEventListener("click", function () {
        if (typeof ordersDialog.close === "function") ordersDialog.close();
        else ordersDialog.removeAttribute("open");
    });
    if (ordersDialog) ordersDialog.addEventListener("click", function (event) {
        if (event.target === ordersDialog) {
            if (typeof ordersDialog.close === "function") ordersDialog.close();
            else ordersDialog.removeAttribute("open");
        }
    });

    const profileForm = document.getElementById("account-profile-form");
    const profileName = document.getElementById("account-profile-name");
    const profileEmail = document.getElementById("account-profile-email");
    const profilePhone = document.getElementById("account-profile-phone");
    if (profileForm) profileForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (!profileForm.reportValidity()) return;
        const name = profileName.value.trim();
        const phone = profilePhone.value.trim();
        const digits = phone.replace(/\D/g, "");
        if (name.length < 3) {
            showMessage(message, "O nome deve ter pelo menos 3 caracteres.", "erro");
            profileName.focus();
            return;
        }
        if (digits.length < 10 || digits.length > 11) {
            showMessage(message, "Informe um telefone com DDD e 10 ou 11 dígitos.", "erro");
            profilePhone.focus();
            return;
        }
        const submit = profileForm.querySelector('button[type="submit"]');
        if (submit) submit.disabled = true;
        try {
            const metadata = Object.assign({}, activeUser.user_metadata || {}, { nome: name, telefone: phone });
            const response = await client.auth.updateUser({ data: metadata });
            if (response.error) throw response.error;
            if (!response.data || !response.data.user) throw new Error("O Supabase não retornou o usuário atualizado.");
            activeUser = response.data.user;
            currentAuthUser = activeUser;
            if (profileName) profileName.value = activeUser.user_metadata.nome || name;
            if (profilePhone) profilePhone.value = activeUser.user_metadata.telefone || phone;
            if (profileEmail) profileEmail.value = activeUser.email || "";
            const greeting = document.getElementById("user-greeting");
            const mobileGreeting = document.getElementById("nav-greeting");
            const greetingText = "Olá, " + name.split(/\s+/)[0] + "!";
            if (greeting) greeting.textContent = greetingText;
            if (mobileGreeting) mobileGreeting.textContent = greetingText;
            showMessage(message, "Perfil atualizado.", "sucesso");
        } catch (error) {
            console.error("Não foi possível atualizar o perfil.", error);
            showMessage(message, "Não foi possível atualizar o perfil. Tente novamente.", "erro");
        } finally {
            if (submit) submit.disabled = false;
        }
    });

    const passwordForm = document.getElementById("account-password-form");
    if (passwordForm) passwordForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (!passwordForm.reportValidity()) return;
        const password = document.getElementById("account-new-password").value;
        const confirmation = document.getElementById("account-confirm-password").value;
        if (password.length < 6) {
            showMessage(message, "A nova senha deve ter pelo menos 6 caracteres.", "erro");
            return;
        }
        if (password !== confirmation) {
            showMessage(message, "A confirmação da senha não corresponde.", "erro");
            return;
        }
        const submit = passwordForm.querySelector('button[type="submit"]');
        if (submit) submit.disabled = true;
        try {
            const response = await client.auth.updateUser({ password: password });
            if (response.error) throw response.error;
            passwordForm.reset();
            showMessage(message, "Senha atualizada com sucesso.", "sucesso");
        } catch (error) {
            console.error("Não foi possível atualizar a senha.", error);
            showMessage(message, showAuthError(error), "erro");
        } finally {
            if (submit) submit.disabled = false;
        }
    });

    (async function loadAccount() {
        try {
            const response = await client.auth.getSession();
            if (response.error) throw response.error;
            const session = response.data && response.data.session;
            if (!session) {
                const target = "minha-conta.html?aba=" + encodeURIComponent(initialTab);
                window.location.replace(getLoginHref(target));
                return;
            }
            activeUser = session.user;
            currentAuthUser = activeUser;
            currentAddressUserId = activeUser.id;
            if (profileName) profileName.value = activeUser.user_metadata.nome || activeUser.user_metadata.full_name || "";
            if (profileEmail) profileEmail.value = activeUser.email || "";
            if (profilePhone) profilePhone.value = activeUser.user_metadata.telefone || activeUser.phone || "";
            if (loading) loading.hidden = true;
            root.hidden = false;
            activateTab(initialTab, false);
        } catch (error) {
            console.error("Não foi possível abrir Minha conta.", error);
            if (loading) loading.textContent = "Não foi possível verificar sua sessão. Atualize a página ou tente novamente.";
        }
    }());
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
    ensureHeaderAccountControls();
    initializeTheme();
    initializeMenu();
    initializeMenuImageViewer();
    initializeSearch();
    initializeCatalogCategories();
    initializeLogin();
    initializeRegistration();
    initializeHomeAuth();
    initializeAccountPage();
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
