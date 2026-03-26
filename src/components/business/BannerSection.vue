<template>
  <div class="banner">
    <div class="banner-left">
      <ul class="category-list">
        <li v-for="(cat, idx) in categories" :key="idx">
          {{ cat }}<span class="iconfont icon-arrow-right"></span>
        </li>
      </ul>
    </div>
    <div class="banner-right">
      <span class="iconfont icon-arrow-left-bold" @click="prevSlide"></span>
      <span class="iconfont icon-arrow-right-bold" @click="nextSlide"></span>
      
      <!-- 轮播图片容器 -->
      <ul class="slideshow" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
        <li v-for="slide in slides" :key="slide.id" :style="{ backgroundImage: `url(${slide.image})` }"></li>
      </ul>
      
      <!-- 导航小点 -->
      <ul class="paging">
        <li 
          v-for="(slide, idx) in slides" 
          :key="idx"
          :class="{ active: currentIndex === idx }"
          @click="goToSlide(idx)"
        ></li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  slides: {
    type: Array,
    required: true
  }
})

const categories = ['手机', '电视', '笔记本', '平板', '穿戴', '耳机', '生活', '智能', '路由器', '电源']

const currentIndex = ref(0)
let autoPlayTimer = null

const goToSlide = (index) => {
  currentIndex.value = index
  resetAutoPlay()
}

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % props.slides.length
  resetAutoPlay()
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + props.slides.length) % props.slides.length
  resetAutoPlay()
}

const resetAutoPlay = () => {
  if (autoPlayTimer) {
    clearInterval(autoPlayTimer)
  }
  autoPlayTimer = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % props.slides.length
  }, 3000)
}

onMounted(() => {
  resetAutoPlay()
})

onBeforeUnmount(() => {
  if (autoPlayTimer) {
    clearInterval(autoPlayTimer)
  }
})
</script>

<style scoped>
.banner {
  width: 1200px;
  height: 500px;
  margin: 0 auto;
  display: flex;
}

.banner-left {
  width: 20%;
  background-color: #666;
}

.category-list {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.banner-left li {
  position: relative;
  height: 10%;
  line-height: 50px;
  color: #eee;
  text-indent: 2em;
  background-color: #666;
  cursor: pointer;
}

.banner-left li:hover {
  background-color: #f60;
}

.banner-left li > span {
  position: absolute;
  top: 0;
  right: 10%;
}

.banner-right {
  flex: 1;
  position: relative;
  overflow: hidden;
}

.banner-right > .slideshow {
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.5s ease-in-out;
}

.banner-right > .slideshow > li {
  flex-shrink: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: 50% 50%;
  cursor: pointer;
}

.banner-right > .paging {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  z-index: 10;
}

.banner-right > .paging > li {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.3s ease;
}

.banner-right > .paging > li:hover {
  background-color: rgba(255, 255, 255, 0.8);
  box-shadow: 0 0 8px 3px #f60;
  transform: scale(1.2);
}

.banner-right > .paging > li.active {
  background-color: #f60;
  width: 24px;
  border-radius: 5px;
}

.banner-right > span {
  position: absolute;
  z-index: 5;
  width: 50px;
  height: 100px;
  line-height: 100px;
  font-size: 50px;
  font-weight: 100;
  color: #aaa;
  cursor: pointer;
  transition: all 0.3s ease;
  top: 50%;
  transform: translateY(-50%);
}

.banner-right > span:hover {
  background-color: rgba(200, 200, 200, 0.3);
  color: #eee;
}

.banner-right > .icon-arrow-left-bold {
  left: 0;
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
}

.banner-right > .icon-arrow-right-bold {
  right: 0;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;
}
</style>