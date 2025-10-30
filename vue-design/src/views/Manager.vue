<template>
    <div>
        <div style="height: 60px;display: flex;">
            <div style="width: 300px;display: flex;align-items: center;padding-left: 20px;background-color: #3a456b;">
                <img src="@/assets/imgs/a.jpg" alt="" style="height: 40px;width: 40px;border-radius: 50%;margin-right: 5px;">
                <span style="font-size: 18px;color: #ffff;">乡村诊所药品配送管理系统</span>
            </div>
            <div style="flex: 1;border-bottom: 1px solid #ddd;display: flex;align-items: center;padding-left: 20px;">
                 <!-- 面包屑导航 -->
                  <span style="font-weight: bolder;" @click="router.push('/manager/home')">主页&nbsp&nbsp>&nbsp&nbsp</span> <span>{{ router.currentRoute.value.meta.title }}</span>
            </div>
            <div style="width: fit-content;padding-right: 20px;display: flex;align-items: center;border-bottom: 1px solid #ddd;">
                <el-dropdown>
                    <div style="display: flex;align-items: center;">
                        {{ accountInfoStore.account.name }}
                        <img v-if="accountInfoStore.account.avatar" :src="accountInfoStore.account.avatar" alt="" style="height: 40px;width: 40px;border-radius: 50%;margin-left: 10px;">
                        <img v-else src="@\assets\imgs\avator.jpeg" alt="" style="height: 40px;width: 40px;border-radius: 50%;">
                        <span style="margin-left: 5px;">{{ data.user?.name }}</span>
                    </div>

                    <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item @click="router.push('/manager/person')">个人信息</el-dropdown-item>
                            <el-dropdown-item @click="router.push('/manager/chpwd')">修改密码</el-dropdown-item>
                            <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>

                
            </div>
        </div>

        <div style="display: flex;">
            <div style="width: 300px;">
                <el-menu router :default-active="router.currentRoute.value.path" style="min-height: calc(100vh - 60px);">
                    <el-menu-item index="/manager/home">
                        <el-icon><House /></el-icon>
                        <span>首页</span>
                    </el-menu-item>
                    <el-menu-item index="/manager/notice">
                        <el-icon><House /></el-icon>
                        <span>公告</span>
                    </el-menu-item>
                    <el-sub-menu index="1">
                    <template #title>
                        <el-icon><ChatLineRound /></el-icon>
                        <span>药品管理</span>
                    </template>
                    
                    <el-menu-item index="/manager/medicine">药品信息</el-menu-item>
                    <el-menu-item index="/manager/category">药品分类</el-menu-item>
                    <el-menu-item index="/manager/apply">采购申请记录</el-menu-item>
                    
                    </el-sub-menu>

                    <el-sub-menu index="2">
                    <template #title>
                        <el-icon><User /></el-icon>
                        <span>用户管理</span>
                    </template>
                    <el-menu-item index="/manager/admin" v-if="accountInfoStore.account.role==='ADMIN'">管理员信息</el-menu-item>
                    <el-menu-item index="/manager/user">普通用户信息</el-menu-item>
                    </el-sub-menu>

                    
                </el-menu>
            </div>

            <div style="flex: 1;width: 0;margin: 10px;background-color: #f3f4ff;">
                <RouterView/>
            </div>
            
        </div>
    </div>
</template>

<script setup>
import router from '@/router';
import { reactive } from 'vue';
const data = reactive({
    user:JSON.parse(localStorage.getItem('code_user') || "{}")
})
import {useTokenStore} from '@/stores/token.js'
const tokenStore = useTokenStore()
const logout = () => {
    tokenStore.removeToken()
    location.href = '/login'
}
import { accountInfoService } from '@/api/account';
import { useAccountInfoStore } from '@/stores/accountInfo.js';
const accountInfoStore = useAccountInfoStore()
const getAccountInfo = async ()=>{
    let result = await accountInfoService();
    accountInfoStore.setAccount(result.data)
}
getAccountInfo();
</script>

<style>
.el-menu{
    background-color: #3a456b;
    border: none;
}
.el-sub-menu__title{
    background-color: #3a456b;
    color: #ddd;
}
.el-menu-item{
    color: #ddd;
}
.el-menu .is-active{
    background-color: #537bee;
    color: #fff;
}
.el-sub-menu__title:hover{
    background-color: #3a456b;
}
.el-menu-item:not(.is-active):hover{
    background-color: #456ad8;
    color: #333;
}
.el-dropdown{
    cursor: pointer;
}
.el-tooltip__trigger{
    outline: none;
}

.el-menu--inline .el-menu-item{
    padding-left: 60px !important;
}
</style>