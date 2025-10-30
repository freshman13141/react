<template>
  <div>
    <!-- 搜索区域 -->
    <div class="card" style="margin-bottom: 5px;">
      <el-input
        style="width: 300px;"
        clearable
        @clear="load"
        v-model="data.medicineName"
        placeholder="请输入药品名"
        :prefix-icon="Search"
      ></el-input>
      <el-button type="primary" @click="load" icon="Search" style="margin-left: 10px;">查询</el-button>
      <el-button @click="reset" style="margin-left: 30px;">重置</el-button>
    </div>

    <!-- 按钮区域 -->
    <div class="card" style="margin-bottom: 5px;" v-if="accountInfo.role==='ADMIN'">
      <el-button type="success" @click="handleAdd">新增</el-button>
      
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
        <el-table-column prop="medicineName" label="药品名"  />
        <el-table-column prop="categoryName" label="药品分类" />
        
        <el-table-column prop="number" label="库存" />
        <el-table-column label="操作"  width="250" v-if="accountInfo.role==='ADMIN'">
          <template #default="scope">
            <el-button type="primary" icon="Edit" circle @click="handleEdit(scope.row)"></el-button>
            <el-button type="danger" icon="Delete" circle @click="handleDelete(scope.row.id)"></el-button>
        </template>
        </el-table-column>
        <el-table-column label="操作"  width="250" v-if="accountInfo.role==='USER'">
          <template #default="scope">
            <el-button type="primary" icon="Edit" @click="buy(scope.row)">采购</el-button>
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

      <el-form-item prop="medicineName" label="药品名" :label-width="formLabelWidth">
        <el-input v-model="data.form.medicineName" autocomplete="off" />
      </el-form-item>

      <el-form-item prop="categoryId" label="分类名" :label-width="formLabelWidth">
        <el-select
          v-model="data.form.categoryId"
          size="large"
          style="width: 100%"
        >
          <el-option
            v-for="item in data.options"
            :key="item.id"
            :label="item.categoryName"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      
      <el-form-item prop="number" label="库存数" :label-width="formLabelWidth">
        <el-input v-model="data.form.number" autocomplete="off" />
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
  medicineName: '',
  name: '',
  options: [],
  pageNum: 1,
  pageSize: 10,
  total: 0,
  tableData: [],
  dialogFormVisible: false,
  form: {},
  rules:{
    
    medicineName:[
      {required:true,message:'请填写药品名',trigger:'blur'}
    ],
    number:[
      {required:true,message:'请填写库存',trigger:'blur'}
    ],
    categoryId:[
      {required:true,message:'请填写药品名',trigger:'change'}
    ],
  },
  rows:[],
  ids:[]
});



const formRef = ref()
const load = () => {
  request
    .get('/medicine/selectPage', {
      params: {
        pageNum: data.pageNum,
        pageSize: data.pageSize,
        medicineName:data.medicineName,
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
  data.medicineName = ''
  data.name = ''
  load()
}

const handleAdd = () =>{
  data.dialogFormVisible = true
  data.form = {}
}

const addMedicine = () => {
  formRef.value.validate((valid) => {
    if (valid){
      request.post('/medicine/addMedicine',data.form).then(res => {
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
      request.put('/medicine/update',data.form).then(res => {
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
  data.form.id ? update() : addMedicine()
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
    request.delete('/medicine/delete/'+id).then(res => {
      if (res.code === '200') {
          ElMessage.success("删除成功")
          load()
          
        } else {
          ElMessage.error(res.message);
        }
    }).catch(err => {})
  })
}


const getAllCategory = ()=>{
  request
    .get('/category/selectAll', {
    })
    .then((res) => {
      if (res.code === '200') {
        data.options = res.data;
      } else {
        ElMessage.error(res.message);
      }
    });
}
getAllCategory()

const buy = (row)=>{
  request.post('/apply/addApply',{userId:accountInfo.id,medicineId:row.id}).then(res => {
      if (res.code === '200') {
          data.dialogFormVisible = false
          ElMessage.success("采购申请成功，等待管理员审核")
          load()
          
        } else {
          ElMessage.error(res.message);
        }
    })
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