
# 🛒 E-commerce em TypeScript

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Status](https://img.shields.io/badge/status-Projeto_Acadêmico-orange)

Projeto desenvolvido como atividade prática para aplicar conceitos de **Programação Orientada a Objetos (POO)** e **Tipagem Avançada em TypeScript** na construção de um sistema simples de **e-commerce**.

O projeto implementa **categorias, produtos, usuários e carrinho de compras**, utilizando **interfaces, enums e High-Order Functions**.

## 📚 Objetivos da atividade

- Aplicar POO em TypeScript
- Utilizar interfaces para tipagem forte
- Implementar roles de usuários com Enum
- Criar lógica de carrinho de compras
- Utilizar High-Order Functions (`some` e `reduce`)
- Garantir código sem uso de `any`

## 🏗 Estrutura do projeto

```text
src/
├── interfaces/
│   ├── Category.ts
│   ├── Product.ts
│   └── CartItem.ts
├── enums/
│   └── UserRole.ts
├── models/
│   ├── Category.ts
│   ├── Product.ts
│   ├── User.ts
│   └── Cart.ts
└── main.ts
```

## 🧠 Conceitos Aplicados

✔ Interfaces
✔ Classes
✔ Enum
✔ Encapsulamento
✔ Tipagem Forte
✔ Programação Orientada a Objetos

### High-Order Functions

O projeto utiliza funções de ordem superior para tornar o código mais declarativo:

 Função | Utilização 
 :------: | :------: 
 .some()  |Verifica se o produto já existe no carrinho
 .reduce()|Calcula total de itens
 .reduce()|Calcula valor final da compra

## 👤 Modelos do Sistema
### Category

Representa uma categoria de produtos.
~~~typescript
id: number
name: string
~~~

### Product

Representa um produto da loja.
~~~typescript
id: number
name: string
price: number
category: Category
~~~
### User

Usuário do sistema com controle de papel (role).
~~~typescript
id: number
username: string
email: string
role: ADMIN | CUSTOMER
~~~
### Cart

Responsável por gerenciar os itens da compra.

### Métodos implementados
Método   | Função
:---------: | :------:
addItem() | Adiciona produtos ao carrinho
getTotalItems() | Retorna quantidade total de itens
getFinalPrice() |Retorna o valor total da compra


## ⚙️ Como Executar o Projeto
### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/seu-usuario/atividade-ecommerce-typescript.git
```
### 2️⃣ Entrar na pasta
```bash
cd atividade-ecommerce-typescript
```
### 3️⃣ Instalar dependências
```bash
npm install
```
### 4️⃣ Rodar em modo desenvolvimento
```bash
npm run dev
```
### 5️⃣ Ou compilar e executar
```bash
npm run build
npm start
```

## 📊 Exemplo de Execução
```
Usuários:
User { ... }

Itens no carrinho:
[
  { product: 'Notebook', quantity: 1 },
  { product: 'Mouse Gamer', quantity: 3 },
  { product: 'Livro', quantity: 3 }
]

Total de itens: 7
Preço final: R$ 4040
```
## ✅ Critérios da Atividade Atendidos
✔ Tipagem completa sem uso de any
✔ Controle de roles com Enum
✔ Produtos repetidos acumulam quantidade
✔ Uso de .some() no método addItem()
✔ Uso de .reduce() nos cálculos do carrinho
## 🚀 Tecnologias Utilizadas
- TypeScript
- Node.js
- JavaScript ES6+
## 👨‍💻 Autor
Tiago Augusto Rodrigues Lima de Souza

Projeto acadêmico desenvolvido para estudo de TypeScript, POO e boas práticas de organização de código.