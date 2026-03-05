<script setup>
import { useCatalogStore } from '@/shared/stores/catalog.js'
import { computed, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'CatalogFilters' })

const props = defineProps({
  category: { type: String, default: null },
  products: { type: Array, default: () => [] },
  isLoading: { type: Boolean, default: false },
  resetKey: { type: String, default: null },
})

const emit = defineEmits(['apply-filters', 'close'])
const catalogStore = useCatalogStore()

const filterStates = ref({
  brand: true,
  price: true,
})
const selectedBrands = ref([])
const selectedAttributes = ref({})
const priceFrom = ref(null)
const priceTo = ref(null)

function sortAttributeValues(values) {
  const valuesArray = [...values]

  const isNumeric = valuesArray.every((v) => !isNaN(v))

  if (isNumeric) {
    return valuesArray.sort((a, b) => Number(a) - Number(b))
  }

  return valuesArray.sort((a, b) => String(a).localeCompare(String(b), 'ru'))
}

const availableBrands = computed(() => {
  const brands = [...new Set(props.products.map((product) => product.brand))]
  return brands.filter((brand) => brand && brand.trim() !== '')
})

const availableAttributes = computed(() => {
  if (!props.category) return

  const categories = catalogStore.getCategories
  const currentCat = categories.find((c) => c.slug === props.category)

  return currentCat.attributes
})

const availableAttributesValue = computed(() => {
  const result = {}

  availableAttributes.value.forEach((attr) => {
    result[attr.code] = {
      name: attr.name,
      values: new Set(),
    }
  })

  props.products.forEach((product) => {
    product.attributes.forEach((pAttr) => {
      const categoryAttr = availableAttributes.value.find((a) => a.name === pAttr.name)

      if (categoryAttr && pAttr.value !== null && pAttr.value !== undefined && pAttr.value !== '') {
        if (typeof pAttr.value === 'boolean') {
          result[categoryAttr.code].values.add(pAttr.value ? 'да' : 'нет')
        } else {
          result[categoryAttr.code].values.add(pAttr.value)
        }
      }
    })
  })

  Object.keys(result).forEach((code) => {
    result[code].values = sortAttributeValues(Array.from(result[code].values))
  })

  return result
})

const maxPrice = computed(() => catalogStore.currentMaxPrice)

watch(
  availableAttributes,
  (newAttrs) => {
    if (newAttrs && newAttrs.length > 0) {
      initDynamicFilters()
    }
  },
  { immediate: true },
)
watch(
  () => props.resetKey,
  () => {
    resetFilters()
  },
)

function initDynamicFilters() {
  if (!availableAttributes.value) return

  availableAttributes.value.forEach((attr) => {
    if (!selectedAttributes.value[attr.code]) {
      selectedAttributes.value[attr.code] = []
    }
  })
}

function toggleFilter(filterId) {
  filterStates.value[filterId] = !filterStates.value[filterId]
}

async function applyFilters() {
  let fromValue = priceFrom.value !== null ? Number(priceFrom.value) : null
  let toValue = priceTo.value !== null ? Number(priceTo.value) : null

  let finalFrom = fromValue
  let finalTo = toValue

  if (finalFrom !== null && finalTo !== null && finalFrom > finalTo) {
    ;[finalFrom, finalTo] = [finalTo, finalFrom]
  }

  const filters = {
    brands: [...selectedBrands.value],
    priceFrom: finalFrom,
    priceTo: finalTo,
    dynamicFilters: {},
  }

  if (availableAttributes.value) {
    availableAttributes.value.forEach((attr) => {
      const selectedValues = selectedAttributes.value[attr.code] || []

      if (selectedValues.length > 0) {
        if (attr.dataType === 'number') {
          const numericValues = selectedValues.map((v) => parseFloat(v))

          const min = Math.min(...numericValues)
          const max = Math.max(...numericValues)
          filters.dynamicFilters[`${attr.code}_min`] = min
          filters.dynamicFilters[`${attr.code}_max`] = max
        } else {
          filters.dynamicFilters[attr.code] = selectedValues
        }
      }
    })
  }

  window.scrollTo({
    top: 200,
    behavior: 'smooth',
  })
  emit('apply-filters', filters)
  closePopup()
}

