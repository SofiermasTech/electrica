<script setup>
import { useCatalogStore } from '@/shared/stores/catalog.js'
import { usePopupStore } from '@/shared/stores/popup.js'
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

defineOptions({ name: 'MenuBlock' })
defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  activeCategory: {
    type: String,
    default: '',
  },
})
const catalogStore = useCatalogStore()
const popupStore = usePopupStore()
const isTablet = ref(false)
const emit = defineEmits(['update:activeCategory'])
const categories = computed(() => catalogStore.getCategories)

function closePopup() {
  popupStore.hidePopup()
  emit('update:activeCategory', null)
}
function setActiveCategory(category) {
  emit('update:activeCategory', category)
}

function updateDeviceType() {
  isTablet.value = window.innerWidth < 1024
}

onMounted(() => {
  updateDeviceType()
  window.addEventListener('resize', updateDeviceType)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', updateDeviceType)
})
</script>

<template>
  <Transition name="menu" :duration="{ enter: 700, leave: 300 }">
    <section class="menu" v-if="open">
      <div class="menu__body" @click.stop>
        <div class="menu__left">
          <p class="menu__left-title">Каталог</p>
          <ul class="menu__left-list">
            <li
              class="menu__left-item"
              v-for="category in categories"
              :key="category.id"
              :class="{ active: activeCategory === category.id }"
              @mouseenter="!isTablet && setActiveCategory(category.id)"
              @click.prevent="isTablet && setActiveCategory(category.id)"
            >
              <RouterLink :to="`/catalog/${category.slug}`" @click="closePopup">
                <p>{{ category.name }}</p>
                <span>
                  <BaseIcon name="SelectArrowIcon" />
                </span>
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </Transition>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.menu {
  width: fit-content;
  height: 100vh;
  flex-grow: 1;
  position: relative;
  z-index: 102;
  display: flex;
  justify-content: flex-start;
  align-items: flex-end;

  @media screen and (max-width: 720px) {
    // height: calc(100vh - 70px);
    width: 100vw;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 200;
  }

  &__body {
    width: auto;
    height: 100%;
    padding: 32px 24px 28px clamp(20px, 2vw, 40px);
    background-color: var(--white);
    border-radius: 0 10px 10px 0;
    display: flex;
    gap: 32px;
    transition: width 0.5s;

    @media screen and (max-width: 720px) {
      width: 100vw;
      border-radius: 0;
    }
  }

  &__left {
    width: 23vw;

    @include tablet {
      width: 30vw;
    }

    @media screen and (max-width: 720px) {
      width: 100%;
    }
  }

  &__left-title {
    margin-bottom: 20px;
    font-weight: 600;
    @include fluid-text(24, 16);
    line-height: 110%;
  }

  &__left-list {
    display: flex;
    flex-direction: column;
    gap: -1px;
  }

  &__left-item {
    border: 1px solid var(--blue-0);
    border-radius: 10px;
    cursor: pointer;

    &:not(:last-child) {
      border-bottom: none;
    }

    a {
      padding: 16px;
      @include tablet {
        padding: 12px;
      }
    }

    a,
    div {
      text-decoration: none;
      color: var(--black);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    p {
      margin: 0;
      font-weight: 500;
      @include fluid-text(14, 10);
    }

    span {
      width: 16px;
      height: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      transform: rotate(-90deg);

      svg {
        width: 8px;
        height: 10px;
      }
    }

    &.active {
      background-color: var(--blue-0);
    }
  }

  &__right {
    width: 25vw;
    padding-top: 42px;
    transition: 0.3s;

    @include tablet {
      width: 30vw;
    }

    @media screen and (max-width: 720px) {
      width: calc(100vw - (var(--container-padding-y) * 2));
      position: absolute;
      left: var(--container-padding-y);
      padding-inline: var(--container-padding-y);
      background-color: var(--white);
      height: 100vh;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    a {
      text-decoration: none;
      color: var(--black);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }

  &__btn-back {
    width: fit-content;
    margin-left: 8px;
    background-color: transparent;
    border: none;
    display: none;
    align-items: center;
    gap: 12px;

    @media screen and (max-width: 720px) {
      display: flex;
    }

    span {
      font-weight: 600;
      font-size: 16px;

      &:first-of-type {
        width: 16px;
        height: 16px;
        transform: rotate(90deg);
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }

    svg {
      width: 8px;
      height: 8px;
    }
  }

  &__right-item {
    border-bottom: 1px solid var(--blue-0);
    padding: 12px;
    cursor: pointer;

    p {
      margin: 0;
      @include fluid-text(14, 10);
    }

    span {
      width: 10px;
      height: 8px;
      transform: rotate(-90deg);
    }
  }
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}
.menu-enter-active,
.menu-leave-active {
  transition: 0.3s ease;
}
.menu-enter-to,
.menu-leave-from {
  opacity: 1;
}

.menu-enter-from .menu__body {
  transform: translateX(-100%);
}
.menu-enter-active .menu__body,
.menu-leave-active.menu__body {
  transition: 0.7s ease;
}
.menu-enter-to .menu__body {
  transform: translateX(0);
}

.submenu-enter-from,
.submenu-leave-to {
  opacity: 0;

  @media screen and (max-width: 720px) {
    opacity: 1;
    transform: translateX(100%);
  }
}
.submenu-enter-active,
.submenu-leave-active {
  transition: opacity 0.3s ease;

  @media screen and (max-width: 720px) {
    transition: 0.5s;
  }
}

.submenu-enter-to,
.submenu-leave-from {
  opacity: 1;

  @media screen and (max-width: 720px) {
    transform: translateX(0);
  }
}
</style>
