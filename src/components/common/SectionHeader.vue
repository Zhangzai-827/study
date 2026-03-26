<template>
  <div class="section-header">
    <h2>{{ title }}</h2>
    <div class="header-right">
      <slot name="extra"></slot>
      <span v-if="showMore" class="more" @click="$emit('more')">
        查看更多
        <i class="iconfont icon-arrow-right-bold"></i>
      </span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  showMore: Boolean
})
defineEmits(['more'])
</script>

<style scoped>
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 36px;
  font-size: 25px;
  line-height: 36px;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}
.more {
  font-size: 14px;
  color: #aaa;
  cursor: pointer;
}
.more:hover {
  color: #f60;
}
</style>