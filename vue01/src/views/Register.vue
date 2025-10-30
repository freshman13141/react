<template>
  <div class="register-container">
    <el-form :model="form" :rules="rules" ref="registerForm" label-width="100px">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username" placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input type="password" v-model="form.password" placeholder="请输入密码"></el-input>
      </el-form-item>
      <el-form-item label="确认密码" prop="confirmPassword">
        <el-input type="password" v-model="form.confirmPassword" placeholder="请确认密码"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm">注册</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { ElForm } from 'element-plus';
import { ElMessage } from 'element-plus';
import axios from 'axios';

const form = ref({
  username: '',
  password: '',
  confirmPassword: ''
});

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (rule: any, value: string, callback: (error?: string) => void) => {
        if (value !== form.value.password) {
          callback('两次密码不一致');
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
};

const registerForm = ref<InstanceType<typeof ElForm> | null>(null);

const submitForm = async () => {
  if (registerForm.value) {
    const valid = await registerForm.value.validate();
    if (valid) {
      try {
        await axios.post('/api/register', form.value);
        ElMessage.success('注册成功');
        // 跳转到登录页面
      } catch (error) {
        ElMessage.error('注册失败');
      }
    }
  } else {
    console.error('registerForm is not initialized');
  }
};
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f0f2f5;
}
</style>