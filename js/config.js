"use strict";

const restaurantConfig = {
    name: "Zé Fominha",

    // Somente dígitos, com DDD e sem o prefixo 55.
    whatsappNumber: "63999999999",
    phone: "(63) 99999-9999",
    address: "Rua Exemplo, 123, Centro, Formoso do Araguaia - TO",
    contactEmail: "contato@exemplo.com",
    pixKey: "chave-pix-exemplo",
    instagramUrl: "https://www.instagram.com/ze.fominha",

    openingHours: {
        // 0 = domingo, 1 = segunda ... 6 = sábado
        days: [0, 1, 2, 3, 4, 5, 6],
        opensAt: "04:00",
        closesAt: "23:00"
    },

    productPricing: {
        // Valor em centavos.
        comboIncludedDrinkCents: 500
    },

    delivery: {
        // Valores em centavos.
        fixedFeeCents: 400,
        neighborhoodFeesCents: {
            "Centro": 400,
            "Setor Aeroporto": 500,
            "Setor Sul": 600
        },

        serviceAreas: [
            "Centro",
            "Setor Aeroporto",
            "Setor Sul"
        ],

        minimumOrderCents: 1500,
        estimatedTimeMinutes: 40
    },

    promotions: [
        {
            title: "Frete grátis",
            description: "Frete grátis em pedidos acima de R$ 40,00",
            minimumOrderCents: 4000,
            type: "freeDelivery"
        }
    ],

    badges: {
        // Exemplos de selos por produto.
        "x-tudo": ["Mais pedido"],
        "combo-fominha": ["Combo"],
        "x-bacon": ["Recomendado"]
    }
};