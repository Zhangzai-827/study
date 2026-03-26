<template>
  <div class="phone-section">
    <SectionHeader title="手机" :showMore="true" @more="$emit('more')">
      <template #extra>
        <ul class="category-tabs">
          <li v-for="(cat, idx) in phoneData.categories" :key="idx">
            <a href="#" :class="{ active: idx === 0 }">{{ cat }}</a>
          </li>
        </ul>
      </template>
    </SectionHeader>
    <div class="phone-body">
      <div class="phone-banner">
        <a href="#"><img :src="phoneData.bannerImage" alt="banner" /></a>
      </div>
      <div class="phone-products">
        <ProductCard
          v-for="product in phoneData.products"
          :key="product.id"
          :product="product"
          :showPrice="true"
          :showRating="false"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import SectionHeader from '@/components/common/SectionHeader.vue'
import ProductCard from '@/components/common/ProductCard.vue'

defineProps({
  phoneData: Object
})
defineEmits(['more'])
</script>

<style scoped>
.phone-section {
  margin-bottom: 80px;
}
.category-tabs {
  display: flex;
  gap: 20px;
  margin-right: 20px;
}
.category-tabs li a {
  color: #111;
  padding: 0 10px;
  font-size: 16px;
  text-decoration: none;
}
.category-tabs li a.active {
  background-color: #f60;
  color: #eee;
  border-radius: 4px;
}
.category-tabs li:not(:first-child) a:hover {
  color: #f60;
}
.phone-body {
  display: flex;
  gap: 18px;
  margin-top: 30px;
}
.phone-banner {
  width: 234px;
  transition: all 0.5s;
}
.phone-banner:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 40px -10px #ccc;
}
.phone-banner img {
  width: 100%;
  height: 100%;
}
.phone-products {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.phone-products > * {
  width: calc(25% - 12px);
}
</style>