<script setup></script>

<template>
  <div class="loading-spinner"><span></span></div>
</template>

<style lang="scss">
.loading-spinner {
  width: 30px;
  height: 30px;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);

  span {
    display: block;
    width: 30px;
    height: 30px;
    border: 3px solid transparent;
    border-radius: 50%;
    border-right-color: var(--blue-200);
    animation: spinner-anim 0.9s linear infinite;
  }
}
@keyframes spinner-anim {
  from {
    transform: rotate(0);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
