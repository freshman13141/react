<template>
    <div class="card">
        <el-form status-icon ref="formRef" :model="data" :rules="rules">
                <el-form-item prop="oldPwd" :label-width="formLabelWidth">
                    <el-input size="large" show-password v-model="data.oldPwd" placeholder="请输入原密码" autocomplete="off" prefix-icon="Lock"/>
                </el-form-item>
                <el-form-item prop="newPwd" :label-width="formLabelWidth">
                    <el-input size="large" show-password v-model="data.newPwd" placeholder="请输入新密码" autocomplete="off" prefix-icon="Lock"/>
                </el-form-item>
                <el-form-item prop="rePwd" :label-width="formLabelWidth">
                    <el-input size="large" show-password v-model="data.rePwd" placeholder="请再次确认密码" autocomplete="off" prefix-icon="Lock"/>
                </el-form-item>
            </el-form>
            <div>
                <el-button size="large" type="primary" style="width: 100%;margin-bottom: 20px;" @click="changePwd">
                    保存
                </el-button>
            </div>
    </div>
</template>

<script setup>
import { ElMessage } from 'element-plus';
import { reactive, ref } from 'vue';
const formRef=ref(null)
const data = reactive({
    oldPwd:'',
    newPwd:'',
    rePwd:'',
})
const validatePass2 = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请再次确认密码'));
  } else if (value !== data.newPwd) {
    callback(new Error("两次密码不一致"));
  } else {
    callback();
  }
};
const rules =reactive({
        oldPwd: [
          { required: true, message: '请输入原密码', trigger: 'blur' },
          { min: 3, message: '最少3位', trigger: 'blur' },
        ],
        newPwd: [
          { required: true, message: '请输入新密码', trigger: 'blur' }
        ],
        rePwd: [
            { validator: validatePass2, trigger: 'blur' } 
        ]
}) 

const changePwd = () =>{
    formRef.value.validate((valid)=>{
        if(valid){
            ElMessage.success("发送请求")
        }else{
            ElMessage.error("服务异常,拦截")
        }
    })
}

</script>