# Zé Fominha — Sistema de Delivery

Site responsivo feito com HTML, CSS e JavaScript para apresentar o cardápio, filtrar produtos e manter um carrinho no navegador.

## Páginas

- `index.html`: página inicial e produtos em destaque.
- `cardapio.html`: catálogo pesquisável e botões para adicionar produtos.
- `carrinho.html`: quantidades, remoção, personalizações e subtotal.
- `finalizar-compra.html`: endereço, consulta opcional de CEP, taxas configuradas e envio de mensagem para WhatsApp.
- `sobre.html`: informações e limites atuais do site.
- `minha-conta.html`: perfil, segurança, histórico de pedidos e endereços salvos.
- `meus-enderecos.html`: atalho para a aba de endereços em Minha conta.
- `privacidade.html`: informações sobre os dados tratados pelo site.
- `404.html`: página de erro a configurar na hospedagem.
- `cadastro.html` e `entrar.html`: formulários de autenticação.
- `catalogo.html` e `produto.html`: atalhos compatíveis que levam ao cardápio.

## Configuração do restaurante

Edite somente `js/config.js` para preencher os dados reais antes de divulgar ou aceitar pedidos:

- `whatsappNumber`: DDD e número do estabelecimento, somente dígitos, sem `55` (ex.: formato `11999999999`, mas use o número verdadeiro).
- `pixKey`: chave Pix real, quando definida. Deixe vazia até que o estabelecimento confirme a chave. A opção Pix só fica utilizável após a configuração.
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

- O carrinho e a preferência de tema ficam no `localStorage` deste navegador. Login, cadastro e logout não apagam o carrinho.
- Endereços de usuários autenticados e pedidos ficam no Supabase, protegidos pelas policies RLS de `SUPABASE.sql`. Endereços antigos por usuário são migrados do `localStorage` quando não há endereços no Supabase. Endereços de visitantes continuam locais e não sincronizam entre dispositivos.
- A mensagem do pedido é aberta em `https://wa.me/` com os campos digitados. Para usuários autenticados, o site também tenta gravar o pedido no Supabase; se essa gravação falhar, o link do WhatsApp continua disponível. O cliente ainda precisa revisar e enviar a mensagem; abrir o WhatsApp não significa que o restaurante a recebeu ou aceitou. O número deve ser preenchido em `js/config.js`. Não informe dados de cartão.
- Taxas, bairros atendidos, horário e mínimo dependem da configuração local acima. A consulta de CEP usa a API pública ViaCEP; se ela falhar, o endereço continua editável manualmente.
- Adicionais e observações podem ser escolhidos em lanches, combos e hot dogs; as imagens de categoria foram recortadas do cartaz original e são ilustrativas, não fotografias individualizadas de cada item.
- A autenticação usa Supabase configurado em `js/supabase-config.js`. A chave publicável pode ficar no cliente; não coloque chaves secretas ou senhas nesse arquivo.
- A sessão persistente do Supabase mantém o cabeçalho atualizado em todas as páginas. Login e cadastro retornam ao fluxo solicitado quando a confirmação de e-mail não é exigida; com confirmação, a home informa essa etapa. `meus-enderecos.html` redireciona à aba de endereços em Minha conta.
- Senhas não são gravadas no `localStorage`.
- A tabela `orders` registra valores enviados pelo navegador, que podem ser alterados pelo visitante. Para confiar em preço, taxa ou total, valide e calcule esses valores em uma Edge Function/backend. O site não processa pagamentos. O cliente só pode inserir pedidos com status inicial `Enviado ao WhatsApp`; mudanças posteriores de status são feitas pelo restaurante no Supabase.
- A recuperação de senha usa o recurso de autenticação do Supabase e depende da configuração do projeto e do envio de e-mails.
- O perfil usa metadados do usuário no Supabase; telefone também pode aparecer no perfil, endereço e pedido. Os pedidos exibem apenas estados registrados e não oferecem rastreamento. O restaurante precisa atualizar manualmente qualquer status posterior no painel do Supabase.
- O projeto não oferece PWA/offline: não há manifest nem service worker ativos. O arquivo `404.html` só será usado se a hospedagem estiver configurada para apontar erros 404 a ele.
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
├── catalogo.html
├── produto.html
├── cadastro.html
├── entrar.html
├── minha-conta.html
└── style.css
```

## Supabase seguro

O arquivo `SUPABASE.sql` contém a estrutura recomendada de produtos, endereços, pedidos e itens. Ele define RLS para permitir que cada usuário autenticado leia somente seus próprios dados e que o catálogo disponível seja público. A função `create_order` recalcula os itens usando `price_cents` do banco, mas o checkout atual registra diretamente os valores do navegador; não trate esses valores como confiáveis sem uma Edge Function/backend.

Etapas manualmente no painel do Supabase:

1. Crie o projeto e execute `SUPABASE.sql` no SQL Editor. O script inclui as colunas `items` e `delivery_fee_cents` e a policy de inserção de pedidos próprios.
2. Confirme que a autenticação por e-mail está habilitada e configure o provedor, confirmação e URL de redirecionamento.
3. Cadastre os produtos reais na tabela `products`, incluindo `price_cents`, categoria e `available`.
4. No primeiro carregamento, mantenha a chave publicável e a URL em `js/supabase-config.js`; nunca coloque `service_role` ou secret keys no frontend.
5. Configure entrega e estoque comercial em `js/config.js` somente após confirmar os dados reais.

O histórico registra o estado “Enviado ao WhatsApp”; “Confirmado”, “Em preparo”, “Saiu para entrega”, “Entregue” e “Cancelado” só devem ser atualizados pelo restaurante no painel. O frontend não confirma pedidos nem recalcula preços no servidor.
