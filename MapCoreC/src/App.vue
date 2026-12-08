<template>
  <div style="height: 100%">
    <MapView ref="mapView" @map-loaded="mapLoaded"/>
    <div class="testDiv">
      <button @click="buttonClick">点我测试</button>
    </div>
  </div>
</template>

<script lang="ts">
import {defineComponent, markRaw} from 'vue';
import MapView from "./components/MapView.vue";
import MapHelper from "./mapHelper";
import ModelShell from "./mapHelper/model";

export default defineComponent({
  name: 'App',
  components: {MapView},
  data() {
    //MapHelper 与 Cesium 模型对象不放进响应式，避免被 Proxy 包裹
    return {
      mapHelper: null as MapHelper | null,
      model: null as ModelShell | null
    };
  },
  methods: {
    mapLoaded(_mapHelper: MapHelper) {
      this.mapHelper = markRaw(_mapHelper);
      this.test();
    },

    async test() {
      const model = this.mapHelper!.modelHelper.createModel({
        id: '1',
        url: '/MapCoreC/dist/Cesium/Models/CesiumAir/Cesium_Air.glb',
        coordinate: [116.58266327220134, 35.35501742561701, 0]
      });
      if (model instanceof ModelShell) {
        const modelLoaded = await model.render();
        if (modelLoaded) {
          model.focusMe();
          this.model = markRaw(model);
        }
      } else {
        console.log(model)
      }
    },

    buttonClick() {
      const model = this.model!;
      console.log(model.nativeModel.isDestroyed());
      model.destroy();
      console.log(model.nativeModel.isDestroyed());
    }
  }
});
</script>

<style>
html, body, #app {
  margin: 0;
  height: 100%;
}

.testDiv {
  position: absolute;
  left: 0.5em;
  top: 0.5em;
}
</style>
