<!--<script>
/* export default{
  data(){
    return {
      msg:'上海'
    }
  }
} */
</script>
-->
<script setup>
  import {ref} from 'vue';
  const msg='西安'

  import ApiVue from './Api.vue'
  import ArticleVue from './Article.vue'
  
</script>
<template>

  <!-- html -->
  <!-- <h1>北京</h1> -->
  <!-- <h1>{{msg}}</h1>
  <br> -->
  <!-- <ApiVue/> -->
  <ArticleVue/>
</template>

<style scoped>
/* 样式 */
h1{
  color: #ff0000;
}
</style>
