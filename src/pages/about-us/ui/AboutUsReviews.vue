<template>
  <section class="reviews container">
    <div class="reviews__top">
      <h2 class="reviews__title h2">Отзывы наших&nbsp;клиентов</h2>
      <SliderArrow :swiper="reviewSwiper" :is-beginning="reviewIsBeginning" :is-end="reviewIsEnd" />
    </div>
    <BaseSlider
      :slides="reviewSlides"
      :options="reviewOptions"
      @swiper-ready="onReviewsSwiperReady"
      @navigation-update="onReviewsNavigationUpdate"
    >
      <template #default="{ item }">
        <div class="reviews__slide">
          <p class="reviews__slide-name">{{ item.name }}</p>
          <span class="reviews__slide-date">{{ item.job }}</span>
          <p class="reviews__slide-text">{{ item.text }}</p>
        </div>
      </template>
    </BaseSlider>
  </section>
</template>

<script>
import SliderArrow from '@widgets/slider-arrow/SliderArrow.vue'
import BaseSlider from '@/shared/ui/BaseSlider.vue'

export default {
  name: 'AboutUsReviews',
  components: {
    SliderArrow,
    BaseSlider,
  },
  data() {
    return {
      reviewSwiper: null,
      reviewIsBeginning: true,
      reviewIsEnd: false,
      reviewSlides: [
        {
          name: 'Дмитрий Васильев',
          job: '25 сентября 2025',
          text: 'Нашёл самые дешевые цены на кабельные колодцы именно здесь, да ещё и из наличия. Быстрая отправка и цена действительно лучшая на рынке.',
        },
        {
          name: 'Максим Жуков',
          job: '7 мая 2025',
          text: 'Заказал провод, доставили очень быстро. Упаковка надежная, товар пришёл в отличном состоянии, что приятно удивило. Особенно понравилось внимательное отношение к клиенту и грамотная помощь на всех этапах заказа. Теперь знаю, где можно заказать качественные материалы с гарантией и без задержек.',
        },
        {
          name: 'Королева Александра',
          job: '18 апреля 2025',
          text: 'Оформила заказ на провод — доставили быстрее, чем ожидала. Всё аккуратно упаковано, провод в полном порядке, работает отлично. Очень довольна сервисом и качеством товара, буду заказывать ещё.',
        },
        {
          name: 'Виктория Новикова',
          job: '10 апреля 2025',
          text: 'Было очень удобно — просто предоставила бумажку от прораба, и специалисты сами подобрали все электроустановочные изделия. Это сэкономило много времени!',
        },
        {
          name: 'Елена Морозова',
          job: '14 марта 2025',
          text: 'Очень довольна консультацией и поддержкой. Помогли подобрать нужное оборудование и подробно ответили на все вопросы, уделили время каждому моему сомнению. Такой подход вселяет уверенность в правильном выборе.',
        },
      ],
      reviewOptions: {
        loop: false,
        slidesPerView: 4,
        spaceBetween: 8,
        autoplay: false,
        pagination: false,
        breakpoints: {
          320: {
            slidesPerView: 1.4,
          },
          400: {
            slidesPerView: 1.6,
          },

          490: {
            slidesPerView: 2.2,
          },
          700: {
            slidesPerView: 3.2,
          },
          800: {
            slidesPerView: 3.5,
          },
          821: {
            slidesPerView: 4,
          },
        },
      },
    }
  },
  methods: {
    onReviewsSwiperReady(swiper) {
      this.reviewSwiper = swiper
      this.reviewIsBeginning = swiper.isBeginning
      this.reviewIsEnd = swiper.isEnd
    },
    onReviewsNavigationUpdate({ isBeginning, isEnd }) {
      this.reviewIsBeginning = isBeginning
      this.reviewIsEnd = isEnd
    },
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';

.reviews {
  padding-top: clamp(40px, 7.5vh, 70px);
  padding-bottom: clamp(50px, 9vh, 80px);
  display: flex;
  flex-direction: column;
  gap: clamp(30px, 2.5vw, 50px);

  &__top {
    display: flex;
    justify-content: space-between;

    @include tablet-bottom {
      padding-inline: var(--container-padding-y);
    }
  }

  &__title {
  }

  &__slide {
    border-radius: var(--br-block);
    padding: 24px;
    background-color: var(--white);
    height: fit-content;

    @include tablet-bottom {
      padding: 20px;
    }
  }

  &__slide-name {
    font-weight: 500;
    @include fluid-text(16, 12);
  }

  &__slide-date {
    margin-block: 8px 16px;
    display: block;
    @include fluid-text(16, 10);
    color: var(--grey-200);

    @include tablet {
      margin-block: 8px 12px;
    }
  }

  &__slide-text {
    @include fluid-text(16, 10);
  }

  .slider-arrow {
    @include mobile {
      display: none;
    }
  }

  &.container {
    @include tablet-bottom {
      max-width: 100%;
      padding-inline: 0;
      margin: 0;
    }
  }

  .base-slider {
    width: 100%;
    .swiper-wrapper {
      @include tablet-bottom {
        padding-inline: 20px;
      }
    }
  }
}
</style>
