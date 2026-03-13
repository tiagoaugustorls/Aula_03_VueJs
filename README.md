
# 🛒 E-commerce com TypeScript + Vue.js

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Vue.js](https://img.shields.io/badge/Vue-3.x-42b883)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Status](https://img.shields.io/badge/status-Projeto_Acadêmico-orange)

Projeto desenvolvido como atividade prática para aplicar conceitos de **Programação Orientada a Objetos (POO)**, **Tipagem Avançada em TypeScript** e **Componentização com Vue.js** na construção de um sistema simples de **e-commerce**.

Inicialmente o projeto foi desenvolvido apenas com **TypeScript**, implementando as regras de negócio.  
Na etapa seguinte, a lógica foi integrada ao **Vue.js**, permitindo interação no navegador com interface dinâmica.

---

## 📚 Objetivos da Atividade

- Aplicar **POO em TypeScript**
- Utilizar **interfaces e classes com tipagem forte**
- Criar **models reutilizáveis**
- Implementar lógica de **carrinho de compras**
- Utilizar **High-Order Functions** (`some` e `reduce`)
- Criar **componentes Vue reutilizáveis**
- Integrar lógica de negócio com interface web

---

## 🏗 Estrutura do Projeto

```text
src/
├── components/
│   └── ProductCard.vue
│
├── models/
│   ├── Category.ts
│   ├── Product.ts
│   ├── CartItem.ts
│   └── Cart.ts
│
├── App.vue
└── main.ts
```

---

## 🧠 Conceitos Aplicados

✔ Interfaces  
✔ Classes  
✔ Encapsulamento  
✔ Tipagem Forte  
✔ Programação Orientada a Objetos  
✔ Componentização com Vue  
✔ Reatividade do Vue.js  

---

## 🔄 High-Order Functions Utilizadas

| Função | Utilização |
|------|------|
| `.some()` | Verifica se o produto já existe no carrinho |
| `.reduce()` | Calcula o total de itens |
| `.reduce()` | Calcula o valor final da compra |

---

# 👤 Models do Sistema

## Category
Representa uma categoria de produtos.

```ts
id: number
title: string
```

---

## Product
Representa um produto da loja.

```ts
id: number
name: string
price: number
category: Category
```

---

## CartItem
Interface responsável por relacionar um produto à quantidade.

```ts
product: Product
quantity: number
```

---

## Cart
Responsável por gerenciar os itens do carrinho.

### Métodos implementados

| Método | Função |
|------|------|
| `addItem()` | Adiciona produtos ao carrinho |
| `removeOne()` | Remove uma unidade do produto |
| `removeItem()` | Remove o item completamente |
| `getTotalItems()` | Retorna a quantidade total de itens |
| `getFinalPrice()` | Calcula o valor total da compra |

---

## 🖼 Interface com Vue.js

A interface foi construída utilizando **Vue.js 3 com Options API**.

### Funcionalidades da Interface

- Listagem de produtos com `v-for`
- Componente reutilizável `ProductCard.vue`
- Botão para adicionar produtos ao carrinho
- Atualização dinâmica do carrinho
- Cálculo automático de:

✔ Total de itens  
✔ Preço final da compra  

Também foi implementada uma **tabela detalhada do carrinho**, exibindo:

- Nome do produto
- Categoria
- Quantidade
- Preço unitário
- Valor total do item

---

# ⚙️ Como Executar o Projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
```

### 2️⃣ Entrar na pasta

```bash
cd NOME-DO-REPOSITORIO
```

### 3️⃣ Instalar dependências

```bash
npm install
```

### 4️⃣ Executar o projeto

```bash
npm run dev
```

O projeto será iniciado em:

```
http://localhost:5173
```

---

## 📊 Exemplo de Funcionamento

```
Produtos exibidos na tela
↓
Usuário adiciona itens ao carrinho
↓
Carrinho atualiza automaticamente
↓
Total de itens e preço final são recalculados
```

---

## ✅ Critérios da Atividade Atendidos

✔ Uso de **Options API**  
✔ Tipagem com **TypeScript sem any**  
✔ **Componentização** com `ProductCard.vue`  
✔ Atualização dinâmica do carrinho  
✔ Separação entre **interface e lógica de negócio**  
✔ Estrutura organizada em **models e components**

---

## 🚀 Tecnologias Utilizadas

- **Vue.js 3**
- **TypeScript**
- **Vite**
- **Node.js**

---

## 👨‍💻 Autor

**Tiago Augusto Rodrigues Lima de Souza**

Projeto acadêmico desenvolvido para estudo de **TypeScript, Vue.js, POO e boas práticas de arquitetura de código.**

---

## 💡 Observação

Este projeto foi desenvolvido em duas etapas:

1️⃣ Implementação da lógica de negócio com **TypeScript**  
2️⃣ Integração com **Vue.js** para construção da interface interativa.