<template>
  <footer class="footer">
    <!-- <div class="footer__top-line">
      <Vue3Marquee
        v-if="isMobile"
        :clone="true"
        :duration="30"
        :pauseOnHover="true"
        class="footer__benf-list"
      >
        <div v-for="(item, index) in items" :key="index" class="footer__benf-list-item">
          <p>{{ item.text }}</p>
          <span></span>
        </div>
      </Vue3Marquee>
      <ul v-else class="footer__benf-list">
        <li v-for="(item, index) in items" :key="index" class="footer__benf-list-item">
          <p>{{ item.text }}</p>
          <span></span>
        </li>
      </ul>
    </div> -->
    <div class="footer__center">
      <div class="container">
        <div class="footer__content">
          <div class="footer__content-left">
            <div class="footer__office">
              <p class="footer__office-text">Время консультаций<br />и обработки заказов</p>
              <address class="footer__office-address">
                <!-- <p>Краснодар, ул. Солнечная, д. 4/Б, пом. 14/1</p> -->
                <time :datetime="`${contactDataTime}`">{{ contactHours }}</time>
                <!-- <time datetime="T10:00-16:00">Сб-Вс: 10:00 - 16:00</time> -->
              </address>
            </div>
            <div class="footer__contacts">
              <a class="footer__contact-tel" :href="`tel:${contactNumber}`">{{ contactNumber }}</a>
              <a class="footer__contact-mail" :href="`mailto:${contactEmail}`">
                {{ contactEmail }}
              </a>
            </div>
          </div>
          <div class="footer__content-right">
            <nav class="footer__nav">
              <div class="footer__nav-wrapper">
                <p class="footer__nav-title">Каталог товаров</p>
                <ul class="footer__nav-list">
                  <li v-for="cat in categories" :key="cat" class="footer__nav-item">
                    <RouterLink :to="`/catalog/${cat.slug}`">{{ cat.name }}</RouterLink>
                  </li>
                </ul>
              </div>
              <div class="footer__nav-wrapper">
                <p class="footer__nav-title">Основные разделы</p>
                <ul class="footer__nav-list">
                  <li class="footer__nav-item" v-for="link in navLinks" :key="link.key">
                    <RouterLink :to="link.path">{{ link.name }}</RouterLink>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </div>
    <div class="footer__bottom">
      <div class="container">
        <div class="footer__bottom-content">
          <p class="footer__copyright-text">Copyright © provodok</p>
          <RouterLink class="footer__copyright-link" to="/privacy">
            Политика конфиденциальности
          </RouterLink>
          <div class="footer__leadstudio">
            <p class="footer__leadstudio-text">Разработка</p>
            <a href="https://lead-studio.pro/" target="_blank">
              <img
                src="@/assets/images/icons/leadStudio.svg"
                alt="leadstudio"
                width="130"
                height="25"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import { useCatalogStore } from '@/shared/stores/catalog.js'
import { navLinks } from '@/shared/config/navLinks.js'
import {
  contactNumber,
  contactEmail,
  contactHours,
  contactDataTime,
} from '@/shared/config/contactsData.js'
// import { Vue3Marquee } from 'vue3-marquee'

export default {
  components: {
    // Vue3Marquee,
  },
  data() {
    return {
      catalogStore: useCatalogStore(),
      contactNumber,
      contactEmail,
      contactHours,
      contactDataTime,
      isMobile: window.innerWidth <= 730,
      items: [
        { text: '7 лет на рынке' },
        { text: 'Дистрибьютор проф. оборудования' },
        { text: 'Удобная оплата и доставка по РФ' },
        { text: 'Гарантия и собственный сервисный центр' },
      ],
    }
  },
  computed: {
    categories() {
      // console.log(this.catalogStore.getCategories)
      return this.catalogStore.getCategories
    },
    navLinks() {
      return navLinks
    },
  },
  methods: {
    handleResize() {
      this.isMobile = window.innerWidth <= 730
    },
  },
  mounted() {
    window.addEventListener('resize', this.handleResize)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize)
  },
}
</script>
<style lang="scss">
@import '@/assets/styles/utils.scss';

