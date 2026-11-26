# Zé Fominha — Sistema de Delivery

Site responsivo feito com HTML, CSS e JavaScript para apresentar o cardápio, filtrar produtos e manter um carrinho de demonstração no navegador.

## Páginas

- `index.html`: página inicial e produtos em destaque.
- `cardapio.html`: catálogo pesquisável e botões para adicionar produtos.
- `carrinho.html`: quantidades, remoção de itens e total local.
- `sobre.html`: informações e limites atuais do projeto.
- `cadastro.html` e `entrar.html`: formulários de autenticação.
- `catalogo.html` e `produto.html`: atalhos compatíveis que levam ao cardápio.

## Como executar

Abra `index.html` no navegador ou use uma extensão como Live Server no VS Code. Fonte e ícones externos dependem de conexão com a internet.

## Dados locais e serviços

- O carrinho e a preferência de tema ficam no `localStorage` deste navegador.
- A autenticação usa Supabase configurado em `js/supabase-config.js`. A chave publicável pode ficar no cliente; não coloque chaves secretas ou senhas nesse arquivo.
- Senhas não são gravadas no `localStorage`.
- O cardápio e o total são demonstrações locais. O site não envia pedidos, calcula frete, recebe pagamentos nem confirma compras. Isso exige backend e integração com serviços próprios.
- A recuperação de senha usa o recurso de autenticação do Supabase e depende da configuração do projeto e do envio de e-mails.

## Organização

```text
.
├── Assets/                 imagens e ícones do projeto
├── js/
│   ├── script.js           navegação, tema, busca, carrinho e formulários
│   └── supabase-config.js  conexão publicável do Supabase
├── index.html
├── cardapio.html
├── carrinho.html
├── sobre.html
├── catalogo.html
├── produto.html
├── cadastro.html
├── entrar.html
└── style.css
```
