import axios from "axios";
import { ElMessage } from "element-plus";

const request = axios.create({
    baseURL:'http://localhost:8080',
    timeout:30000
})
import {useTokenStore} from '@/stores/token.js'

request.interceptors.request.use(config => {
    config.headers['Content-Type'] = 'application/json;charset=utf-8';
    const tokenStore = useTokenStore()
    if(tokenStore.token){
        config.headers.Authorization=tokenStore.token
    }
    return config
},error => {
    return Promise.reject(error)
});
import router from "@/router";
request.interceptors.response.use(response => {
    let res = response.data;
    if (typeof res === 'string'){
        res = res ? JSON.parse(res) : res
    }
    return res;
},error => {
    if (error.response.status === 404){
        ElMessage.error("未找到请求接口")
    }else if (error.response.status === 500){
        ElMessage.error("服务器错误")
    }else if(error.response.status === 401){
        ElMessage.error("请先登录")  
        router.push('/login')   
    }
    return Promise.reject(error)
})

export default request