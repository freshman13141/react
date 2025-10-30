<template>
    <div>
        <div class="card">
            你好，欢迎
        </div>
        <div style="display: flex;margin-top: 10px;grid-gap: 10px;">
            <div class="card" id="pie" style="height: 400px;width:45%;"></div>
            <div class="card" id="bar" style="height: 400px;width:45%;"></div>
        </div>
        
    </div>
</template>

<script setup>
import request from '@/utils/request';
import * as echarts from 'echarts';
import { onMounted } from 'vue';

const loadPie = () => {
    request.get('/echarts/pie').then(res=>{
        if(res.code==="200"){
            // 基于准备好的dom，初始化echarts实例
            let myChart = echarts.init(document.getElementById('pie'));
             // 绘制图表
            pieOption.series[0].data = res.data
            myChart.setOption(pieOption)
        }
    })
}

const loadBar = () => {
    request.get('/echarts/bar').then(res=>{
        if(res.code==="200"){
            // 基于准备好的dom，初始化echarts实例
            let myChart = echarts.init(document.getElementById('bar'));
             // 绘制图表
            barOption.xAxis[0].data = res.data.xAxis
            
            
            barOption.series[0].data = res.data.yAxis
            myChart.setOption(barOption)
        }
    })
}

onMounted(() => {
    loadPie()
    loadBar()
})

var pieOption;

pieOption = {
  title: {
    text: '不同分类下药品数量饼图',
    subtext: '数据库数据',
    left: 'center'
  },
  tooltip: {
    trigger: 'item'
  },
  legend: {
    orient: 'vertical',
    left: 'left'
  },
  series: [
    {
      name: '药品分类',
      type: 'pie',
      radius: '50%',
      data: [
        { value: 1048, name: 'Search Engine' },
        { value: 735, name: 'Direct' },
        { value: 580, name: 'Email' },
        { value: 484, name: 'Union Ads' },
        { value: 300, name: 'Video Ads' }
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }
  ]
};
var barOption
barOption = {
  title: {
    text: '不同药品库存柱状图',
    left: 'center'
  },
  tooltip: { trigger: 'axis' },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '20%', // 为标签留出空间
    containLabel: true
  },
  xAxis: [{
    type: 'category',
    data: [],
    axisLabel: {
      rotate: 45,
      interval: 0,
      fontSize: 12 // 可选：缩小字体
    }
  }],
  yAxis: [{ type: 'value' }],
  series: [{
    type: 'bar',
    data: [],
    barMaxWidth: 30 // 限制柱条最大宽度
  }],
  
};

</script>