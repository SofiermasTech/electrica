<template>
  <section class="popular-categories container">
    <div class="popular-categories__top">
      <h2 class="popular-categories__top-title h2">Популярные категории</h2>
    </div>
    <div class="popular-categories__content">
      <div class="popular-categories__left">
        <BaseCardTopSale
          :data="popularCategory"
          theme="categories"
          :active-category="activeCategory"
        />
      </div>
      <div class="popular-categories__right">
        <ul class="popular-categories__list">
          <li
            class="popular-categories__item"
            v-for="item in popularCategory"
            :key="item.id"
            :class="{ active: activeCategory === item.name }"
            @click="selectCategory(item.name)"
          >
            <h3 class="popular-categories__item-title">{{ item.name }}</h3>
            <div class="popular-categories__item-info">
              <span>больше 500 товаров</span>
              <div>
                <BaseIcon :name="item.icon" />
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script>
import { useCatalogStore } from '@/shared/stores/catalog'
import BaseCardTopSale from '@/shared/ui/BaseCardTopSale.vue'

export default {
  name: 'HomePopularCat',
  components: {
    BaseCardTopSale,
  },
  data() {
    return {
      catalogStore: useCatalogStore(),
      activeCategory: 'Кабели и провода',
      // popularCategoryIcon: [
      //   {
      //     id: '01998740-bf65-7363-a664-75b299a8cc1c',
      //     title: 'Кабели и провода',
      //     // icon: 'CabelIcon',
      //     productId: '01999092-81f3-7825-afb1-4e61e9cc5113',
      //   },
      //   {
      //     id: '01998740-d8c7-783f-975c-b16226417fc3',
      //     title: 'Автоматические выключатели, УЗО, дифавтоматы',
      //     // icon: 'ElectroIcon',
      //     productId: '01999092-81f3-7825-afb1-4e61e9cc5113',
      //   },
      //   {
      //     id: '01998740-f363-7cfa-ad18-4fcd7f957515',
      //     title: 'Розетки, выключатели',
      //     icon: 'SvetiIcon',
      //     productId: '01999092-81f3-7825-afb1-4e61e9cc5113',
      //   },
      //   {
      //     id: '01998741-0b01-73f4-b483-ccf5de1efb08',
      //     title: 'Светильники, лампы',
      //     icon: 'RozetIcon',
      //     productId: '01999092-81f3-7825-afb1-4e61e9cc5113',
      //   },
      //   // {
      //   //   id: 5,
      //   //   title: 'Теплый пол',
      //   //   icon: 'WarmFloorIcon',
      //   //   productId: 10,
      //   // },
      // ],
    }
  },

  computed: {
    popularCategory() {
      const category = this.catalogStore.getCategories
      const popularCat = category.map((item) => ({
        id: item.id,
        name: item.name,
        product: this.catalogStore.getProductById(item.bestProductId),
        icon:
          item.slug.slice(0, 1).toUpperCase() + item.slug.slice(1, 5) + 'Icon' ||
          'DefaultCategoryIcon',
      }))
      return popularCat.slice(0, 5)
    },
  },

  methods: {
    selectCategory(title) {
      this.activeCategory = title
    },
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';

.popular-categories {
  margin-bottom: var(--section-offset);
  display: flex;
  flex-direction: column;
  gap: 24px;

  &__content {
    width: 100%;
    // height: 52vh;
    // height: 550px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;

    @include mobile {
      display: flex;
      flex-direction: column-reverse;
      height: fit-content;
    }
  }

  .top-sale__wrapper {
    max-width: 60%;

    @include tablet {
      max-width: 100%;
      width: 100%;
      padding: 0;
    }
  }

  .top-sale__title {
    font-weight: 500;
    @include fluid-text(28, 16);
    line-height: 110%;
    letter-spacing: -0.04em;

    @include tablet {
      max-width: 65%;
    }

    @include mobile {
      max-width: 100%;
      font-size: 20px;
    }
  }

  .top-sale__block-img {
    @include tablet {
      position: absolute;
      right: 0;
      top: 50px;
      max-height: 250px;
      max-width: 185px;

      img {
        max-height: 250px;
      }
    }

    @include tablet-bottom {
      top: 40px;
      max-height: 170px;

      img {
        max-height: 170px;
      }
    }

    @include mobile {
      position: static;
      max-height: 230px;

      img {
        max-height: 230px;
      }
    }
  }

  &__left {
    min-height: clamp(310px, 33vw, 540px);
    height: 100%;

    @include mobile {
      min-height: auto;
    }
  }

  &__right {
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__item {
    padding: 16px 20px;
    border: 1px solid var(--grey-100);
    border-radius: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 32px;
    cursor: pointer;
    transition: 0.3s;

    @include tablet {
      padding: 10px 14px;
    }

    .popular-categories__item-info {
      svg {
        color: var(--grey-200);
      }
    }

    @include hover {
      background-color: var(--blue);

      .popular-categories__item-title,
      span {
        color: var(--white);
      }

      .popular-categories__item-info {
        div {
          background-color: var(--white);
        }
      }
    }

    &.active {
      background-color: var(--blue);
      transition: 0.3s;

      .popular-categories__item-title,
      span {
        color: var(--white);
      }

      .popular-categories__item-info div {
        background-color: var(--white);
      }
    }
  }

  &__item-title {
    font-weight: 500;
    @include fluid-text(28, 14);
    line-height: 110%;
    letter-spacing: -0.04em;

    @include mobile {
      font-size: 16px;
    }
  }

  &__item-info {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 16px;

    span {
      font-weight: 600;
      font-size: 12px;
      color: var(--grey-200);

      @include tablet-bottom {
        font-size: 10px;
        font-weight: 500;
      }
    }

    div {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      background-color: var(--grey-100);
      display: flex;
      align-items: center;
      justify-content: center;

      @include laptop-bottom {
        width: 50px;
        height: 50px;
      }

      @include tablet-bottom {
        width: 36px;
        height: 36px;

        svg {
          width: 12px;
          height: 12px;
        }
      }
    }
  }
}
</style>
