<template>
  <Component :is="CurrentIcon" />
</template>

<script setup>
import StickerSaleIcon from '@/shared/ui/icons/StickerSaleIcon.vue'
import ArrowUpRightIcon from '@/shared/ui/icons/ArrowUpRightIcon.vue'
import FavouriteIcon from '@/shared/ui/icons/FavouriteIcon.vue'
import FavouriteFullIcon from '@/shared/ui/icons/FavouriteFullIcon.vue'
import CartIcon from '@/shared/ui/icons/CartIcon.vue'
import UserIcon from '@/shared/ui/icons/UserIcon.vue'
import SelectArrowIcon from '@/shared/ui/icons/SelectArrowIcon.vue'
import VerticalSortIcon from '@/shared/ui/icons/VerticalSortIcon.vue'
import HorizontalSortIcon from '@/shared/ui/icons/HorizontalSortIcon.vue'
import DocumentIcon from '@/shared/ui/icons/DocumentIcon.vue'
import GuaranteeIcon from '@/shared/ui/icons/GuaranteeIcon.vue'
import DeliveryIcon from '@/shared/ui/icons/DeliveryIcon.vue'
import AccessiblePriceIcon from '@/shared/ui/icons/AccessiblePriceIcon.vue'
import CloseIcon from '@/shared/ui/icons/CloseIcon.vue'
import CatalogButtonIcon from '@/shared/ui/icons/CatalogButtonIcon.vue'
import KabelIcon from '@/shared/ui/icons/KabelIcon.vue'
import AvtomIcon from '@/shared/ui/icons/AvtomIcon.vue'
import SvetiIcon from '@/shared/ui/icons/SvetiIcon.vue'
import RozetIcon from '@/shared/ui/icons/RozetIcon.vue'
import DefaultCategoryIcon from '@/shared/ui/icons/DefaultCategoryIcon.vue'
import LocationIcon from '@/shared/ui/icons/LocationIcon.vue'
import SearchIcon from '@/shared/ui/icons/SearchIcon.vue'
import BurgerIcon from '@/shared/ui/icons/BurgerIcon.vue'
import FilterIcon from '@/shared/ui/icons/FilterIcon.vue'
import ShowPasswordIcon from '@/shared/ui/icons/ShowPasswordIcon.vue'
import HidePasswordIcon from '@/shared/ui/icons/HidePasswordIcon.vue'
import SpinnerIcon from '@/shared/ui/icons/SpinnerIcon.vue'
import MapLocationIcon from '@/shared/ui/icons/MapLocationIcon.vue'
import ImageEmptyIcon from '@/shared/ui/icons/ImageEmptyIcon.vue'
import DeletedIcon from '@/shared/ui/icons/DeletedIcon.vue'
import { computed } from 'vue'

defineOptions({ name: 'BaseIcon' })

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
})

const iconsMap = {
  StickerSaleIcon: StickerSaleIcon,
  ArrowUpRightIcon: ArrowUpRightIcon,
  FavouriteIcon: FavouriteIcon,
  FavouriteFullIcon: FavouriteFullIcon,
  CartIcon: CartIcon,
  UserIcon: UserIcon,
  SelectArrowIcon: SelectArrowIcon,
  VerticalSortIcon: VerticalSortIcon,
  HorizontalSortIcon: HorizontalSortIcon,
  DocumentIcon: DocumentIcon,
  GuaranteeIcon: GuaranteeIcon,
  DeliveryIcon: DeliveryIcon,
  AccessiblePriceIcon: AccessiblePriceIcon,
  CloseIcon: CloseIcon,
  CatalogButtonIcon: CatalogButtonIcon,
  KabelIcon: KabelIcon,
  AvtomIcon: AvtomIcon,
  SvetiIcon: SvetiIcon,
  RozetIcon: RozetIcon,
  DefaultCategoryIcon: DefaultCategoryIcon,
  LocationIcon: LocationIcon,
  SearchIcon: SearchIcon,
  BurgerIcon: BurgerIcon,
  FilterIcon: FilterIcon,
  ShowPasswordIcon: ShowPasswordIcon,
  HidePasswordIcon: HidePasswordIcon,
  SpinnerIcon: SpinnerIcon,
  MapLocationIcon: MapLocationIcon,
  ImageEmptyIcon: ImageEmptyIcon,
  DeletedIcon: DeletedIcon,
}

const CurrentIcon = computed(() => iconsMap[props.name] || null)
</script>

<style scoped></style>
