<template>
  <div class="product-section">
    <SectionHeader :title="title" :showMore="showMore" @more="$emit('more')">
      <template v-if="$slots.extra" #extra>
        <slot name="extra"></slot>
      </template>
    </SectionHeader>
    <div class="product-list">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        :showPrice="showPrice"
        :showRating="showRating"
      />
    </div>
  </div>
</template>

<script setup>
import SectionHeader from '@/components/common/SectionHeader.vue'
import ProductCard from '@/components/common/ProductCard.vue'

defineProps({
  title: String,
  products: Array,
  showMore: Boolean,
  showPrice: { type: Boolean, default: true },
  showRating: Boolean
})
defineEmits(['more'])
</script>

<style scoped>
.product-section {
  margin-bottom: 50px;
}
.product-list {
  display: flex;
  gap: 16px;
  padding-top: 30px;
  flex-wrap: wrap;
}
.product-list > * {
  flex: 1;
  min-width: 0;
}
</style>