function resetFilters() {
  selectedBrands.value = []

  if (availableAttributes.value) {
    availableAttributes.value.forEach((attr) => {
      selectedAttributes.value[attr.code] = []
    })
  }

  priceFrom.value = null
  priceTo.value = null
  emit('apply-filters', {
    brands: [],
    priceFrom: null,
    priceTo: null,
    dynamicFilters: {},
  })
  // this.catalogStore.loadProducts()
}

function closePopup() {
  emit('close')
}

onMounted(() => {
  initDynamicFilters()
})
</script>

<template>
  <div class="aside-filters">
    <div class="aside-filters__wrapper">
      <div class="aside-filters__item" v-show="availableBrands.length > 0">
        <div class="aside-filters__item-heading" @click="toggleFilter('brand')">
          <h3 class="aside-filters__item-title">Бренд</h3>
          <span
            class="aside-filters__item-arrow select-arrow"
            :class="{ 'arrow-open': filterStates.brand }"
          >
            <BaseIcon name="SelectArrowIcon" />
          </span>
        </div>
        <div class="aside-filters__item-content" v-show="filterStates.brand">
          <ul class="aside-filters__list">
            <li
              class="aside-filters__list-item"
              v-for="brand in availableBrands.sort()"
              :key="brand"
            >
              <label class="aside-filters__list-item-label">
                <input type="checkbox" :value="brand" v-model="selectedBrands" />
                <span class="aside-filters__list-item-check">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 12 9">
                    <path
                      fill="#fff"
                      d="M11.864.655a.499.499 0 0 1-.021.707l-7.93 7.474a.6.6 0 0 1-.839-.016L.394 6.1a.5.5 0 0 1 .712-.702L3.512 7.84 11.157.634a.5.5 0 0 1 .707.021Z"
                    />
                  </svg>
                </span>
                <p>{{ brand }}</p>
              </label>
            </li>
          </ul>
        </div>
      </div>
      <div
        class="aside-filters__item"
        v-show="
          availableAttributesValue.length > 0 ||
          availableAttributesValue[attr.code]?.values.length > 0
        "
        v-for="(attr, index) in availableAttributes"
        :key="index"
      >
        <div class="aside-filters__item-heading" @click="toggleFilter(attr.code)">
          <h3 class="aside-filters__item-title">
            {{ attr.name }} <span v-if="attr?.unit">({{ attr?.unit }})</span>
          </h3>
          <span
            class="aside-filters__item-arrow select-arrow"
            :class="{ 'arrow-open': filterStates[attr.code] }"
          >
            <BaseIcon name="SelectArrowIcon" />
          </span>
        </div>
        <div class="aside-filters__item-content" v-show="filterStates[attr.code]">
          <ul class="aside-filters__list">
            <li v-for="val in availableAttributesValue[attr.code]?.values" :key="val">
              <label class="aside-filters__list-item-label">
                <input
                  type="checkbox"
                  :value="val"
                  :id="`${attr.code}-${val}`"
                  v-model="selectedAttributes[attr.code]"
                />
                <span class="aside-filters__list-item-check">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 12 9">
                    <path
                      fill="#fff"
                      d="M11.864.655a.499.499 0 0 1-.021.707l-7.93 7.474a.6.6 0 0 1-.839-.016L.394 6.1a.5.5 0 0 1 .712-.702L3.512 7.84 11.157.634a.5.5 0 0 1 .707.021Z"
                    />
                  </svg>
                </span>
                <p>{{ val }}</p>
              </label>
            </li>
          </ul>
        </div>
      </div>
      <div class="aside-filters__item">
        <div class="aside-filters__item-heading" @click="toggleFilter('price')">
          <h3 class="aside-filters__item-title">Цена</h3>
          <span
            class="aside-filters__item-arrow select-arrow"
            :class="{ 'arrow-open': filterStates.price }"
          >
            <BaseIcon name="SelectArrowIcon" />
          </span>
        </div>
        <div class="aside-filters__item-content" v-show="filterStates.price">
          <div class="aside-filters__options-btn">
            <label class="aside-filters__label-price">
              <div class="aside-filters__price">
                <span class="aside-filters__price-from">от</span>
                <input
                  id="price-from"
                  class="filter-input"
                  type="text"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  placeholder="0"
                  minlength="2"
                  v-model.number="priceFrom"
                />
                <span class="aside-filters__price-coin">₽</span>
              </div>
            </label>
            <label class="aside-filters__label-price">
              <div class="aside-filters__price">
                <span class="aside-filters__price-to">до</span>
                <input
                  id="price-to"
                  class="filter-input"
                  type="text"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  :placeholder="maxPrice || 99999"
                  minlength="2"
                  v-model.number="priceTo"
                />
                <span class="aside-filters__price-coin">₽</span>
              </div>
            </label>
          </div>
        </div>
      </div>
      <div class="aside-filters__btn-wrapper">
        <base-button
          class="aside-filters__btn-submit"
          type="button"
          :is-loading="isLoading"
          @click="applyFilters"
        >
          <span>Применить</span>
        </base-button>
        <button class="aside-filters__btn-reset" type="reset" @click="resetFilters">
          Сбросить
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.aside-filters {
  &__wrapper {
    height: min-content;
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: relative;
  }

  &__item {
    padding: clamp(16px, 1.2vw, 28px);
    border: 1px solid var(--blue-100);
    border-radius: var(--br-block);
  }

  &__item-heading {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
  }

  &__item-title {
    font-weight: 700;
    @include fluid-text(20, 12);
    color: var(--black);
  }

  &__item-arrow {
    width: 20px;
    height: 20px;
    transition: 0.3s ease;
    transform-origin: 10px 10px;
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
      width: 10px;
      height: 8px;
    }

    &.arrow-open {
      transform: rotate(180deg);
      transition: 0.3s ease;
    }
  }

  &__item-content {
    margin-top: 20px;
  }

  &__list {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 14px;
  }

  &__list-item {
    @include fluid-text(16, 10);
    color: var(--grey-200);
  }

  &__list-item-label {
    display: flex;
    align-items: center;
    column-gap: 12px;
    cursor: pointer;

    input[type='checkbox'],
    input[type='radio'] {
      clip: rect(0 0 0 0);
      -webkit-clip-path: inset(50%);
      clip-path: inset(50%);
      height: 1px;
      overflow: hidden;
      position: absolute;
      white-space: nowrap;
      width: 1px;
    }

    & input:checked + .aside-filters__list-item-check {
      border-color: var(--blue);
      background-color: var(--blue);

      svg {
        color: #fff;
      }
    }
  }

  &__list-item-check {
    border: 1px solid var(--grey-200);
    border-radius: 4px;
    width: 20px;
    height: 20px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    transition:
      background-color 0.3s ease-out,
      border-color 0.3s ease-out;
    color: #fff;

    svg {
      color: transparent;
      width: 12px;
      height: 9px;
    }
  }

  &__options-btn {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;

    @include tablet {
      display: flex;
    }
  }

  &__label-price {
    width: clamp(112px, 8.5vw, 162px);

    @include tablet {
      width: 100%;
    }
  }

  &__price {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 12px;
    border: 1px solid var(--blue-200);
    border-radius: 10px;
    position: relative;

    @include laptop {
      padding-inline: 12px;
    }

    span {
      font-weight: 500;
      font-size: 16px;
      color: var(--blue-200);

      @include laptop-bottom {
        font-size: 14px;
      }
    }

    input {
      border: none;
      outline: none;
      max-width: 70px;
      width: fit-content;

      &::placeholder {
        font-weight: 500;
        font-size: 16px;
        color: var(--blue-200);

        @include laptop-bottom {
          font-size: 14px;
        }
      }
    }
  }

  &__price-coin {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 8px;
  }

  &__btn-wrapper {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  &__btn-submit {
    &.base-button {
      flex-grow: 1;
      background-color: var(--black);
      border: 1px solid var(--black);
    }
  }

  &__btn-reset {
    flex-grow: 1;
    padding: 14px;
    background-color: transparent;
    border: 1px solid var(--blue-100);
    border-radius: 500px;
    font-weight: 500;
    font-size: 12px;
    color: var(--black);
  }
}
</style>
