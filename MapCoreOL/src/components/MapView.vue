<template>
  <div style="height: 100%">
  </div>
</template>

<script lang="ts">
import {defineComponent, markRaw} from 'vue';
import MapHelper from "../mapHelper";
import {MapOptions} from 'ol/PluggableMap'

export default defineComponent({
  name: 'MapView',
  props: {
    //是否手动初始化地图，通过initMap方法初始化
    manualInit: {
      type: Boolean,
      default: false
    },
    //是否在地图完成后添加默认图层（例如高德地图）
    addDefaultLayer: {
      type: Boolean,
      default: true
    }
  },
  emits: ['mapLoaded'],
  data() {
    //helper实例不放进响应式数据，避免 OpenLayers 对象被 Proxy 包裹
    return {
      mapHelper: null as MapHelper | null
    };
  },
  // 组件初始化时，根据Prop中manualInit的定义，初始化地图
  mounted() {
    if (!this.manualInit)
      this.initMap();
  },
  methods: {
    //初始化地图
    initMap(options?: MapOptions) {
      const mapInitOptions: MapOptions = options || {};
      mapInitOptions.target = this.$el as HTMLElement;
      this.mapHelper = markRaw(new MapHelper(mapInitOptions, this.addDefaultLayer));
      this.$emit('mapLoaded', this.mapHelper);
      return this.mapHelper;
    }
  }
});
</script>

<style scoped>

</style>
