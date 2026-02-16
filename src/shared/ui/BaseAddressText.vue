<script setup>
import { contactHours, contactDataTime } from '@/shared/config/contactsData.js'

defineOptions({ name: 'BaseAddressText' })
</script>

<template>
  <address class="header-address">
    <time :datetime="`${contactDataTime}`">{{ contactHours }}</time>
  </address>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.header-address {
  font-weight: 600;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 20px;

  @include laptop-bottom {
    font-size: 10px;
    gap: 12px;
  }

  &__wrap {
    display: flex;
    align-items: center;
    gap: 4px;

    p {
      margin-bottom: 0;
    }
  }

  &__icon {
    width: 20px;
    height: 20px;

    @include laptop-bottom {
      width: 16px;
      height: 16px;
    }

    svg {
      width: 13px;
      height: 16px;
    }
  }
}
</style>
