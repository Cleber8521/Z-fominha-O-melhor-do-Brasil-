# Zé Fominha — Sistema de Delivery

Site responsivo feito com HTML, CSS e JavaScript para apresentar o cardápio, filtrar produtos e manter um carrinho de demonstração no navegador.

## Páginas

- `index.html`: página inicial e produtos em destaque.
- `cardapio.html`: catálogo pesquisável e botões para adicionar produtos.
- `carrinho.html`: quantidades, remoção, personalizações e subtotal.
- `finalizar-compra.html`: endereço, consulta opcional de CEP, taxas configuradas e envio de mensagem para WhatsApp.
- `sobre.html`: informações e limites atuais do projeto.
- `privacidade.html`: informações sobre os dados tratados pelo protótipo.
- `404.html`: página de erro a configurar na hospedagem.
- `cadastro.html` e `entrar.html`: formulários de autenticação.
- `catalogo.html` e `produto.html`: atalhos compatíveis que levam ao cardápio.

## Configuração do restaurante

Edite somente `js/config.js` para preencher os dados reais antes de divulgar ou aceitar pedidos:

- `whatsappNumber`: DDD e número do estabelecimento, somente dígitos, sem `55` (ex.: formato `11999999999`, mas use o número verdadeiro).
- `phone`, `address`, `contactEmail` e `instagramUrl`: informações de contato reais.
- `openingHours.days`: dias da semana como números de `0` (domingo) a `6` (sábado); `opensAt` e `closesAt` usam `HH:MM`. O status fica como não configurado enquanto houver valores ausentes.
- `delivery.fixedFeeCents`: taxa fixa em centavos; alternativamente, preencha `neighborhoodFeesCents` com taxas por bairro.
- `delivery.serviceAreas`: bairros atendidos. Deixe vazio somente se ainda não estiver configurando restrição por área.
- `delivery.minimumOrderCents`: mínimo em centavos, ou `null` se não houver regra configurada.
- `productPricing.comboIncludedDrinkCents`: valor em centavos do refrigerante já incluído no preço do combo, necessário para calcular diferença de tamanho; fica pendente até confirmar a regra real.

Taxas, bairros, valor incluso no combo e pedido mínimo não foram inventados. Enquanto a taxa ou o WhatsApp estiverem pendentes, o checkout bloqueia a preparação da mensagem e explica o que falta. Horário configurado como fechado bloqueia o encaminhamento.

## Como executar

Abra `index.html` no navegador ou use uma extensão como Live Server no VS Code. Fonte e ícones externos dependem de conexão com a internet.

## Dados locais e serviços

- O carrinho, os pedidos preparados e a preferência de tema ficam no `localStorage` deste navegador. O histórico local contém itens, valores, pagamento, identificador e estado pendente, sem persistir endereço/telefone. O carrinho não é apagado ao abrir o WhatsApp.
- A mensagem do pedido é encaminhada para `https://wa.me/` com os campos digitados. O cliente ainda precisa revisar e enviar a mensagem; abrir o WhatsApp não significa que o restaurante a recebeu ou aceitou. O número deve ser preenchido em `js/config.js`. Não informe dados de cartão.
- Taxas, bairros atendidos, horário e mínimo dependem da configuração local acima. A consulta de CEP usa a API pública ViaCEP; se ela falhar, o endereço continua editável manualmente.
- Adicionais e observações podem ser escolhidos em lanches, combos e hot dogs; as imagens de categoria foram recortadas do cartaz original e são ilustrativas, não fotografias individualizadas de cada item.
- A autenticação usa Supabase configurado em `js/supabase-config.js`. A chave publicável pode ficar no cliente; não coloque chaves secretas ou senhas nesse arquivo.
- Cadastro e login bem-sucedidos levam à página inicial. A sessão persistente do Supabase permite que a home mostre o nome da pessoa conectada e ofereça a opção de sair. Se o cadastro exigir confirmação de e-mail, a home informa essa etapa.
- Senhas não são gravadas no `localStorage`.
- A validação no navegador pode ser alterada pelo visitante. Para operação comercial, autorização de pedidos, catálogo e preços confiáveis, histórico compartilhado, status e pagamentos precisam ser validados e processados em backend próprio. O site não processa pagamentos.
- A recuperação de senha usa o recurso de autenticação do Supabase e depende da configuração do projeto e do envio de e-mails.
- O endereço salvo é opcional e separado pela identidade Supabase no navegador atual. Limpar os dados do navegador o remove; ainda não há sincronização/remoção central de dados.
- O manifest e o favicon estão configurados, mas não há service worker nem garantia de instalação/offline. O arquivo `404.html` só será usado se a hospedagem estiver configurada para apontar erros 404 a ele.
- Os metadados Open Graph não incluem imagem/canonical com URL absoluto porque o domínio de produção ainda não foi fornecido.

## Organização

```text
.
├── Assets/                 imagens e ícones do projeto
│   └── products/           recortes representativos do cartaz original
├── js/
│   ├── script.js           navegação, tema, busca, carrinho e formulários
│   ├── config.js           dados do restaurante, atendimento e entrega
│   └── supabase-config.js  conexão publicável do Supabase
├── index.html
├── cardapio.html
├── carrinho.html
├── finalizar-compra.html
├── sobre.html
├── privacidade.html
├── 404.html
├── manifest.webmanifest
├── catalogo.html
├── produto.html
├── cadastro.html
├── entrar.html
└── style.css
```
