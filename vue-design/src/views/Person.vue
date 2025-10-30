<template>
    <div class="card">
        <div style="text-align: center;">个人中心</div>
            <el-form ref="formRef" :model="accountInfo" style="margin: 20px;">
                <el-form-item prop="username" label="用户名" :label-width="formLabelWidth">
                    <el-input v-model="accountInfo.username" autocomplete="off" />
                </el-form-item>
                <el-form-item prop="name" label="昵称" :label-width="formLabelWidth">
                    <el-input v-model="accountInfo.name" autocomplete="off" />
                </el-form-item>
                <el-form-item prop="phone" label="电话" :label-width="formLabelWidth">
                    <el-input v-model="accountInfo.phone" autocomplete="off" />
                </el-form-item>
                <el-form-item prop="email" label="邮箱" :label-width="formLabelWidth">
                    <el-input v-model="accountInfo.email" autocomplete="off" />
                </el-form-item>
            </el-form>
        
        <el-button type="primary" size="large" @click="update" style="width: 100%;">
          保存
        </el-button>
    </div>
    
</template>

<script setup>
import { useAccountInfoStore } from '@/stores/accountInfo';
const accountInfoStore = useAccountInfoStore()
const accountInfo = ref({...accountInfoStore.account})


import { useAccountUpdateService } from '@/api/account';
import { ref } from 'vue';
const update = async ()=>{
    let result = await useAccountUpdateService(accountInfo.value);
    
    if (result.code === '200') {
        ElMessage.success(result.data?result.data:'修改成功')
        console.log(accountInfo.value);
        
        accountInfoStore.setAccount(accountInfo.value)
    } else {
        ElMessage.error(result.message);
    }
}
</script>