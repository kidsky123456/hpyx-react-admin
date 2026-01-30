import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: '@umijs/max',
    menu: {
      locale: false,
    },
  },
  routes: [
    {
      path: '/',
      redirect: '/system',
    },
    {
      path: '/system',
      name: '系统管理',
      routes: [
        {
          path: '/system/sysrole',
          name: '角色管理',
          icon: 'TeamOutlined',
          component: '@/pages/system/SysRole',
        },
        {
          path: '/system/sysuser',
          name: '用户管理',
          icon: 'UserOutlined',
          component: '@/pages/system/SysUser',
        },
        {
          path: '/system/menu',
          name: '菜单管理',
          icon: 'MenuOutlined',
          component: '@/pages/system/SysMenu',
        },
      ],
    },
  ],
  npmClient: 'pnpm',
});
