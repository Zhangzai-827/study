<template>
  <div class="head" id="head">
    <div class="top-nav">
      <ul>
        <li><a href="/auth?tab=login"><span class="iconfont icon-xiaoren"></span> 登录</a></li>
        <li><a href="/auth?tab=register"><span class="iconfont icon-zhucetianjiahaoyou"></span> 注册</a></li>
        <li><a href="#"><span class="iconfont icon-dingdan1"></span> 我的订单</a></li>
        <li><a href="#"><span class="iconfont icon-comment-filling"></span> 消息通知</a></li>
        <li><a href="#"><span class="iconfont icon-huiyuan"></span> 会员中心</a></li>
        <li><a href="#">小爱开放平台</a></li>
        <li><a href="#"><span class="iconfont icon-customer-service"></span> 云服务</a></li>
      </ul>
    </div>
    <div class="main-nav">
      <ul>
        <li><a href="#">Xiaomi手机</a></li>
        <li><a href="#">Redmi手机</a></li>
        <li><a href="#">笔记本</a></li>
        <li><a href="#">平板</a></li>
        <li><a href="#">家电</a></li>
        <li><a href="#">服务中心</a></li>
        <li><a href="#">社区</a></li>
      </ul>
      <div class="search">
        <form action="#">
          <input type="text" name="search" class="search-text" placeholder="搜一搜" />
          <button class="search-btn iconfont icon-search"></button>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.head {
  width: 100%;
}

.top-nav {
  width: 100%;
  height: 50px;
  background-color: #333;
  display: flex;
  justify-content: center;
  align-items: center;
}

.top-nav ul {
  display: flex;
  gap: 0;
  height: 100%;
}

.top-nav ul li {
  height: 100%;
  line-height: 50px;
}

.top-nav ul li a {
  font-size: 14px;
  color: #ddd;
  padding: 0 20px;
  border-right: 1px #999 solid;
  text-decoration: none;
}

.top-nav ul li:last-child a {
  border-right: none;
}

.top-nav ul li a:hover {
  color: #f60;
}

.top-nav ul li a > span {
  font-size: 15px;
  margin-right: 4px;
}

.top-nav li:nth-child(2) span {
  font-size: 18px;
}

.top-nav li:nth-child(3) span {
  font-size: 12px;
}

.main-nav {
  width: 1200px;
  height: 130px;
  margin: 0 auto;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
}

.main-nav::before {
  content: "";
  width: 60px;
  height: 60px;
  background-image: url('@/assets/logo.jpg');
  background-size: cover;
  margin-left: 40px;
}

.main-nav ul {
  display: flex;
  margin: 0;
  padding: 0;
  flex: 1;
  justify-content: center;
}

.main-nav ul li {
  line-height: 130px;
}

.main-nav ul li a {
  font-size: 20px;
  color: #333;
  padding: 0 23px;
  text-decoration: none;
}

.main-nav ul li a:hover {
  color: #f60;
}

.search {
  margin-right: 30px;
}

.search form {
  display: flex;
  align-items: center;
}

.search-text {
  width: 200px;
  height: 40px;
  font-size: 18px;
  padding: 12px;
  border: 1px solid #999;
  border-radius: 5px 0 0 5px;
  outline: none;
}

.search-btn {
  width: 40px;
  height: 40px;
  font-size: 20px;
  color: #999;
  cursor: pointer;
  border: 1px solid #999;
  border-left: none;
  border-radius: 0 5px 5px 0;
  background-color: #fff;
}

.search-btn:hover {
  background-color: #ddd;
}
</style>