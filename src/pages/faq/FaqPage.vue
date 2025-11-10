<template>
  <div class="faq">
    <IntroPages />

    <section class="faq__questions container">
      <BaseAccordion v-for="(item, index) in accordionItems" :key="index" :item="item" :id="index">
        <template #titles>
          <h2>{{ item.title }}</h2>
        </template>
        <template #content>
          <p>{{ item.content }}</p>
        </template>
      </BaseAccordion>
    </section>
  </div>
  <CallbackSection />
</template>

<script>
import IntroPages from '@widgets/intro-pages/IntroPages.vue'
import BaseAccordion from '@/shared/ui/BaseAccordion.vue'
import CallbackSection from '@/widgets/callback-section/CallbackSection.vue'

export default {
  name: 'FaqPage',
  components: {
    IntroPages,
    BaseAccordion,
    CallbackSection,
  },
  data() {
    return {
      accordionItems: [
        {
          title: 'Как сделать заказ?',
          content:
            'Оформить заказ можно через сайт: выберите необходимый товар, добавьте его в корзину и заполните свои контактные данные. Также вы можете оформить заказ по телефону или через электронную почту.',
        },
        {
          title: 'Могу ли я вернуть товар, если он мне не подошел?',
          content:
            'Да, возврат возможен в течение 14 дней при условии, что товар не использовался и сохранён товарный вид. Подробности возврата уточняйте у менеджера.',
        },
        {
          title: 'Какие гарантии предоставляются на вашу продукцию?',
          content:
            'На всю продукцию предоставляется официальная гарантия производителя, индивидуально для каждого товара в соответствии с условиями производителя.',
        },
        {
          title: 'Как осуществляется доставка и сколько это занимает времени?',
          content:
            'Доставка осуществляется по всей России через транспортные компании или курьерскую службу. Сроки и стоимость зависят от выбранного региона и объема заказа, подробности узнавайте у менеджера.',
        },
      ],
    }
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';

.faq {
  display: flex;
  flex-direction: column;
  gap: clamp(30px, 3.5vw, 70px);
  margin-bottom: var(--section-offset);

  &__questions {
    margin-bottom: var(--section-offset);
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include tablet {
      gap: 8px;
    }
  }

  &__item {
    font-weight: 400;
    @include fluid-text(16, 10);
  }
}
</style>
