"use strict";

const restaurantConfig = {
    name: "Zé Fominha",

    // Somente dígitos, com DDD e sem o 55. Celular costuma ter 9 dígitos (ex.: 63 9XXXX-XXXX).
    whatsappNumber: "6340028922", // CONFIRMAR: 4002-8922 parece número de exemplo
    phone: "(63) 4002-8922",
    address: "Rua 1, 123 - Centro, Palmas - TO", // CONFIRMAR: parece endereço de exemplo
    contactEmail: "Zefominha@gmail.com",
    pixKey: "",
    instagramUrl: "https://www.instagram.com/zefominha",

    openingHours: {
        // 0 = domingo, 1 = segunda ... 6 = sábado
        days: [0, 1, 2, 3, 4, 5, 6], // CONFIRMAR: tire os dias em que não abre
        opensAt: "07:00",
        closesAt: "04:00"
    },

    productPricing: {
        // Valor (em centavos) do refrigerante já incluso no combo.
        // 600 = refrigerante lata (R$ 6,00) do cardápio. CONFIRMAR.
        comboIncludedDrinkCents: 600
    },

    delivery: {
        fixedFeeCents: 500,           // R$ 5,00 de exemplo. CONFIRMAR
        neighborhoodFeesCents: {},    // ex.: { "Centro": 400, "Plano Diretor Sul": 600 }
        serviceAreas: [],             // vazio = atende qualquer bairro
        minimumOrderCents: 1500       // R$ 15,00 de exemplo. Use null se não houver mínimo
    }
};