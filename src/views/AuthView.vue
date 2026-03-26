<template>
  <div class="auth-root">
    <div class="banner"></div>
    <div class="auth-body">
      <div class="header">
        <ul>
          <li><a href="#" @click.prevent="goHome">前往首页</a></li>
          <li><a href="#">用户协议</a></li>
          <li><a href="#">隐私政策</a></li>
          <li><a href="#">帮助中心</a></li>
        </ul>
      </div>
      <div class="auth-card">
        <div class="auth-tabs">
          <button :class="['tab-btn', { active: activeTab === 'login' }]" @click="switchTab('login')">登录</button>
          <button :class="['tab-btn', { active: activeTab === 'register' }]" @click="switchTab('register')">注册</button>
        </div>
        <!-- 登录表单 -->
        <form v-if="activeTab === 'login'" @submit.prevent="handleLogin">
          <input type="text" v-model="loginForm.account" class="input-field" placeholder="邮箱/手机号码/小米ID" required />
          <input type="password" v-model="loginForm.password" class="input-field" placeholder="密码" required />
          <div class="checkbox-group">
            <input type="checkbox" id="agree" v-model="loginForm.agree" />
            <label for="agree">已阅读并同意小米账号</label>
            <a href="#">用户协议</a>
            <label>和</label>
            <a href="#">隐私政策</a>
          </div>
          <button type="submit" class="submit-btn">登录</button>
        </form>
        <!-- 注册表单 -->
        <form v-else @submit.prevent="handleRegister">
          <input type="tel" v-model="registerForm.phone" class="input-field" placeholder="手机号码" required />
          <div class="captcha-group">
            <input type="text" v-model="registerForm.captcha" class="input-field captcha-input" placeholder="请输入验证码"
              required />
            <button type="button" class="captcha-btn" @click="getCaptcha" :disabled="captchaCountdown > 0">
              {{ captchaCountdown > 0 ? `${captchaCountdown}秒后重试` : '获取验证码' }}
            </button>
          </div>
          <input type="password" v-model="registerForm.password" class="input-field" placeholder="请输入密码" required />
          <input type="password" v-model="registerForm.confirmPassword" class="input-field" placeholder="请确认密码"
            required />
          <div class="checkbox-group">
            <input type="checkbox" id="register-agree" v-model="registerForm.agree" />
            <label for="register-agree">已阅读并同意小米账号</label>
            <a href="#">用户协议</a>
            <label>和</label>
            <a href="#">隐私政策</a>
          </div>
          <button type="submit" class="submit-btn">注册</button>
        </form>
        <div v-if="activeTab === 'login'" class="external-links">
          <a href="#">忘记密码？</a>
          <a href="#">手机号登录</a>
        </div>
        <div v-else class="external-links">
          <a href="#">收不到验证码？</a>
        </div>
        <div v-if="activeTab === 'login'" class="third-party">
          <span>- 其他方式登录 -</span>
          <ul>
            <li v-for="platform in thirdPartyPlatforms" :key="platform.name">
              <a href="#" @click.prevent="thirdPartyLogin(platform)">
                <img :src="platform.icon" :alt="platform.name" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <Cube3D />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Cube3D from '@/components/business/Cube3D.vue'

const router = useRouter()
const route = useRoute()

const activeTab = ref('login')
const switchTab = (tab) => {
  activeTab.value = tab
  router.replace({ query: { tab } })
}
onMounted(() => {
  const tabParam = route.query.tab
  if (tabParam === 'register') activeTab.value = 'register'
  else if (tabParam === 'login') activeTab.value = 'login'
})

const loginForm = reactive({ account: '', password: '', agree: false })
const registerForm = reactive({ phone: '', captcha: '', password: '', confirmPassword: '', agree: false })
const captchaCountdown = ref(0)

const thirdPartyPlatforms = [
  { name: '支付宝', icon: 'https://q7.itc.cn/q_70/images03/20241111/8b6a53a12a58457d87ceea336014303d.jpeg' },
  { name: '微信', icon: 'https://bizaladdin-image.baidu.com/0/pic/-1747724006_803742425_1851256295.jpg' },
  { name: 'QQ', icon: 'https://img1.baidu.com/it/u=3604781943,865699874&fm=253&fmt=auto&app=138&f=JPEG' },
  { name: '微博', icon: 'https://img1.baidu.com/it/u=2567664023,1962238852&fm=253&fmt=auto&app=138&f=JPEG' }
]

const goHome = () => router.push('/')
const getCaptcha = () => {}
const handleLogin = () => {}
const handleRegister = () => {}
const thirdPartyLogin = (platform) => alert(`使用${platform.name}登录`)
</script>

<style scoped>
* {
  color: #000;
}

.auth-root {
  display: flex;
  height: 100vh;
}

.banner {
  width: 20%;
  background-image: url('https://cdn.web-global.fds.api.mi-img.com/mcfe--mi-account/static/static/media/banner.92c693b4..jpg');
  background-size: cover;
}

.auth-body {
  flex: 1;
  background-color: #f9f9f9;
  position: relative;
  overflow: hidden;
}

.header {
  height: 100px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 30px;
  position: relative;
}

.header::before {
  content: "";
  position: absolute;
  top: 20%;
  left: 30px;
  width: 60px;
  height: 60px;
  background-image: url('../assets/logo.jpg');
  background-size: cover;
}

.header::after {
  content: "小米账号";
  position: absolute;
  top: 50%;
  left: 100px;
  transform: translateY(-50%);
  font-size: 25px;
  font-weight: bold;
}

.header ul {
  display: flex;
  gap: 10px;
}

.auth-card {
  position: absolute;
  right: 250px;
  width: 400px;
  background-color: #fff;
  padding: 50px;
  box-shadow: 0 0 30px -10px #ccc;
  border-radius: 8px;
}

.auth-tabs {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
  border-bottom: 1px solid #eee;
}

.tab-btn {
  font-size: 25px;
  background: none;
  border: none;
  padding-bottom: 10px;
  cursor: pointer;
  color: #999;
  transition: all 0.3s;
}

.tab-btn.active {
  color: #000;
  border-bottom: 5px solid #f60;
}

.input-field {
  width: 100%;
  height: 50px;
  font-size: 18px;
  margin-bottom: 20px;
  padding-left: 10px;
  background-color: #f8f8f8;
  border: none;
  border-radius: 3px;
  outline: none;
}

.captcha-group {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.captcha-btn {
  width: 120px;
  height: 50px;
  background-color: #f8f8f8;
  border: none;
  border-left: 2px solid #ddd;
  cursor: pointer;
}

.checkbox-group {
  margin: 15px 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
}

.checkbox-group>a {
  color: #00f;
}

.submit-btn {
  width: 100%;
  height: 50px;
  font-size: 20px;
  color: #fff;
  background-color: #ffbe99;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  margin-top: 10px;
}

.submit-btn:hover {
  background-color: #f60;
}

.external-links {
  margin: 15px 0;
  display: flex;
  justify-content: space-between;
}

.third-party {
  text-align: center;
  margin-top: 20px;
}

.third-party ul {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 15px;
}

.third-party ul li img {
  width: 47px;
  height: 47px;
  border-radius: 50%;
}
</style>