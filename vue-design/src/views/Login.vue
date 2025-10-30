<template>
    <div class="bg">
        <div style="width: 350px;background-color: white;border-radius: 5px;padding:40px 20px;">
            <div style="margin-bottom: 40px;text-align: center;font-weight: bold;font-size: 20px;">欢迎登录</div>
            <el-form ref="formRef" :model="data.form" :rules="data.rules">
                <el-form-item prop="username" :label-width="formLabelWidth">
                    <el-input size="large" v-model="data.form.username" placeholder="请输入用户名" autocomplete="off" prefix-icon="User"/>
                </el-form-item>
                <el-form-item prop="password" :label-width="formLabelWidth">
                    <el-input size="large" show-password v-model="data.form.password" placeholder="请输入密码" autocomplete="off" prefix-icon="Lock"/>
                </el-form-item>
                <el-form-item prop="role">
                    <el-select size="large" style="width: 100%;" v-model="data.form.role">
                        <el-option label="管理员" value="ADMIN"></el-option>
                        <el-option label="普通用户" value="USER"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>
            <div>
                <el-button size="large" type="primary" style="width: 100%;margin-bottom: 20px;" @click="login">
                    登录
                </el-button>
            </div>
            <div style="text-align: right;">还没有账号，请 <a href="/register">注册</a></div>
        </div>
    </div>
</template>

<script setup>
import { reactive,ref } from 'vue';
import request from '@/utils/request';
import { ElMessage } from 'element-plus';
import router from '@/router';
const formRef = ref()
const data = reactive({
    form:{role:'USER'},
    rules:{
        username:[
          {required:true,message:'请输入用户名',trigger:'blur'},
          {min:3,message:'最少3位',trigger:'blur'},
        ],
        password:[
          {required:true,message:'请输入密码',trigger:'blur'}
        ],
    }
})
import {useTokenStore} from '@/stores/token.js'
const tokenStore = useTokenStore()
const login = () => {
    formRef.value.validate((valid) => {
        if(valid){
            request.post('/login',data.form).then((res) => {
            if (res.code === '200') {
                tokenStore.setToken(res.data)
                ElMessage.success("登录成功")
                router.push('/')
            } else {
                ElMessage.error(res.message);
            }
            })
        } 
    })

    
}
</script>

<style scoped>
.bg {
    height: 100vh;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    background-image: url("@/assets/imgs/3.jpg");
    background-size: cover;
}
</style>