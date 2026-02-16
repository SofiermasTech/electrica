<template>
  <div class="info-delivery">
    <div class="info-delivery__wrapper">
      <h4>Доставка</h4>
      <p>
        Доставка по России и в другие города осуществляется через транспортные компании (СДЭК,
        Деловые линии, ПЭК и др.) или Почтой России — надёжно, удобно и с отслеживанием.
        <br />
        По городу возможна быстрая доставка курьером или наёмным транспортом — как нашими силами,
        так и через профессиональные службы, с минимальными сроками и стоимостью.
      </p>
    </div>
    <div class="info-delivery__wrapper">
      <h4>Оплата</h4>
      <p>
        Сформируйте заказ на нашем сайте — менеджер свяжется с вами для подтверждения оплаты и
        уточнения деталей
      </p>
    </div>
  </div>
</template>

<script setup>
defineOptions({ name: 'InfoDelivery' })
</script>

<style lang="scss">
.info-delivery {
  display: flex;
  flex-direction: column;
  gap: 36px;

  &__wrapper {
    display: flex;
    flex-direction: column;
    gap: 16px;

    h4 {
      font-weight: 600;
      font-size: 14px;
    }

    p {
      font-weight: 400;
      font-size: 14px;
    }
  }
}
</style>
