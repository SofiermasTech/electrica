<script setup>
defineOptions({ name: 'PersonalSidebar' })

const menuItems = [
  {
    to: 'PersonalProfile',
    label: 'Настройки профиля',
    requiresAuth: true,
  },
  {
    to: 'PersonalOrders',
    label: 'История заказов',
    requiresAuth: true,
  },
  {
    to: 'PersonalFavorites',
    label: 'Избранное',
    requiresAuth: true,
  },
]

const emit = defineEmits(['logout-request'])

function openPopup() {
  emit('logout-request')
}
</script>

<template>
  <div class="personal-sidebar">
    <nav class="personal-sidebar__nav">
      <RouterLink
        v-for="link in menuItems"
        :key="link"
        :to="{ name: link.to }"
        class="personal-sidebar__nav-item"
        active-class="personal-sidebar__nav-item--active"
      >
        {{ link.label }}
      </RouterLink>
    </nav>
    <div class="personal-sidebar__log-out">
      <button class="personal-sidebar__btn" type="button" @click="openPopup">Выйти</button>
    </div>
  </div>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.personal-sidebar {
  grid-area: sidebar;
  height: clamp(430px, 40vw, 650px);
  padding: 8px;
  background-color: var(--blue-0);
  border-radius: var(--br-block);
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media screen and (max-width: 720px) {
    height: fit-content;
  }

  &__nav {
    display: flex;
    flex-direction: column;
    gap: 2px;

    @media screen and (max-width: 720px) {
      flex-direction: row;
    }
  }

  &__nav-item {
    border-radius: var(--br-btn);
    padding: 24px 12px 24px 32px;
    @include fluid-text(16, 10);
    color: var(--black);
    text-decoration: none;
    cursor: pointer;

    @include tablet {
      padding: 20px 12px 20px 24px;
    }

    @media screen and (max-width: 720px) {
      flex-grow: 1;
      padding: 12px 20px;
      justify-content: center;
    }

    @include mobile {
      padding: 12px;
    }

    &--active {
      background-color: var(--white);
      font-weight: 600;
      color: var(--blue);
    }

    @include hover {
      background-color: var(--white);
      font-weight: 600;
      color: var(--blue);
    }
  }

  &__log-out {
    margin-inline: 8px;
    margin-bottom: 16px;

    @media screen and (max-width: 720px) {
      width: calc(100% - (var(--container-padding-y) * 2));
      margin: 0;
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
    }
  }

  &__btn {
    width: 100%;
    margin: 16px auto 0;
    border: 1px solid var(--red);
    border-radius: 500px;
    padding: 14px;
    background-color: var(--white);
    font-weight: 500;
    font-size: 12px;
    color: var(--red);
  }
}
</style>
