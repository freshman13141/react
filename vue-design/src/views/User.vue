<template>
  <div>
    <!-- 搜索区域 -->
    <div class="card" style="margin-bottom: 5px;">
      <el-input
        style="width: 300px;"
        clearable
        @clear="load"
        v-model="data.username"
        placeholder="请输入用户名"
        :prefix-icon="Search"
      ></el-input>
      <el-input
        style="width: 300px;"
        clearable
        @clear="load"
        v-model="data.name"
        placeholder="请输入昵称"
        :prefix-icon="Search"
      ></el-input>
      <el-button type="primary" @click="load" icon="Search" style="margin-left: 10px;">查询</el-button>
      <el-button @click="reset" style="margin-left: 30px;">重置</el-button>
    </div>

    <!-- 按钮区域 -->
    <div class="card" style="margin-bottom: 5px;" v-if='accountInfo.role==="ADMIN"'>
      <el-button type="success" @click="handleAdd">新增</el-button>
      <el-button type="danger" @click="deleteBatch(rows)">批量删除</el-button>
      <el-button type="warning" @click="exportData">批量导出</el-button>
      <el-upload 
      style="display: inline-block;margin-left: 10px;"
      action="localhost://8080/user/import"
      :show-file-list="false"
      :on-success="handleImportSuccess"
      ><el-button type="info">批量导入</el-button></el-upload>
      
    </div>

    <!-- 表格容器 -->
    <div class="table-container" style="max-height: calc(100vh - 250px); overflow-y: auto; margin-bottom: 10px;">
      <el-table
        :data="data.tableData"
        @selection-change="handleSelectionChange"
        style="width: 100%"
        height="445px"
        :header-cell-style="{ backgroundColor: '#e9f4ff' }"
      >
        <el-table-column type="selection" width="55" v-if='accountInfo.role==="ADMIN"'/>
        <el-table-column label="头像" width="100" >
          <template #default="scope">
            <el-image v-if="scope.row.avatar" :src="scope.row.avatar" :preview-src-list="[scope.row.avatar]" :preview-teleported="true" style="width: 40px;height: 40px;border-radius: 50%;display: block;"/>
          </template>
        </el-table-column>
        <el-table-column prop="username" label="用户名" width="180" />
        <el-table-column prop="name" label="昵称" width="180" />
        <el-table-column prop="phone" label="电话" width="200" />
        <el-table-column prop="email" label="邮箱" />
        <el-table-column label="操作"  width="250" v-if='accountInfo.role==="ADMIN"'>
          <template #default="scope">
            <el-button type="primary" icon="Edit" circle @click="handleEdit(scope.row)"></el-button>
            <el-button type="danger" icon="Delete" circle @click="handleDelete(scope.row.id)"></el-button>
        </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 分页区域 -->
    <div class="pagination-container" style="position: fixed; bottom: 10px; left: 300px; right: 10px; z-index: 1000; background-color: #fff; padding: 10px; border: 1px solid #ddd; box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);">
      <el-pagination
        v-model:current-page="data.pageNum"
        v-model:page-size="data.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="data.total"
        :page-sizes="[10, 15, 20, 50]"
        @current-change="load"
        @size-change="load"
      />
    </div>
    <el-dialog v-model="data.dialogFormVisible" destroy-on-close title="普通用户信息" width="500">
    <el-form ref="formRef" :model="data.form" :rules="data.rules">
      <el-form-item prop="username" label="用户名" :label-width="formLabelWidth">
        <el-input v-model="data.form.username" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="name" label="昵称" :label-width="formLabelWidth">
        <el-input v-model="data.form.name" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="phone" label="电话" :label-width="formLabelWidth">
        <el-input v-model="data.form.phone" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="email" label="邮箱" :label-width="formLabelWidth">
        <el-input v-model="data.form.email" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="avatar" label="头像" :label-width="formLabelWidth">
        <el-upload
        action="http://localhost:8080/files/upload"
        :on-success="handleFileSuccess"
        list-type="picture"
        >
          <el-button type="primary">上传头像</el-button>
        </el-upload>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="data.dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="save">确 认</el-button>
      </div>
    </template>
  </el-dialog>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { Calendar, Search } from '@element-plus/icons-vue';
import request from '@/utils/request.js';
import { ElMessage,ElMessageBox  } from 'element-plus';
import { useAccountInfoStore } from '@/stores/accountInfo';
const accountInfoStore = useAccountInfoStore()
const accountInfo = ref({...accountInfoStore.account})

