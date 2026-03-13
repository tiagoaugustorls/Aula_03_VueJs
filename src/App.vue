<template>
  <div class="container">
    <header class="header">
      <h1>🛒 E-commerce com Vue.js</h1>
      <p>Projeto com Options API + TypeScript</p>
    </header>

    <section>
      <h2>Produtos</h2>

      <div class="products-grid">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          @add-to-cart="addToCart"
        />
      </div>
    </section>

    <section class="cart-section">
      <h2>Resumo do Carrinho</h2>

      <div class="summary">
        <div class="summary-card">
          <span>Total de itens</span>
          <strong>{{ totalItems }}</strong>
        </div>

        <div class="summary-card">
          <span>Preço final</span>
          <strong>R$ {{ finalPrice }}</strong>
        </div>
      </div>

      <h3>Itens no carrinho</h3>

      <div v-if="cart.items.length > 0">
        <table>
          <thead>
            <tr>
              <th>Produto</th>
              <th>Categoria</th>
              <th>Quantidade</th>
              <th>Preço Unitário</th>
              <th>Total</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="item in cart.items" :key="item.product.id">
              <td>{{ item.product.name }}</td>
              <td>{{ item.product.category.title }}</td>
              <td>{{ item.quantity }}</td>
              <td>R$ {{ item.product.price.toFixed(2) }}</td>
              <td>R$ {{ (item.product.price * item.quantity).toFixed(2) }}</td>
              <td>
                <button class="btn-small" @click="removeOneFromCart(item.product.id)">
                  -1
                </button>
                <button class="btn-small danger" @click="removeAllFromCart(item.product.id)">
                  Excluir
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p v-else class="empty-cart">Carrinho vazio.</p>
    </section>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import ProductCard from "./components/ProductCard.vue";
import { Category } from "./models/Category";
import { Product } from "./models/Product";
import { Cart } from "./models/Cart";

type AppData = {
  products: Product[];
  cart: Cart;
};

export default defineComponent({
  name: "App",
  components: {
    ProductCard
  },
  data(): AppData {
    const electronics = new Category(1, "Eletrônicos");
    const books = new Category(2, "Livros");
    const accessories = new Category(3, "Acessórios");

    return {
      products: [
        new Product(1, "Notebook", 3500, electronics),
        new Product(2, "Mouse Gamer", 150, accessories),
        new Product(3, "Teclado Mecânico", 280, accessories),
        new Product(4, "Livro de Vue.js", 95, books),
        new Product(5, "Monitor 24\"", 899, electronics)
      ],
      cart: new Cart()
    };
  },
  computed: {
    totalItems(): number {
      return this.cart.getTotalItems();
    },
    finalPrice(): string {
      return this.cart.getFinalPrice().toFixed(2);
    }
  },
  methods: {
    addToCart(product: Product): void {
      this.cart.addItem(product);
    },
    removeOneFromCart(productId: number): void {
      this.cart.removeOne(productId);
    },
    removeAllFromCart(productId: number): void {
      this.cart.removeItem(productId);
    }
  }
});
</script>

<style scoped>
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px;
  font-family: Arial, Helvetica, sans-serif;
  color: #222;
}

.header {
  margin-bottom: 30px;
}

.header h1 {
  margin-bottom: 6px;
}

.products-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 20px 0 32px;
}

.cart-section {
  margin-top: 30px;
}

.summary {
  display: flex;
  gap: 16px;
  margin: 16px 0 24px;
  flex-wrap: wrap;
}

.summary-card {
  min-width: 180px;
  background: #f5f7fa;
  padding: 16px;
  border-radius: 10px;
  border: 1px solid #ddd;
}

.summary-card span {
  display: block;
  margin-bottom: 8px;
  color: #555;
}

.summary-card strong {
  font-size: 20px;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 12px;
}

th,
td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: center;
}

th {
  background-color: #f3f3f3;
}

.btn-small {
  margin: 2px;
  padding: 6px 10px;
  border: none;
  border-radius: 6px;
  background-color: #42b883;
  color: white;
  cursor: pointer;
}

.btn-small:hover {
  background-color: #36976d;
}

.danger {
  background-color: #d9534f;
}

.danger:hover {
  background-color: #b73d39;
}

.empty-cart {
  margin-top: 14px;
  color: #666;
}
</style>