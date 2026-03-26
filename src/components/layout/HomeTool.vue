<template>
  <div class="home-tool">
    <div class="personal">
      <a href="/auth?tab=login">
        <span class="iconfont icon-xiaoren1"></span>
        <span>个人中心</span>
      </a>
    </div>
    <div class="trolley">
      <a href="#">
        <span class="iconfont icon-gouwuche"></span>
        <span>购物车</span>
      </a>
    </div>
    <div class="re-top">
      <a href="#" @click.prevent="scrollToTop">
        <span class="iconfont icon-fanhuidingbu"></span>
        <span>返回顶部</span>
      </a>
    </div>
  </div>
</template>

<script setup>
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}
</script>

<style scoped>
.home-tool {
  position: fixed;
  bottom: 5%;
  right: 1%;
  overflow: hidden;
  z-index: 100;
}

.home-tool > div {
  position: relative;
  width: 100px;
  height: 100px;
  background-color: #fff;
  border: 1px #eee solid;
}

.home-tool > div:first-child {
  border-bottom: none;
}

.home-tool > div:last-child {
  margin-top: 10px;
}

.home-tool > div > a {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: #999;
  text-decoration: none;
}

.home-tool > div > a:hover {
  color: #f60;
}

.home-tool > div > a > .iconfont {
  font-size: 40px;
  margin-bottom: 10px;
}

.home-tool > div > a > span:last-child {
  font-size: 14px;
}
</style>