const data = reactive({
  user:JSON.parse(localStorage.getItem('code_user') || '{}'),
  username: '',
  name: '',
  pageNum: 1,
  pageSize: 10,
  total: 0,
  tableData: [],
  dialogFormVisible: false,
  form: {},
  rules:{
    username:[
      {required:true,message:'请填写用户名',trigger:'blur'}
    ],
    name:[
      {required:true,message:'请填写昵称',trigger:'blur'}
    ],
    phone:[
      {required:true,message:'请填写电话',trigger:'blur'}
    ],
    email:[
      {required:true,message:'请填写邮箱',trigger:'blur'}
    ],
  },
  rows:[],
  ids:[]
});

const formRef = ref()
const load = () => {
  request
    .get('/user/selectPage', {
      params: {
        pageNum: data.pageNum,
        pageSize: data.pageSize,
        username:data.username,
        name:data.name,
      },
    })
    .then((res) => {
      if (res.code === '200') {
        data.total = res.data.total;
        data.tableData = res.data.list;
      } else {
        ElMessage.error(res.message);
      }
    });
};
load();

const reset = () => {
  data.username = ''
  data.name = ''
  load()
}

const handleAdd = () =>{
  data.dialogFormVisible = true
  data.form = {}
}

const addUser = () => {
  formRef.value.validate((valid) => {
    if (valid){
      request.post('/user/addUser',data.form).then(res => {
      if (res.code === '200') {
          data.dialogFormVisible = false
          ElMessage.success("新增成功")
          load()
          
        } else {
          ElMessage.error(res.message);
        }
    })
    }
  })
  
}

const handleEdit = (row) => {
  data.form = JSON.parse(JSON.stringify(row))
  data.dialogFormVisible = true
}

const update = () => {
  formRef.value.validate((valid) => {
    if (valid){
      request.put('/user/update',data.form).then(res => {
      if (res.code === '200') {
          data.dialogFormVisible = false
          ElMessage.success("修改成功")
          load()
          
        } else {
          ElMessage.error(res.message);
        }
    })
    }
  })
}

const save = () => {
  data.form.id ? update() : addUser()
}

const handleDelete = (id) => {
  ElMessageBox.confirm(
    '删除后无法恢复，您确认删除吗',
    '删除确认',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(res => {
    request.delete('/user/delete/'+id).then(res => {
      if (res.code === '200') {
          ElMessage.success("删除成功")
          load()
          
        } else {
          ElMessage.error(res.message);
        }
    }).catch(err => {})
  })
}

const handleSelectionChange = (rows) => {
  data.rows = rows
  data.ids = data.rows.map(v => v.id)
}

const deleteBatch = () => {
  if(data.rows.length === 0){
    ElMessage.warning("请选择数据")
    return
  }
  ElMessageBox.confirm(
    '删除后无法恢复，您确认删除吗',
    '删除确认',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(res => {
    request.delete('/user/deleteBatch',{data:data.rows}).then(res => {
      if (res.code === '200') {
          ElMessage.success("批量删除成功")
          load()
          
        } else {
          ElMessage.error(res.message);
        }
    }).catch(err => {})
  })
}

const exportData = () => {
  let idsStr = data.ids.join(",") //数组转字符串 [1,2,3] -> "1,2,3"
  let url = `http://localhost:8080/user/exportData?username=${data.username}&name=${data.name}&ids=${idsStr}`


  window.open(url)
}

const handleImportSuccess = (res) => {
  if(res.code === "200"){
    ElMessage.success("批量导入成功")
    load()
  }else{
    ElMessage.error(res.message)
  } 
}

const handleFileSuccess = (res) => {
  data.form.avatar = res.data
}
</script>

<style scoped>
.table-container {
  max-height: calc(100vh - 250px); /* 设置表格的最大高度 */
  overflow-y: auto; /* 超出部分滚动 */
  border: 1px solid #ddd; /* 可选：添加边框 */
  margin-bottom: 10px;
}

.pagination-container {
  position: fixed; /* 固定在页面底部 */
  bottom: 10px;
  left: 250px; /* 与左侧菜单栏对齐 */
  right: 10px; /* 距离右侧 10px */
  z-index: 1000; /* 确保分页区域在最上层 */
  background-color: #fff; /* 背景颜色 */
  padding: 10px;
  border: 1px solid #ddd; /* 可选：添加边框 */
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1); /* 添加阴影 */
}
</style>