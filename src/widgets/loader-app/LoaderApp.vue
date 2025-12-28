<template>
  <transition name="fade">
    <div v-if="isLoading" class="loader-app">
      <div class="loader-app__loader">
        <span class="loader-app__icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="141"
            height="105"
            fill="none"
            viewBox="0 0 141 105"
          >
            <path fill="#007aff" d="M0 36.522h31.839v31.956H0z" />
            <path
              fill="#fff"
              d="M109.161 73.043H141V105h-31.839zM72.774 73.043h31.839V105zM109.161 0H141v31.957h-31.839z"
            />
            <path fill="#007aff" d="M0 93.236c0-11.152 9.007-20.193 20.118-20.193h11.72V105H0z" />
            <path
              fill="#fff"
              d="M68.226 93.236c0-11.152-9.007-20.193-20.118-20.193h-11.72V105h31.838zM141 56.714c0-11.152-9.007-20.192-20.118-20.192h-11.721v31.956H141z"
            />
            <path
              fill="#007aff"
              d="M0 20.192C0 9.04 9.007 0 20.118 0h11.72v31.957H0zM72.774 56.714c0-11.152 9.007-20.192 20.118-20.192h11.721v31.956h-31.84zM68.235 11.764c0 11.152-9.007 20.193-20.118 20.193H36.396V0h31.839zM68.226 56.714c0-11.152-9.007-20.192-20.118-20.192h-11.72v31.956h31.838zM72.765 11.764c0 11.152 9.007 20.193 20.118 20.193h11.721V0H72.765z"
            />
          </svg>
        </span>
        <p class="loader-app__text">Provodok</p>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'AppPreloader',
  props: {
    isLoading: {
      type: Boolean,
      required: true,
    },
  },
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/utils.scss';

.loader-app {
  position: fixed;
  inset: 0;
  width: 100vw;
  background: var(--black);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;

  &__loader {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    color: var(--white-0);
    animation: loader-color 1.5s linear infinite alternate-reverse;

    @include laptop-bottom {
      gap: 12px;
    }
  }

  &__text {
    font-size: 96px;
    font-weight: 700;

    @include desktop {
      font-size: 64px;
    }

    @include laptop {
      font-size: 52px;
    }

    @include laptop-bottom {
      font-size: 40px;
    }

    @include tablet-bottom {
      font-size: 32px;
    }

  }

  &__icon {
    svg {
      width: 141px;
      height: 105px;
      @include desktop {
        width: 100px;
        height: auto;
      }

      @include laptop {
        width: 80px;
      }

      @include laptop-bottom {
        width: 56px;
      }
    }
  }
}

@keyframes loader-color {
  0% {
    color: var(--white-0);
  }
  100% {
    color: var(--white);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
