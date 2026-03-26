<template>
  <div class="hot-products">
    <SectionHeader title="热门产品" :showMore="false">
      <template #extra>
        <span class="iconfont icon-arrow-left-bold" @click="prev"></span>
        <span class="iconfont icon-arrow-right-bold" @click="next"></span>
      </template>
    </SectionHeader>
    <div class="product-list">
      <div v-for="product in products" :key="product.id" class="hot-item" :style="{ backgroundImage: `url(${product.image})` }"></div>
    </div>
  </div>
</template>

<script setup>
import SectionHeader from '@/components/common/SectionHeader.vue'

defineProps({
  products: Array
})
const emit = defineEmits(['prev', 'next'])
const prev = () => emit('prev')
const next = () => emit('next')
</script>

<style scoped>
.hot-products {
  margin-bottom: 50px;
}
.iconfont{
  cursor: pointer;
}
.iconfont:hover{
  color: #f60;
}
.product-list {
  display: flex;
  gap: 16px;
  padding-top: 30px;
}
.hot-item {
  flex: 1;
  height: 300px;
  background-size: cover;
  background-position: center;
  cursor: pointer;
  transition: all 0.3s;
}
.hot-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 40px -10px #ccc;
}
</style>