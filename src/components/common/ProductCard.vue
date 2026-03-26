<template>
  <div class="product-card" :class="{ 'has-rating': showRating }">
    <a href="#">
      <img :src="product.image" :alt="product.name" />
      <h3>{{ product.name }}</h3>
      <p v-if="product.desc" class="desc">{{ product.desc }}</p>
      <span v-if="showPrice" class="price">{{ product.price }}</span>
      <p v-if="showRating && product.rating" class="rating">{{ product.rating }}</p>
    </a>
  </div>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  },
  showPrice: {
    type: Boolean,
    default: true
  },
  showRating: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.product-card {
  background-color: #fff;
  text-align: center;
  padding: 20px 0;
  transition: all 0.3s;
  cursor: pointer;
  border-radius: 8px;
}
.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 40px -10px #ccc;
}
.product-card img {
  width: 200px;
  height: 200px;
  object-fit: cover;
}
.product-card h3 {
  font-weight: 400;
  margin: 10px 0;
  font-size: 18px;
  color: #000;
}
.product-card .desc {
  color: #bbb;
  font-size: 14px;
  margin: 10px 0;
}
.product-card .price {
  color: #f60;
  font-size: 16px;
  display: inline-block;
  margin: 10px 0;
}
.product-card .rating {
  color: #999;
  font-size: 12px;
  margin: 5px 0;
}
.product-card.has-rating .price {
  margin-bottom: 5px;
}
</style>