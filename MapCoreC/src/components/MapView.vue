<template>
  <div style="height: 100%"></div>
</template>

<script lang="ts">
import {defineComponent, markRaw} from 'vue';
import MapHelper from "../mapHelper";
import * as _CesiumType from 'cesium'

//如果不带manualInit属性，那么组件自动初始化地图，使用@map-loaded事件获取mapHelper
//如果带manualInit属性，那么在时机成熟后调用组件的initMap方法获取mapHelper
export default defineComponent({
  name: 'MapCoreOL',
  props: {
    //是否手动初始化地图，通过initMap方法初始化
    manualInit: {
      type: Boolean,
      default: false
    }
  },
  emits: ['mapLoaded'],
  data() {
    //helper实例不放进响应式数据
    return {
      mapHelper: null as MapHelper | null
    };
  },
  // 组件初始化时，根据Prop定义，初始化地图
  mounted() {
    if (!this.manualInit)
      this.initMap();
  },
  methods: {
    /**
     * 初始化地图，可使用默认地图或自定义地图构建参数
     */
    initMap(options?: _CesiumType.Viewer.ConstructorOptions) {
      this.mapHelper = markRaw(new MapHelper(this.$el as HTMLElement, options));
      this.$emit('mapLoaded', this.mapHelper);
      return this.mapHelper;
    }
  }
});
</script>

<style scoped>

</style>
