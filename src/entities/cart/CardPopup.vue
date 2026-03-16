<script setup>
import ProductQuantity from '@/shared/ui/ProductQuantity.vue'
import { IMAGE_BASE_URL } from '@/api'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BaseIcon from '@/shared/ui/BaseIcon.vue'
import LoadingSpinner from '@/shared/ui/LoadingSpinner.vue'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  isDeleting: {
    type: Boolean,
    default: false,
  },
})

// console.log(props.item)
const route = useRoute()
const emit = defineEmits(['remove'])

const isCartPage = computed(() => route.path.startsWith('/cart'))

const imageUrl = computed(() => {
  if (!props.item.images || props.item.images.length === 0) return ''
  return `${IMAGE_BASE_URL}${props.item.images[0]}`
})

function removeItem() {
  emit('remove', props.item.id)
}
</script>

<template>
  <RouterLink :to="{ name: 'ProductPage', params: { id: item.id } }">
    <article class="popup-card" :class="{ 'cart-card': isCartPage }">
      <div class="popup-card__img">
        <img
          v-if="imageUrl"
          :src="imageUrl"
          :alt="props.item.name"
          loading="lazy"
          width="68"
          height="68"
        />
        <div v-else class="product-card__img-empty">
          <BaseIcon name="ImageEmptyIcon" />
        </div>
      </div>
      <div class="popup-card__info">
        <p class="popup-card__text">{{ props.item.name }}</p>
        <p class="popup-card__price">
          {{ (props.item.price * props.item.quantity).toLocaleString('ru-RU') }} ₽
        </p>
        <div class="popup-card__btn-wrapper">
          <ProductQuantity
            :class="{ 'popup-card__quantity': !isCartPage }"
            :product-id="props.item.id"
            :initial-quantity="props.item.quantity"
          />
          <button class="popup-card__btn-del" type="button" @click.stop.prevent="removeItem">
            <LoadingSpinner v-if="isDeleting" />
            <BaseIcon v-if="!isCartPage && !isDeleting" name="DeletedIcon" />
            <span
              v-if="isCartPage && !isDeleting"
              class="popup-card__btn-del popup-card__btn-del--text"
            >
              Удалить
            </span>
          </button>
        </div>
      </div>
    </article>
  </RouterLink>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

a {
  text-decoration: none;
  color: inherit;
  .popup-card {
    width: 100%;
    padding: 16px;
    border: 1px solid var(--blue-100);
    border-radius: var(--br-btn);
    display: flex;
    gap: 12px;
    cursor: pointer;

    @include tablet {
      padding: 12px;
    }

    @include mobile {
      padding: 8px;
    }

    &__img {
      flex-shrink: 0;
      border: 1px solid var(--blue-0);
      border-radius: 10px;
      width: 68px;
      height: 68px;
      display: flex;
      align-items: center;
      justify-content: center;

      img {
        width: 100%;
        max-height: 68px;
        height: 100%;
        object-fit: contain;
        object-position: center;
        border-radius: 10px;
      }
    }

    &__info {
      width: 100%;
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      gap: 16px;
    }

    &__text {
      grid-column: span 2;
      font-weight: 500;
      @include fluid-text(20, 10);
    }

    &__price {
      font-weight: 600;
      @include fluid-text(20, 12);
      color: var(--blue);
    }

    &__btn-wrapper {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 16px;

      @include tablet-bottom {
        gap: 8px;
      }
    }

    &__quantity {
      border: none;

      .product-quantity__btn {
        width: 24px;
        height: 24px;
        font-weight: 600;

        @include tablet-bottom {
          width: 20px;
          height: 20px;
        }
      }

      .product-quantity__value {
        font-weight: 600;
        font-size: 12px;

        @include tablet-bottom {
          font-size: 10px;
        }
      }
    }

    &__btn-del {
      flex-shrink: 0;
      padding: 0;
      min-width: 20px;
      width: fit-content;
      height: 20px;
      background-color: transparent;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--grey-200);

      svg {
        width: 20px;
        height: 20px;
      }

      &--text {
        @include fluid-text(16, 10);
        text-decoration: underline;
        text-underline-offset: 5px;
        text-decoration-skip-ink: none;
        text-align: center;
        color: var(--blue);
      }

      .loading-spinner {
        width: 10px;
        height: 10px;
        position: static;
        transform: none;

        span {
          width: 10px;
          height: 10px;
          border: 2px solid transparent;
          border-right-color: var(--blue-300);
        }
      }
    }

    &.cart-card {
      gap: 20px;

      .popup-card__info {
        grid-template-columns: 2.3fr 1fr;
        align-items: flex-start;
        gap: 16px;

        @include mobile {
          grid-template-areas:
            'name del'
            'count price';
        }
      }

      .popup-card__img {
        width: 110px;
        height: 110px;

        @include laptop {
          width: 90px;
          height: 90px;
        }

        @include mobile {
          width: 60px;
          height: 60px;
        }
      }

      .popup-card__text {
        grid-column: span 1;

        @include mobile {
          grid-area: name;
        }
      }

      .popup-card__price {
        justify-self: flex-end;
        @include fluid-text(24, 14);

        @include mobile {
          grid-area: price;
          align-self: center;
        }
      }

      .popup-card__btn-wrapper {
        grid-column: span 2;
        margin: 0;
        width: 100%;
        justify-content: space-between;
        align-items: flex-end;
        align-self: flex-end;

        @include mobile {
          display: contents;
        }
      }

      .product-quantity {
        max-width: clamp(130px, 8vw, 160px);
        width: 100%;

        @include mobile {
          grid-area: count;
        }
      }

      .popup-card__btn-del {
        @include mobile {
          grid-area: del;
          justify-self: end;
        }
      }
    }
  }
}
</style>