.footer {
  &__top-line {
    width: 100%;
    padding: 32px;
    background-color: var(--blue);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;

    @include tablet {
      padding: 20px 0;
    }
  }

  &__benf-list {
    max-width: 1400px;
    width: 100%;
    color: var(--white);
    display: flex;
    justify-content: center;
    gap: 20px;

    @include tablet {
      gap: 10px;
    }

    @media screen and (max-width: 730px) {
      max-width: fit-content;
      flex-shrink: 0;
      display: inline-flex;
    }
  }

  &__benf-list-item {
    display: flex;
    align-items: center;
    gap: 20px;
    font-weight: 600;
    @include fluid-text(16, 10);

    @include tablet {
      gap: 10px;
    }

    @media screen and (max-width: 730px) {
      max-width: fit-content;
      flex-shrink: 0;
      margin-right: 10px;
    }

    p {
      margin: 0;
    }

    span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background-color: var(--white);

      @include tablet {
        width: 4px;
        height: 4px;
      }
    }

    &:last-child {
      span {
        display: none;

        @media screen and (max-width: 730px) {
          display: inline;
        }
      }
    }
  }

  &__center {
    background-color: var(--blue-0);
    padding-top: clamp(30px, 3.5vw, 70px);
  }

  &__content {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;

    @include mobile {
      grid-template-columns: 1fr;
    }
  }

  &__content-left,
  &__content-right {
    background-color: var(--white);
  }

  &__content-left {
    padding: clamp(20px, 1.5vw, 32px);
    border-radius: clamp(14px, 1vw, 20px);
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    @include mobile {
      height: min(32vh, 250px);
    }
  }

  &__office {
  }

  &__office-text {
    margin-bottom: 16px;
    font-weight: 500;
    @include fluid-text(16, 10);
    color: var(--grey-200);

    @include tablet-bottom {
      margin-bottom: 12px;
    }
  }

  &__office-address {
    display: flex;
    flex-direction: column;
    gap: 8px;

    p {
      margin: 0;
      font-weight: 600;
      @include fluid-text(20, 12);
    }

    time {
      font-weight: 500;
      @include fluid-text(20, 12);

      @include mobile {
        font-weight: 400;
      }
    }
  }

  &__contacts {
    display: flex;
    flex-direction: column;
    gap: 12px;

    a {
      text-decoration: none;
    }
  }

  &__contact-tel {
    font-weight: 500;
    @include fluid-text(32, 24);
    line-height: 110%;
    letter-spacing: -0.04em;
    color: var(--blue);
  }

  &__contact-mail {
    font-weight: 600;
    @include fluid-text(24, 14);
    line-height: 110%;
    color: var(--grey-200);
  }

  &__content-right {
    padding: clamp(20px, 1.5vw, 32px);
    border-radius: clamp(14px, 1vw, 20px);
    padding-right: 10%;

    @include mobile {
      padding-right: 20px;
    }
  }

  &__nav {
    margin-bottom: 30px;
    display: flex;
    justify-content: flex-start;
    gap: clamp(24px, 5vw, 100px);

    @include mobile {
      margin-bottom: 0;
    }
  }

  &__nav-wrapper {
    max-width: 260px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__nav-title {
    font-weight: 600;
    @include fluid-text(24, 14);
    line-height: 110%;
    color: var(--black);
  }

  &__nav-list {
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    gap: 15px;
  }

  &__nav-item {
    font-weight: 500;
    @include fluid-text(16, 10);

    a {
      color: var(--grey-200);
      text-decoration: none;
    }
  }

  &__bottom {
    background-color: var(--blue-0);
    padding-block: 30px;

    @media screen and (max-width: 720px) {
      padding-bottom: 100px;
    }
  }

  &__bottom-content {
    display: flex;
    justify-content: space-between;
    align-items: center;

    @include mobile {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }
  }

  &__copyright-text {
    font-weight: 400;
    @include fluid-text(16, 10);
    text-transform: uppercase;
    color: var(--black);
  }

  &__copyright-link {
    font-weight: 400;
    @include fluid-text(16, 10);
    color: var(--black);
  }

  &__leadstudio {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__leadstudio-text {
    font-weight: 400;
    @include fluid-text(16, 10);
    text-transform: uppercase;
    color: var(--black);
  }
}

@keyframes line-1 {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}

@keyframes line-2 {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-200%);
  }
}
</style>
