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
  // console.log(cartItems.value)

  const totalPrice = computed(() => {
    return cartItemsDetailed.value.reduce((total, item) => {
      return total + (item?.price || 0) * item.quantity
    }, 0)
  })

  async function cartItemsWithDetails() {
    cartItemsDetailed.value = await Promise.all(
      cartItems.value.map(async (item) => {
        let product = catalogStore.getProductById(item.product_id || item.id)

        if (!product) {
          product = await catalogStore.fetchProductById(item.product_id || item.id)
        }

        // console.log(product)

        return {
          brand: product.series,
          category_id: product.categoryId,
          description: product.description,
          name: product.name,
          partNumber: product.partNumber,
          price: product.price,
          id: product.id,
          quantity: item.quantity,
          series: product.series,
          images: product.images || [],
        }
      }),
    )

    // console.log(cartItemsDetailed.value)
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
