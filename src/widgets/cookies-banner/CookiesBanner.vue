<script setup>
import { onMounted, ref } from 'vue'

defineOptions({ name: 'CookiesBanner' })

const isVisible = ref(false)
const storageKey = 'cookiesConsent'

function acceptCookies() {
  localStorage.setItem(storageKey, 'accepted')
  isVisible.value = false
  // console.log('[CookiesBanner] Cookies accepted')
}
function declineCookies() {
  localStorage.setItem(storageKey, 'declined')
  isVisible.value = false
  // console.log('[CookiesBanner] Cookies declined')
}

onMounted(() => {
  // Проверяем, есть ли уже выбор пользователя в localStorage
  const consent = localStorage.getItem(storageKey)
  if (consent === null) {
    isVisible.value = true
  } else if (consent === 'declined') {
    isVisible.value = true
  }
})
</script>

<template>
  <div v-if="isVisible" class="cookies-banner" aria-live="polite">
    <div class="container">
      <div class="cookies-banner__content">
        <div class="cookies-banner__text">
          <p>
            Наш сайт использует куки для улучшения работы. Продолжая пользоваться сайтом,
            <RouterLink to="/cookies-policy">вы соглашаетесь с их использованием.</RouterLink>
          </p>
        </div>
        <div class="cookies-banner__btns">
          <base-button class="cookies-banner__disagree" @click="declineCookies">
            <span>Отклонить</span>
          </base-button>
          <base-button class="cookies-banner__agree" @click="acceptCookies">
            <span>Принять</span>
          </base-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.cookies-banner {
  width: 94vw;
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 223;

  &__content {
    width: 100%;
    padding: 12px 24px;
    border-radius: var(--br-btn);
    background-color: var(--white);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    box-shadow: 0 8px 32px 0 rgba(35, 37, 38, 0.04);

    @include mobile {
      flex-direction: column;
      align-items: flex-start;
    }
  }

  &__text {
    p {
      margin: 0;
      font-weight: 500;
      @include fluid-text(16, 10);
    }

    a {
      color: inherit;
    }
  }

  &__btns {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 16px;

    @include tablet-bottom {
      gap: 8px;
    }
  }

  &__disagree {
    &.base-button {
      border: 1px solid var(--blue-100);
      background-color: var(--white);
      span {
        color: var(--blue);
      }
    }
  }
}
</style>
