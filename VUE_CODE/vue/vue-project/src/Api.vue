<script setup>
    import {ref,onMounted} from 'vue';
    // 声明响应式数据 ref函数 响应式对象内部有一个属性value
    const count=ref(0);
    function increment(){
        count.value++;
    }
    onMounted(()=>{
        console.log('vue 已经挂载完毕了...');
        
    })
</script>

<template>
    <!-- html元素 -->
    <button @click="increment">count:{{count}}</button>
</template>

