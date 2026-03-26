<template>
  <div class="cube-animation">
    <div class="outer-cube">
      <div class="inner-cube">
        <div v-for="i in 6" :key="'inner-' + i" class="face" :class="'face-' + i"></div>
      </div>
      <div v-for="i in 6" :key="'outer-' + i" class="face outer-face" :class="'outer-face-' + i"></div>
    </div>
  </div>
</template>

<script setup>
  
</script>

<style scoped>
.cube-animation {
  position: absolute;
  top: 30%;
  left: 15%;
  width: 200px;
  height: 200px;
}
.outer-cube {
  position: relative;
  width: 200px;
  height: 200px;
  transform-style: preserve-3d;
  animation: rotateCube 5s linear infinite;
}
.outer-cube div {
  background-color: #fff;
}
.inner-cube {
  position: absolute;
  top: 50px;
  left: 50px;
  width: 100px;
  height: 100px;
  transform-style: preserve-3d;
}
.face {
  position: absolute;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
}
.inner-cube .face-1 {
  transform: translateZ(50px);
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202512231005_1b9790102758c427210494e33c68b094.png');
}
.inner-cube .face-2 {
  transform: translateZ(-50px) rotateY(180deg);
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202509222138_488a3091be5bacbc236496b17f025f97.png');
}
.inner-cube .face-3 {
  transform: translateX(50px) rotateY(90deg);
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202502272011_1a23b5bb50358fdfe9c9f88dffb02503.png');
}
.inner-cube .face-4 {
  transform: translateX(-50px) rotateY(-90deg);
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202410281957_cef79555890f4b13bbe6939cb16692e0.png');
}
.inner-cube .face-5 {
  transform: translateY(50px) rotateX(-90deg);
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202504011609_b90fde62ac13744d3a6349c95f2145ed.png');
}
.inner-cube .face-6 {
  transform: translateY(-50px) rotateX(90deg);
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/mi-mall/fc2959f6f1978a53b3d200e0bed14fd0.png');
}
.outer-face {
  position: absolute;
  top: 0;
  left: 0;
  width: 200px;
  height: 200px;
  background-size: cover;
  transition: all 1s;
}
.outer-face-1 {
  transform: translateZ(100px);
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202510211511_3dc87a6b7771972fb98e8388e8b5b360.png');
}
.outer-face-2 {
  transform: translateZ(-100px) rotateY(180deg);
  background-image: url('https://cdn.cnbj0.fds.api.mi-img.com/b2c-shopapi-pms/pms_1750932881.88766366.png');
}
.outer-face-3 {
  transform: translateX(100px) rotateY(90deg);
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202509232019_c599441b7cce5783aa10997a8a1489cc.png');
}
.outer-face-4 {
  transform: translateX(-100px) rotateY(-90deg);
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202509222138_488a3091be5bacbc236496b17f025f97.png');
}
.outer-face-5 {
  transform: translateY(100px) rotateX(-90deg);
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202510211539_ef4103335f09e9897ef1c4e94bdf790e.png');
}
.outer-face-6 {
  transform: translateY(-100px) rotateX(90deg);
  background-image: url('https://cdn.cnbj1.fds.api.mi-img.com/nr-pub/202512231005_1b9790102758c427210494e33c68b094.png');
}
.cube-animation:hover .outer-face-1 {
  transform: translateZ(200px);
}
.cube-animation:hover .outer-face-2 {
  transform: translateZ(-200px) rotateY(180deg);
}
.cube-animation:hover .outer-face-3 {
  transform: translateX(200px) rotateY(90deg);
}
.cube-animation:hover .outer-face-4 {
  transform: translateX(-200px) rotateY(-90deg);
}
.cube-animation:hover .outer-face-5 {
  transform: translateY(200px) rotateX(-90deg);
}
.cube-animation:hover .outer-face-6 {
  transform: translateY(-200px) rotateX(90deg);
}
@keyframes rotateCube {
  0% { transform: rotate3d(0.5, 1, 0, 0deg); }
  100% { transform: rotate3d(0.5, 1, 0, 360deg); }
}
</style>