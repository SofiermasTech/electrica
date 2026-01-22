<template>
  <section class="hero container">
    <div class="hero__body">
      <!-- <div v-for="product in popularProduct" :key="product"> -->
      <div class="hero__top-sale">
        <BaseSlider
          :slides="popularProduct"
          :options="sliderHeroOptions"
          @swiper-ready="onHeroSwiperReady"
          @navigation-update="onHeroNavigationUpdate"
        >
          <template #default="{ item, index }">
            <BaseCardTopSale
              :product-id="item.productId"
              :image="item.img"
              theme="hero"
              :key="index"
              @toggle-favorite="$emit('toggle-favorite', $event)"
            />
          </template>
        </BaseSlider>
        <SliderArrow :swiper="heroSwiper" :is-beginning="heroIsBeginning" :is-end="heroIsEnd" />
      </div>
      <!-- <BaseCardTopSale :data="popularProduct" theme="hero" /> -->
      <BannerHero />
      <RouterLink to="/about-us" class="hero__block hero__block--about">
        <div class="hero__block-content">
          <h2 class="hero__block-title">О нас</h2>
          <div class="hero__block-bottom">
            <div class="hero__block-text">
              Ваш надежный поставщик электротоваров — современное оборудование для дома и бизнеса
            </div>
            <div class="hero__block-arrow">
              <BaseIcon name="ArrowUpRightIcon" />
            </div>
          </div>
        </div>
        <div class="hero__block-bottom-img">
          <img src="@/assets/images/hero-block-1.png" alt="" width="348" height="270" />
        </div>
      </RouterLink>
      <a href="/about-us#we-offer" class="hero__block hero__block--delivery">
        <div class="hero__block-content">
          <h2 class="hero__block-title">Доставка и оплата</h2>
          <div class="hero__block-bottom">
            <div class="hero__block-text">
              Быстрая доставка по всей России, удобные способы оплаты и грамотная консультация на
              каждом этапе заказа
            </div>
            <div class="hero__block-arrow">
              <BaseIcon name="ArrowUpRightIcon" />
            </div>
          </div>
        </div>
        <div class="hero__block-bottom-img">
          <img src="@/assets/images/hero-block-2.png" alt="" width="273" height="246" />
        </div>
      </a>
      <RouterLink to="/contacts" class="hero__block hero__block--contacts">
        <div class="hero__block-content">
          <h2 class="hero__block-title">Контакты</h2>
          <div class="hero__block-bottom">
            <div class="hero__block-text">
              Свяжитесь с нами для консультации, оформления заказа или индивидуального подбора
              электрики под ваши задачи
            </div>
            <div class="hero__block-arrow">
              <BaseIcon name="ArrowUpRightIcon" />
            </div>
          </div>
        </div>
        <div class="hero__block-bottom-img">
          <img src="@/assets/images/hero-block-3.png" alt="" width="328" height="235" />
        </div>
      </RouterLink>
      <RouterLink to="/faq" class="hero__block hero__block--faq">
        <div class="hero__block-content">
          <h2 class="hero__block-title">FAQ</h2>
          <div class="hero__block-bottom">
            <div class="hero__block-text">
              Ответы на самые частые вопросы по выбору, оплате и доставке электротоваров — просто и
              понятно
            </div>
            <div class="hero__block-arrow">
              <BaseIcon name="ArrowUpRightIcon" />
            </div>
          </div>
        </div>
        <div class="hero__block-bottom-img">
          <img src="@/assets/images/hero-block-4.png" alt="" width="365" height="298" />
        </div>
      </RouterLink>
    </div>
  </section>
</template>

<script>
import BaseCardTopSale from '@/shared/ui/BaseCardTopSale.vue'
import BannerHero from '@/widgets/promo-widget/BannerHero.vue'
import BaseSlider from '@/shared/ui/BaseSlider.vue'
import SliderArrow from '@widgets/slider-arrow/SliderArrow.vue'
import kc1 from '@/assets/images/kc-1.png'
import kc2 from '@/assets/images/kc-2.png'

