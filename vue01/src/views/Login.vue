<template>
  <div class="login-container">
    <el-form :model="form" :rules="rules" ref="loginForm" label-width="100px">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username" placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input type="password" v-model="form.password" placeholder="请输入密码"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm">登录</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { ElForm } from 'element-plus';
import { useAuthStore } from '../stores/auth';
import { ElMessage } from 'element-plus';
import axios from 'axios';

const form = ref({
  username: '',
  password: '',
});
const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
};
const loginForm = ref<InstanceType<typeof ElForm> | null>(null);

const authStore = useAuthStore();

const submitForm = async () => {
  if (loginForm.value) {
    const valid = await loginForm.value.validate();
    if (valid) {
      try {
        const res = await axios.post('/api/login', form.value);
        authStore.setToken(res.data.token);
        authStore.setUser(res.data.user);
        ElMessage.success('登录成功');
        // 跳转到主页
      } catch (error) {
        ElMessage.error('登录失败');
      }
    }
  } else {
    console.error('loginForm is not initialized');
  }
};
</script>