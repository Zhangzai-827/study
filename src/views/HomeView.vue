<template>
  <div class="home">
    <HomeTool />
    <PageHeader />
    <BannerSection :slides="productsStore.bannerSlides" />
    <div class="page-body">
      <div class="page-body-banner"></div>

      <ProductSection title="新品上架" :products="productsStore.newArrivalProducts" showMore />
      <ProductSection title="为您推荐" :products="productsStore.recommendProducts" :showPrice="false" showRating />
      <HotProductsSection :products="productsStore.hotProducts" />
      <PhoneSection :phoneData="productsStore.phoneData" />
      <SmartLifeSection :items="productsStore.smartLifeItems" />
    </div>
    <PageFooter />
  </div>
</template>

<script setup>
import { useProductsStore } from '@/stores/products'
import HomeTool from '@/components/layout/HomeTool.vue'
import PageHeader from '@/components/layout/PageHeader.vue'
import BannerSection from '@/components/business/BannerSection.vue'
import ProductSection from '@/components/business/ProductSection.vue'
import HotProductsSection from '@/components/business/HotProductsSection.vue'
import PhoneSection from '@/components/business/PhoneSection.vue'
import SmartLifeSection from '@/components/business/SmartLifeSection.vue'
import PageFooter from '@/components/layout/PageFooter.vue'

const productsStore = useProductsStore()
</script>

<style scoped>
.home {
  width: 100%;
  background-color: #f0f0f0;
}

.page-body {
  width: 1200px;
  margin: 80px auto 0;
}

.page-body-banner {
  width: 100%;
  height: 120px;
  margin-bottom: 50px;
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/cffc127a4f2aeafbd15710702e335927.png?thumb=1&w=1226&h=120&f=webp&q=90');
  background-size: cover;
}
</style>