export default {
  components: {
    BaseCardTopSale,
    BannerHero,
    BaseSlider,
    SliderArrow,
  },
  data() {
    return {
      popularProduct: [
        {
          productId: '01999092-81f3-7825-afb1-4e61e9cc5113',
        },
        {
          productId: '019bb623-bfc1-71a3-9f36-a0370de60d2f',
          img: kc2,
        },
        {
          productId: '019bb61d-25db-729a-b8c1-3b6731fe49ca',
          img: kc1,
        },
      ],
      heroSwiper: null,
      heroIsBeginning: true,
      heroIsEnd: false,
      sliderHeroOptions: {
        spaceBetween: 10,
        slidesPerView: 1,
        autoplay: true,
        loop: false,
        pagination: false,
      },
    }
  },
  methods: {
    onHeroSwiperReady(swiper) {
      this.heroSwiper = swiper
      this.heroIsBeginning = swiper.isBeginning
      this.heroIsEnd = swiper.isEnd
    },
    onHeroNavigationUpdate({ isBeginning, isEnd }) {
      this.heroIsBeginning = isBeginning
      this.heroIsEnd = isEnd
    },
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';

.hero {
  margin-top: 12px;
  margin-bottom: var(--section-offset);

  @media screen and (max-width: 720px) {
    margin-top: 0;
  }

  &__body {
    width: 100%;
    // max-height: 92vh;
    height: 100%;
    display: grid;
    grid-template-columns: repeat(4, minmax(173px, 422px));
    grid-template-rows: clamp(350px, 28vw, 530px) clamp(220px, 21vw, 380px);
    gap: 8px;

    @include tablet {
      gap: 6px;
    }

    @media screen and (max-width: 992px) {
      grid-template-rows: min(290px, 38vw) minmax(130px, 16vw) min(175px, 28vw);
    }

    @media screen and (max-width: 720px) {
      max-height: fit-content;
      grid-template-columns: repeat(2, minmax(173px, 422px));
      grid-template-rows: auto;
    }

    @media screen and (max-width: 560px) {
      max-height: fit-content;
      display: flex;
      flex-direction: column;
    }
  }

  &__top-sale {
    grid-column: span 3;
    position: relative;

    @media screen and (max-width: 992px) {
      grid-column: span 4;
    }

    @media screen and (max-width: 720px) {
      grid-column: span 2;
    }

    .base-slider {
      max-height: 100%;
      height: 100%;
      display: flex;

      .swiper-slide {
        max-height: 100%;
        height: 100%;
      }
    }

    .slider-arrow {
      position: absolute;
      bottom: 20px;
      right: 20px;
      z-index: 10;
    }
  }

  &__block {
    width: 100%;
    height: 100%;
    padding: clamp(12px, 1.5vw, 28px);
    background-color: var(--blue-0);
    border-radius: var(--br-block);
    text-decoration: none;
    color: inherit;
    position: relative;
  }

  .banner-hero {
    @media screen and (max-width: 992px) {
      grid-column: span 4;
    }

    @media screen and (max-width: 720px) {
      grid-column: span 2;
    }
  }

  &__block--delivery,
  &__block--contacts,
  &__block--faq,
  &__block--about {
    overflow: hidden;

    @media screen and (max-width: 720px) {
      padding: 20px;
      min-height: min(200px, 22vh);
    }

    .hero__block-content {
      // height: auto;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      z-index: 3;
    }

    .hero__block-title {
      font-weight: 500;
      @include fluid-text(36, 16);
      line-height: 110%;
      letter-spacing: -0.04em;
      color: var(--blue);

      @include tablet-bottom {
        max-width: 60%;
        // font-size: 16px;
      }

      @include mobile {
        font-size: 20px;
      }
    }

    .hero__block-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      // position: relative;
      z-index: 3;
    }

    .hero__block-text {
      @include fluid-text(16, 10);

      @include mobile {
        max-width: 70%;
      }
    }

    .hero__block-arrow {
      flex-shrink: 0;
      border: 1px solid var(--blue-0);
      border-radius: 50%;
      width: 70px;
      height: 70px;
      background-color: var(--white);
      display: flex;
      align-items: center;
      justify-content: center;

      @include laptop {
        width: 50px;
        height: 50px;
      }

      @include tablet {
        width: 36px;
        height: 36px;
      }

      @include tablet-bottom {
        position: absolute;
        top: 0;
        right: 0;
      }

      @include mobile {
        position: static;
        width: 50px;
        height: 50px;
      }

      svg {
        width: 10px;
        height: 10px;
        color: var(--blue);

        @include tablet {
          width: 8px;
          height: 8px;
        }
      }
    }

    .hero__block-bottom-img {
      position: absolute;
      bottom: 0;
      left: 0;

      @include mobile {
        left: 55%;
        width: 70%;
      }

      img {
        object-fit: contain;
        transform: translateY(100%);
        transition: 0.5s;

        @include tablet {
          max-width: 75%;
        }
      }
    }

    &:hover {
      .hero__block-bottom-img img {
        transform: translateY(0);
        transition: 0.5s;
      }
    }
  }
}
</style>
