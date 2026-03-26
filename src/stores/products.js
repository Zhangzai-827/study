import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products', {
  state: () => ({
    // 轮播图
    bannerSlides: [
      { id: 1, image: 'https://img.youpin.mi-img.com/ferriswheel/650cc756_92eb_4449_ba48_b946b7184e3a.jpeg@base@tag=imgScale&F=webp&h=1180&q=90&w=2560', alt: 'YU7' },
      { id: 2, image: 'https://img.youpin.mi-img.com/ferriswheel/35501348_8eaf_47f7_b002_46f89634d8e4.jpeg@base@tag=imgScale&F=webp&h=1080&q=90&w=2560', alt: '17 Ultra' },
      { id: 3, image: 'https://img.youpin.mi-img.com/ferriswheel/f7ef31e4_b4fb_40fa_95f5_b545b208ebbf.jpeg@base@tag=imgScale&F=webp&h=1080&q=90&w=2560', alt: 'Pad 8' },
      { id: 4, image: 'https://img.youpin.mi-img.com/ferriswheel/1b851eba_8aab_4312_9545_5cb02f320d28.jpeg@base@tag=imgScale&F=webp&h=1080&q=90&w=2560', alt: 'K90' }
    ],
    // 新品上架
    newArrivalProducts: [
      { id: 1, name: 'Xiaomi 17 Ultra 徕卡版', desc: '徕卡2亿像素光学变焦', price: '7999元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202512231005_1b9790102758c427210494e33c68b094.png' },
      { id: 2, name: 'Xiaomi 17 Pro Max', desc: '徕卡光影大师 移动影像系统', price: '5999元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202509222138_488a3091be5bacbc236496b17f025f97.png' },
      { id: 3, name: 'REDMI Book Pro 16 2025', desc: '3.1K 165Hz 高刷高亮屏', price: '6199元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202502272011_1a23b5bb50358fdfe9c9f88dffb02503.png' },
      { id: 4, name: 'Xiaomi Pad 7 Pro', desc: '第三代骁龙8s 旗舰芯片', price: '2099元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202410281957_cef79555890f4b13bbe6939cb16692e0.png' }
    ],
    // 为您推荐
    recommendProducts: [
      { id: 1, name: '小米巨能写中性笔10支装', price: '9.99元', rating: '346.5万人好评', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202504011609_b90fde62ac13744d3a6349c95f2145ed.png' },
      { id: 2, name: 'REDMI Turbo 5', price: '1999元', rating: '220.6万人好评', image: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/fc2959f6f1978a53b3d200e0bed14fd0.png' },
      { id: 3, name: 'Redmi K90', price: '2599元', rating: '167.7万人好评', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202510211511_3dc87a6b7771972fb98e8388e8b5b360.png' },
      { id: 4, name: '小米手环10', price: '269元', rating: '70.5万人好评', image: 'https://cdn.cnbj0.fds.api.mi-img.com/b2c-shopapi-pms/pms_1750932881.88766366.png' }
    ],
    // 热门产品
    hotProducts: [
      { id: 1, name: '小米电视', image: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/71a8e491a39b9c246246140fe68d256b.jpg' },
      { id: 2, name: '空气净化器', image: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/569df121084442f1aef6c306c2b0b18e.png' },
      { id: 3, name: '净水器', image: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/d3927770d3d5056f4848708c3bff8a11.jpg' },
      { id: 4, name: '洗衣机', image: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/852bd4c8e3621dc41f3c650bf0ca9bd8.jpg' },
      { id: 5, name: '智能门锁', image: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/499abd2f37095463c677a09f55cb2074.jpg' }
    ],
    // 手机专区
    phoneData: {
      bannerImage: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/55d2e50dd3783b52244ea3938e9dfca7.png?thumb=1&w=234&h=614&f=webp&q=90',
      categories: ['全部', 'MIX系列', 'K系列', 'Note系列', '数字系列'],
      products: [
        { id: 1, name: 'REDMI Turbo 5 MAX', price: '2199元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/fe39602d3ffa85c84e0410d90b48851e.png' },
        { id: 2, name: 'REDMI Turbo 5', price: '1999元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/fc2959f6f1978a53b3d200e0bed14fd0.png' },
        { id: 3, name: 'Xiaomi 17 Ultra 徕卡版', price: '7999元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202512231005_1b9790102758c427210494e33c68b094.png' },
        { id: 4, name: 'Xiaomi 17 Ultra', price: '6999元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202512231000_b1a59ac062a344467543e206a6073c57.png' },
        { id: 5, name: 'REDMI K90 Pro Max', price: '3999元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202510211539_ef4103335f09e9897ef1c4e94bdf790e.png' },
        { id: 6, name: 'REDMI K90', price: '2599元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202510211511_3dc87a6b7771972fb98e8388e8b5b360.png' },
        { id: 7, name: 'Xiaomi 17 Pro Max', price: '5999元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202509222138_488a3091be5bacbc236496b17f025f97.png' },
        { id: 8, name: 'Xiaomi 17 Pro', price: '4999元起', image: 'https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202509232019_c599441b7cce5783aa10997a8a1489cc.png' }
      ]
    },
    // 智慧生活
    smartLifeItems: [
      { id: 1, image: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/e981f78d2ac17c504975a719cb8b069d.png', likes: 1999, views: 3233, comments: 1354 },
      { id: 2, image: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/8aa523aada018ed7e291b8d5c99d5cc7.png', likes: 2643, views: 3211, comments: 1553 },
      { id: 3, image: 'https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/ce384835b97655abd1448f3e45eb48ff.png', likes: 2341, views: 2543, comments: 1709 }
    ]
  }),
  
})