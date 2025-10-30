// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/manager/home' },
    {
      path: '/manager',
      component: () => import('../views/Manager.vue'),
      children: [
        {
          path: 'home',
          component: () => import('../views/Home.vue'),
        },
        {
          path: 'admin',
          component: () => import('../views/Admin.vue'),
          meta: { title: '管理员' },
        },
        {
          path: 'user',
          component: () => import('../views/User.vue'),
          meta: { title: '普通用户' },
        },
        {
          path: 'person',
          component: () => import('../views/Person.vue'),
          meta: { title: '个人信息' },
        },{
          path: 'chpwd',
          component: () => import('../views/ChangePassword.vue'),
          meta: { title: '修改密码' },
        },
        {
          path: 'medicine',
          component: () => import('../views/Medicine.vue'),
          meta: { title: '药品管理' },
        },
        {
          path: 'category',
          component: () => import('../views/Category.vue'),
          meta: { title: '药品分类' },
        },
        {
          path: 'notice',
          component: () => import('../views/Notice.vue'),
          meta: { title: '系统公告' },
        },
        {
          path: 'apply',
          component: () => import('../views/Apply.vue'),
          meta: { title: '采购申请' },
        },
      ],
    },
    { path: '/login', component: () => import('../views/Login.vue'), meta: { title: '登录' } },
    { path: '/register', component: () => import('../views/Register.vue'), meta: { title: '登录' } },
    { path: '/notFound', component: () => import('../views/404.vue'), meta: { title: '404' } },
    { path: '/:pathMatch(.*)', redirect: '/notFound' },
  ],
});

export default router;