<template>
  <router-link to="/add"
    ><button type="button"><i class="fa fa-plus"></i> Add</button></router-link
  >
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
<style scoped>
button {
  background-color: #81f1e8;
  color: rgb(105, 104, 104);
  font-size: medium;
  border-radius: 5px;
}
button:hover {
  background-color: rgb(120, 191, 238);
  color: rgb(2, 2, 2);
}
</style>
