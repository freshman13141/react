import { defineStore } from "pinia";
import { ref } from "vue";
//两个参数
//名字（唯一）  函数（定义状态的所有信息）
export const useTokenStore = defineStore('token',()=>{
    //定义
    const token = ref('')
    //修改
    const setToken = (newToken) => {
        token.value = newToken
    }
    //移除
    const removeToken = () => {
        token.value = ''
    }
    return {
        token,setToken,removeToken
    }
}
,{
    persist:true
}
)