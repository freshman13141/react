<template>
    <div class="bg">
        <div style="width: 350px;background-color: white;border-radius: 5px;padding:40px 20px;">
            <div style="margin-bottom: 40px;text-align: center;font-weight: bold;font-size: 20px;">欢迎注册</div>
            <el-form status-icon ref="formRef" :model="data.form" :rules="data.rules">
                <el-form-item prop="username" :label-width="formLabelWidth">
                    <el-input size="large" v-model="data.form.username" placeholder="请输入用户名" autocomplete="off" prefix-icon="User"/>
                </el-form-item>
                <el-form-item prop="password" :label-width="formLabelWidth">
                    <el-input size="large" show-password v-model="data.form.password" placeholder="请输入密码" autocomplete="off" prefix-icon="Lock"/>
                </el-form-item>
                <el-form-item prop="Repassword" :label-width="formLabelWidth">
                    <el-input size="large" show-password v-model="data.form.Repassword" placeholder="请再次确认密码" autocomplete="off" prefix-icon="Lock"/>
                </el-form-item>
            </el-form>
            <div>
                <el-button size="large" type="primary" style="width: 100%;margin-bottom: 20px;background-color: green;" @click="register">
                    注册
                </el-button>
            </div>
            <div style="text-align: right;">已有账号，请 <a href="/login">登录</a></div>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import request from '@/utils/request';
import { ElMessage } from 'element-plus';
import router from '@/router';

const validatePass2 = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请再次确认密码'));
  } else if (value !== data.form.password) {
    console.log("value -> "+value);
    console.log("data.form.password -> "+data.form.password);
    
    callback(new Error("两次密码不一致"));
  } else {
    callback();
  }
};

const formRef = ref();
const data = reactive({
    form: {
        username: '',
        password: '',
        Repassword: ''
    },
    rules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' },
          { min: 3, message: '最少3位', trigger: 'blur' },
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' }
        ],
        Repassword: [
            { validator: validatePass2, trigger: 'blur' } // 修正字段名
        ]
    }
});

const register = () => {
    formRef.value.validate((valid) => {
        if (valid) {
            request.post('/register', data.form).then((res) => {
                if (res.code === '200') {
                    ElMessage.success("注册成功");
                    router.push('/login');
                } else {
                    ElMessage.error(res.message);
                }
            });
        }
    });
};
</script>

<style scoped>
.bg {
    height: 100vh;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    background-image: url("@/assets/imgs/2.jpg");
    background-size: cover;
}
</style>