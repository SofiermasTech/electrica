<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({ name: 'BreadcrumbsList' })

const route = useRoute()

const breadcrumbs = computed(() => {
  const homeBreadcrumb = {
    name: 'Главная',
    link: '/',
  }

  const isPersonalRoute = route.path.startsWith('/personal')
  if (isPersonalRoute) {
    return [
      homeBreadcrumb,
      {
        name: 'Личный кабинет',
        link: null,
      },
    ]
  }

  let crumbs = []
  let currentRoute = {
    path: route.path,
    name: route.name,
    meta: route.meta,
    params: route.params,
  }

  // Рекурсивно собираем крошки
  while (currentRoute) {
    const breadcrumb =
      typeof currentRoute.meta.breadcrumb === 'function'
        ? currentRoute.meta.breadcrumb({ params: currentRoute.params })
        : currentRoute.meta.breadcrumb

    if (breadcrumb) {
      let link = null

      if (breadcrumb === 'Каталог') {
        link = null
      } else {
        link = currentRoute.path !== route.path ? resolvePath(currentRoute) : null
      }

      crumbs.push({
        name: breadcrumb,
        link,
      })
    }

    currentRoute = currentRoute.meta.parentRoute
      ? {
          path: currentRoute.meta.parentRoute.path,
          name: currentRoute.meta.parentRoute.name,
          meta: {
            breadcrumb: currentRoute.meta.parentRoute.breadcrumb,
            parentRoute: currentRoute.meta.parentRoute.parentRoute,
          },
          params: getParamsForRoute(currentRoute.meta.parentRoute.path),
        }
      : null
  }

  if (!crumbs.some((crumb) => crumb.name === 'Главная')) {
    crumbs.push({ name: 'Главная', link: '/' })
  }

  // console.log('Breadcrumbs:', crumbs)
  return crumbs.reverse()
})

function resolvePath(route) {
  let path = route.path
  if (route.params) {
    Object.keys(route.params).forEach((param) => {
      path = path.replace(`:${param}`, route.params[param])
    })
  }
  return path
}

function getParamsForRoute(path) {
  const params = { ...route.params }

  if (path === '/catalog') {
    return {}
  } else if (path === '/catalog/:category') {
    console.log(params.category)

    return { category: params.category }
  }
  return params
}
</script>

<template>
  <nav class="breadcrumb" aria-label="breadcrumb">
    <ul class="breadcrumb__list">
      <li
        class="breadcrumb__item"
        v-for="(item, index) in breadcrumbs"
        :key="index"
        :aria-current="index === breadcrumbs.length - 1 ? 'page' : null"
      >
        <RouterLink v-if="item.link" :to="item.link" class="breadcrumb__link">
          {{ item.name }}
        </RouterLink>
        <span v-else class="breadcrumb__current" aria-current="page">
          {{ item.name }}
        </span>
      </li>
    </ul>
  </nav>
</template>

<style lang="scss">
@use '@/assets/styles/utils' as *;

.breadcrumb {
  &__list {
    list-style: none;
    display: flex;
    align-items: center;
    gap: 28px;

    @include tablet {
      gap: 16px;
    }
  }

  &__item {
    @include fluid-text(16, 10);
    color: var(--black);
    position: relative;

    &:not(:last-child) {
      color: var(--blue-300);

      &::after {
        content: '/';
        font-weight: 400;
        font-size: 14px;
        color: var(--blue-300);
        position: absolute;
        right: -16px;
        top: 50%;
        transform: translateY(-50%);

        @include tablet {
          font-size: 12px;
          right: -10px;
        }
      }
    }

    a {
      text-decoration: none;
      color: inherit;
    }
  }
}
</style>
