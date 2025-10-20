<template>
  <div class="map">
    <div v-if="isMapLoading || !isMapVisible" class="map-skeleton">
      <BaseIcon class="map-skeleton__loading-icon" name="SpinnerIcon" />
    </div>
    <yandex-map v-if="isMapVisible" ref="map" :settings="mapSettings" width="100%" height="100%">
      <yandex-map-default-scheme-layer :settings="mapLayerSettings" />
      <yandex-map-default-features-layer />
      <YandexMapMarker :settings="markerSettings">
        <slot name="img">
          <BaseIcon name="MapLocationIcon" />
        </slot>
      </YandexMapMarker>
    </yandex-map>
  </div>
</template>
<script>
import customizationMap from '@/assets/data/customizationMap.json'
import {
  YandexMap,
  YandexMapDefaultSchemeLayer,
  YandexMapDefaultFeaturesLayer,
  YandexMapMarker,
} from 'vue-yandex-maps'

export default {
  name: 'BaseMapBlock',
  components: {
    YandexMap,
    YandexMapDefaultSchemeLayer,
    YandexMapDefaultFeaturesLayer,
    YandexMapMarker,
  },
  data() {
    return {
      isMapLoading: true,
      isMapVisible: false,
      mapSettings: {
        location: {
          center: [38.98998640740965, 45.072369130216515],
          zoom: 15,
        },
      },
      markerSettings: {
        coordinates: [38.99199978826901,45.07227636376952],
      },
      customization: customizationMap,
    }
  },
  computed: {
    mapLayerSettings() {
      return {
        customization: JSON.parse(JSON.stringify(this.customization)),
      }
    },
  },
  mounted() {
    // setTimeout(() => {
    //   this.isMapLoading = false
    // }, 7000)

    if (!import.meta.env.VITE_MAP_KEY) {
      console.error('VITE_MAP_KEY отсутствует в env')
      this.isMapLoading = false
    } else {
      console.log(import.meta.env.VITE_MAP_KEY)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          this.isMapVisible = true

          setTimeout(() => {
            this.isMapLoading = false
          }, 7000)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    observer.observe(this.$el)
  },
}
</script>

<style lang="scss">
@import '@/assets/styles/utils.scss';

.ymaps3x0--main-engine-container {
  border-radius: var(--br-btn);
}

.map-icon {
  color: var(--white);
}

.map {
  position: relative;
}

.map-skeleton {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;

  &__loading-icon {
    animation: rotate 1200ms infinite;
    width: 100%;
    color: var(--blue);
  }
}
@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
