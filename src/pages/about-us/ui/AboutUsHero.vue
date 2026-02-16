<template>
  <section class="about-us">
    <div class="about-us__body container">
      <BreadcrumbsList />
      <div class="about-us__content">
        <h1 class="about-us__title">
          Provodok - ваш надежный поставщик электротехнической продукции
        </h1>
        <p class="about-us__text">
          Мы обеспечиваем удобство и профессионализм в приобретении качественных электротоваров как
          для бытового, так и для промышленного применения. В нашем ассортименте широкий выбор
          продукции оптом и в розницу, а также персональный подход к подбору оборудования и
          поддержка на всех этапах покупки
        </p>
      </div>
    </div>
  </section>
</template>
<script>
import BreadcrumbsList from '@widgets/intro-pages/BreadcrumbsList.vue'
export default {
  name: 'AboutUsHero',
  components: {
    BreadcrumbsList,
  },
}
</script>
<style lang="scss" scoped>
@use '@/assets/styles/utils' as *;

.about-us {
  height: 85vh;
  max-height: 1080px;
  padding-top: 50px;
  padding-bottom: clamp(40px, 12vh, 120px);
  background-image: url('@/assets/images/about-us-back.webp');
  background-position: top;
  background-size: cover;

  @include tablet {
    height: 60vh;
  }

  &__body {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 40px;
  }

  &__content {
    height: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;

    @include mobile {
      grid-template-columns: 1fr;
    }
  }

  &__title {
    margin-right: -15%;
    font-weight: 500;
    @include fluid-text(64, 24);
    line-height: 110%;
    letter-spacing: -0.04em;
    color: var(--white);

    @include mobile {
      margin-right: 0;
    }
  }

  &__text {
    max-width: 55%;
    font-weight: 500;
    @include fluid-text(16, 10);
    color: var(--white);
    align-self: flex-end;

    @include tablet-bottom {
      max-width: 80%;
    }
  }
}
</style>

<style lang="scss">
.about-us {
  .breadcrumb__item {
    color: var(--white);
  }

  .breadcrumb__item:not(:last-child) a,
  .breadcrumb__item:not(:last-child) a::after {
    color: var(--blue-100) !important;
  }
}
</style>
