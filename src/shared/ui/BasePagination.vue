<template>
  <div class="pagination">
    <button
      class="pagination__btn-else"
      aria-label="Показать еще"
      :disabled="currentPage === totalPages"
      @click="loadMore"
    >
      <span class="pagination__btn-else-text">Показать еще</span>
      <span class="pagination__btn-else-icon">
        <svg
          width="12"
          height="16"
          viewBox="0 0 12 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.70513 12.4437L9.77347 9.37539C10.1039 9.04494 10.6397 9.04494 10.9701 9.37539C11.3006 9.70583 11.3006 10.2416 10.9701 10.572L6.4573 15.0848C6.12685 15.4153 5.5911 15.4153 5.26065 15.0848L0.747833 10.572C0.417389 10.2416 0.417389 9.70583 0.747833 9.37539C1.07828 9.04494 1.61403 9.04494 1.94447 9.37539L5.01282 12.4437L5.01282 1.51217C5.01282 1.04485 5.39166 0.666016 5.85897 0.666016C6.32629 0.666016 6.70513 1.04485 6.70513 1.51217L6.70513 12.4437Z"
            fill="#1C71B7"
          />
        </svg>
      </span>
    </button>
    <nav class="pagination__nav" aria-label="Пагинация">
      <button
        class="pagination__nav-prev"
        :disabled="currentPage === 1"
        aria-label="Предыдущая страница"
        @click="prevPage"
      >
        <svg
          width="8"
          height="14"
          viewBox="0 0 8 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.75 1.5L1.25 7L6.75 12.5"
            stroke="#E9EFF4"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
      <ul class="pagination__nav-list">
        <li
          class="pagination__nav-item"
          :class="{ active: page === currentPage }"
          v-for="(page, index) in totalPages"
          :key="index"
          @click="goToPage(page)"
        >
          <button>{{ page }}</button>
        </li>
      </ul>
      <button
        class="pagination__nav-next"
        :disabled="currentPage === totalPages"
        aria-label="Следующая страница"
        @click="nextPage"
      >
        <svg
          width="8"
          height="14"
          viewBox="0 0 8 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.25 1.5L6.75 7L1.25 12.5"
            stroke="#242527"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </nav>
  </div>
</template>

<script>
export default {
  name: 'BasePagination',
  props: {
    totalItems: {
      type: Number,
      required: true,
    },
    perPage: {
      type: Number,
      default: 12,
    },
    currentPage: {
      type: Number,
      default: 1,
    },
  },
  data() {
    return {
      // pages: 5,
      // currentPage: 1,
    }
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalItems / this.perPage)
    },
  },
  methods: {
    goToPage(page) {
      if (page !== this.currentPage) {
        this.$emit('page-change', page)
      }
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.$emit('page-change', this.currentPage - 1)
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.$emit('page-change', this.currentPage + 1)
      }
    },
    loadMore() {
      if (this.currentPage < this.totalPages) {
        this.$emit('page-change', this.currentPage + 1)
      }
    },
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';

.pagination {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  justify-content: flex-end;

  &__btn-else {
    @include fluid-text(12, 10);
    font-weight: 600;
    background-color: transparent;
    padding: 0;
    border: 0;
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--blue);
    display: none;

    &:disabled {
     color: var(--grey-200);
    }
  }

  &__btn-else-icon {
    width: 14px;
    height: 14px;
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
      width: 7px;
      height: 10px;
    }
  }

  &__nav {
    max-width: 50%;
    width: fit-content;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  &__nav-prev,
  &__nav-next {
    background-color: transparent;
    padding: 0;
    border: 0;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--black);

    svg {
      width: 4px;
      height: 8px;
    }
  }

  &__nav-prev:disabled,
  &__nav-next:disabled {
    color: var(--blue-100);
  }

  &__nav-list {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__nav-item {
    @include fluid-text(12, 10);
    font-weight: 600;

    button {
      width: 24px;
      height: 24px;
      background-color: transparent;
      padding: 0;
      border: 0;
      border-radius: 50%;
    }

    &.active {
      button {
        background-color: var(--blue-0);
        color: var(--blue);
      }
    }
  }

  &__nav-next {
  }
}
</style>
