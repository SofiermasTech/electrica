import { ref, watch, computed } from 'vue'
import { useCartStore } from '@/shared/stores/cart'
import { useCatalogStore } from '@/shared/stores/catalog'
import { usePopupStore } from '@/shared/stores/popup.js'

export function useCartDetails() {
  const cartStore = useCartStore()
  const catalogStore = useCatalogStore()
  const popupStore = usePopupStore()
  const cartItemsDetailed = ref([])

  const cartItems = computed(() => cartStore.cartItems)

  const totalPrice = computed(() => {
    // console.log(cartItemsDetailed.value)
    return cartItemsDetailed.value.reduce((total, item) => {
      return total + (item.product?.price || 0) * item.quantity
    }, 0)
  })

  async function cartItemsWithDetails() {
    cartItemsDetailed.value = await Promise.all(
      cartItems.value.map(async (item) => {
        let product = catalogStore.getProductById(item.id)

        if (!product) {
          product = await catalogStore.fetchProductById(item.id)
        }

        return { id: item.id, quantity: item.quantity, product: product }
      }),
    )
  }

  watch(
    () => cartItems.value,
    () => {
      cartItemsWithDetails()
      if (cartStore.cartItemsCount === 0) {
        popupStore.hidePopup()
      }
    },
    { immediate: true, deep: true },
  )

  return {
    cartItemsDetailed,
    totalPrice,
  }
}
