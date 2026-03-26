<template>
  <div class="smart-life">
    <SectionHeader title="智慧生活" :showMore="true" @more="$emit('more')" />
    <div class="items-list">
      <div v-for="item in items" :key="item.id" class="smart-item">
        <a href="#">
          <div class="img-wrapper"><img :src="item.image" alt="" /></div>
        </a>
        <div class="info">
          <span><span class="iconfont icon-aixin"></span> {{ item.likes }}</span>
          <span><span class="iconfont icon-browse"></span> {{ item.views }}</span>
          <span><span class="iconfont icon-pinglun"></span> {{ item.comments }}</span>
        </div>
        <div class="buy-btn">前往购买</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import SectionHeader from '@/components/common/SectionHeader.vue'

defineProps({
  items: Array
})
defineEmits(['more'])
</script>

<style scoped>
.smart-life {
  margin-bottom: 80px;
}
.items-list {
  display: flex;
  gap: 15px;
  padding-top: 30px;
}
.smart-item {
  flex: 1;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  transition: all 0.3s;
}
.smart-item .img-wrapper {
  height: 250px;
  overflow: hidden;
}
.smart-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}
.smart-item:hover img {
  transform: scale(1.05);
}
.smart-item .info {
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.smart-item .info span {
  font-size: 14px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 4px;
}
.smart-item .buy-btn {
  position: absolute;
  bottom: 60px;
  right: 20px;
  color: #fff;
  font-size: 14px;
  background-color: #f60;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
}

</style>