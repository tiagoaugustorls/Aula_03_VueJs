<template>
  <div class="product-card">
    <h3>{{ product.name }}</h3>
    <p><strong>Categoria:</strong> {{ product.category.title }}</p>
    <p><strong>Preço:</strong> R$ {{ product.price.toFixed(2) }}</p>

    <button @click="$emit('add-to-cart', product)">
      Adicionar
    </button>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from "vue";
import { Product } from "../models/Product";

export default defineComponent({
  name: "ProductCard",
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true
    }
  },
  emits: ["add-to-cart"]
});
</script>

<style scoped>
.product-card {
  width: 220px;
  border: 1px solid #dcdcdc;
  border-radius: 10px;
  padding: 16px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.product-card h3 {
  margin-bottom: 10px;
  color: #222;
}

.product-card p {
  margin: 6px 0;
}

button {
  margin-top: 12px;
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  background-color: #42b883;
  color: white;
  cursor: pointer;
}

button:hover {
  background-color: #36976d;
}
</style>