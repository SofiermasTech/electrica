<template>
  <article class="contacts-block">
    <BaseButtonCall />
    <a :href="`tel:${contactNumber}`" class="contacts-block__item">{{ contactNumber }}</a>
    <a :href="`mailto:${contactEmail}`" class="contacts-block__item">{{ contactEmail }}</a>
  </article>
</template>

<script>
import { contactNumber, contactEmail } from '@/shared/config/contactsData.js'

export default {
  name: 'ContactsPageBlock',
  data() {
    return {
      contactNumber,
      contactEmail,
    }
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';

.contacts-block {
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 1vw, 20px);

  // &__btn {
  //   width: fit-content;
  //   padding: 0;
  //   padding-bottom: 2px;
  //   background-color: transparent;
  //   border: none;
  //   border-bottom: 1px solid var(--blue);
  //   font-size: 14px;
  //   color: var(--blue);
  //   text-decoration: none;
  // }

  &__item {
    font-weight: 600;
    @include fluid-text(28, 12);
    line-height: 110%;
    color: var(--black);
    text-decoration: none;
  }
}
</style>
