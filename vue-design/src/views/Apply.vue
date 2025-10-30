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
    <!-- <div class="card" style="margin-bottom: 5px;" v-if="accountInfo.role==='USER'">
      <el-button type="success" @click="handleAdd">新增采购申请</el-button>
      
    </div> -->

    <!-- 表格容器 -->
    <div class="table-container" style="max-height: calc(100vh - 250px); overflow-y: auto; margin-bottom: 10px;">
      <el-table
        :data="data.tableData"
        @selection-change="handleSelectionChange"
        style="width: 100%"
        height="445px"
        :header-cell-style="{ backgroundColor: '#e9f4ff' }"
      >

        <el-table-column prop="medicineName" label="药品名" />
        <el-table-column prop="name" label="申请人" />
        <el-table-column prop="time" label="申请时间" />
        <el-table-column prop="status" label="审批状态" >
          <template v-slot="scope">
              <el-tag type="warning" v-if="scope.row.status === '待审核'">{{ scope.row.status }}</el-tag>
              <el-tag type="success" v-if="scope.row.status==='审核通过'">{{ scope.row.status }}</el-tag>
              <el-tag type="danger" v-if="scope.row.status==='审核不通过'">{{ scope.row.status }}</el-tag>
          </template>
        </el-table-column>
        

        <el-table-column label="操作"  width="250" v-if="accountInfo.role==='USER'">
          <template #default="scope">
            <el-button :disabled="scope.row.status!=='待审核'" type="primary" icon="Edit" circle @click="handleEdit(scope.row)"></el-button>
            <el-button :disabled="scope.row.status!=='待审核'" type="danger" icon="Delete" circle @click="handleDelete(scope.row.id)"></el-button>
        </template>
        </el-table-column>

        <el-table-column label="操作"  width="250" v-if="accountInfo.role==='ADMIN'">
          <template #default="scope">
            <el-button :disabled="scope.row.status!=='待审核'" type="primary" @click="handleEdit(scope.row)">审核</el-button>
          </template>
        </el-table-column>
        <el-table-column prop="reason" label="审批说明" />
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

      <!-- <el-form-item prop="title" label="标题" :label-width="formLabelWidth" v-if="accountInfo.role==='USER'">
        <el-input v-model="data.form.title" autocomplete="off" />
      </el-form-item>
      
      <el-form-item prop="content" label="采购详情" :label-width="formLabelWidth" v-if="accountInfo.role==='USER'">
        <el-input v-model="data.form.content" autocomplete="off" />
      </el-form-item> -->

      <el-form-item prop="status" label="审批状态" :label-width="formLabelWidth" v-if="accountInfo.role==='ADMIN'">
        <el-radio-group v-model="data.form.status">
          <el-radio-button label="待审核" value="待审核" />
          <el-radio-button label="审核通过" value="审核通过" />
          <el-radio-button label="审核不通过" value="审核不通过" />
        </el-radio-group>
      </el-form-item>
      <el-form-item prop="reason" label="申请说明" :label-width="formLabelWidth" v-if="accountInfo.role==='ADMIN' && data.form.status==='审核不通过'">
        <el-input v-model="data.form.reason" autocomplete="off" />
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
    
    title:[
      {required:true,message:'请填写标题',trigger:'blur'}
    ],
    content:[
      {required:true,message:'请填写申请内容',trigger:'blur'}
    ],
  
  },
  rows:[],
  ids:[]
});



const formRef = ref()
const load = () => {
  request
    .get('/apply/selectPage', {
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
  load()
}

const handleAdd = () =>{
  data.dialogFormVisible = true
  data.form = {}
}

const addApply = () => {
  formRef.value.validate((valid) => {
    if (valid){
      request.post('/apply/addApply',data.form).then(res => {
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
      request.put('/apply/update',data.form).then(res => {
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
  data.form.id ? update() : addApply()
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
    request.delete('/apply/delete/'+id).then(res => {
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