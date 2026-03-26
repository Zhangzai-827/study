<template>
  <div class="footer">
    <div class="footer-service">
      <ul>
        <li><a href="#"><span class="iconfont icon-banshou"></span>预约维修服务</a></li>
        <li><a href="#"><span class="iconfont icon-tian1-copy"></span>7天无理由退货</a></li>
        <li><a href="#"><span class="iconfont icon-tian"></span>15天免费换货</a></li>
        <li><a href="#"><span class="iconfont icon-liwuhuodong"></span>满69包邮</a></li>
        <li><a href="#"><span class="iconfont icon-dizhi"></span>1100余家售后网点</a></li>
      </ul>
    </div>
    <div class="footer-links">
      <div class="foor-links-left">
        <dl v-for="(group, idx) in linkGroups" :key="idx">
        <dt>{{ group.title }}</dt>
        <dd v-for="(link, linkIdx) in group.links" :key="linkIdx">
          <a href="#">{{ link }}</a>
        </dd>
      </dl>
      </div>
      <div class="foor-links-right">
        <div class="qr1"></div>
      <div class="qr2"></div>
      </div>
    </div>
    <div class="footer-copyright">
      <ul>
        <li v-for="(link, idx) in copyrightLinks" :key="idx">
          <a href="#">{{ link }}</a>
        </li>
      </ul>
      <div class="copyright">Copyright &copy; Mi</div>
    </div>
  </div>
</template>

<script setup>
const linkGroups = [
  { title: '购物指南', links: ['购物流程', '支付方式', '售后规则'] },
  { title: '配送方式', links: ['配送运费', '配送范围', '配送时间'] },
  { title: '售后服务', links: ['售后政策', '退款说明', '保障服务'] },
  { title: '关于小米', links: ['了解小米', '加入小米', '问题反馈'] }
]

const copyrightLinks = ['小米商城', '帮助中心', '售后服务', '配送与验收', '商务合作', '搜索推荐', '友情链接']
</script>

<style scoped>
.footer {
  width: 1200px;
  background-color: #fff;
  margin: 0 auto;
  padding: 30px 0;
}

.footer-service ul {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #eee;
  padding-bottom: 20px;
  margin-bottom: 20px;
}

.footer-service li {
  flex: 1;
  text-align: center;
}

.footer-service li > a {
  font-size: 18px;
  color: #888;
  text-decoration: none;
  display: inline-block;
  padding: 0 20px;
}

.footer-service li > a:hover {
  color: #f60;
}

.footer-service li span {
  font-size: 30px;
  margin-right: 8px;
  vertical-align: middle;
}

.footer-links {
  display: flex;
  justify-content: space-between;
  position: relative;
  padding: 20px 0 40px;
}

.footer-links > div{
  display: flex;
  justify-content: space-evenly;
}

.footer-links > .foor-links-left {
  flex: 3;
  border-right: 1px #000 solid;
}

.footer-links > .foor-links-right {
  flex: 1;
}

.footer-links   dl > dt {
  color: #333;
  margin-bottom: 20px;
  font-weight: bold;
}

.footer-links   dl > dd {
  margin: 10px 0;
}

.footer-links   dl > dd > a {
  font-size: 14px;
  color: #666;
  text-decoration: none;
}

.footer-links   dl > dd > a:hover {
  color: #f60;
}

.footer-links   .qr1,
.footer-links   .qr2 {
  width: 100px;
  height: 100px;
  background-color: #999;
  background-size: cover;
  background-position: center;
  position: relative;
}

.footer-links   .qr1::before,
.footer-links   .qr2::before {
  position: absolute;
  bottom: -25px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  color: #666;
  white-space: nowrap;
}

.footer-links   .qr1::before {
  content: "微信公众号";
}

.footer-links   .qr2::before {
  content: "app下载";
}

.footer-copyright {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.footer-copyright ul {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 15px;
}

.footer-copyright ul li a {
  font-size: 12px;
  color: #666;
  text-decoration: none;
}

.footer-copyright ul li a:hover {
  color: #f60;
}

.copyright {
  font-size: 12px;
  color: #666;
}
</style>