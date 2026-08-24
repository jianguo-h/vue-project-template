<template>
  {{ msg }}
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';

const msg = ref('Hello Vue3');

onMounted(() => {
  console.log(msg.value);
});
</script>

<style lang="scss">
#app {
  font-size: 30px;
}
</style>
