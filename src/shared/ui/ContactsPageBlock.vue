<script setup>
import { contactNumber, contactEmail } from '@/shared/config/contactsData.js'

defineOptions({ name: 'ContactsPageBlock' })
</script>

<template>
  <article class="contacts-block">
    <BaseButtonCall />
    <a :href="`tel:${contactNumber}`" class="contacts-block__item">{{ contactNumber }}</a>
    <a :href="`mailto:${contactEmail}`" class="contacts-block__item">{{ contactEmail }}</a>
  </article>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.contacts-block {
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 1vw, 20px);

  &__item {
    font-weight: 600;
    @include fluid-text(28, 12);
    line-height: 110%;
    color: var(--black);
    text-decoration: none;
  }
}
</style>
