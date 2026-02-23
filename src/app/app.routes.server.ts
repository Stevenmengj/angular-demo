import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // 搜索页 - 服务端渲染（有查询参数，不适合预渲染）
  {
    path: 'search',
    renderMode: RenderMode.Server
  },
  // 分类页 - 服务端渲染（动态参数，不适合预渲染）
  {
    path: 'category/:category',
    renderMode: RenderMode.Server
  },
  // 购物车 - 服务端渲染（需要登录状态）
  {
    path: 'cart',
    renderMode: RenderMode.Server
  },
  // 登录页 - 预渲染
  {
    path: 'login',
    renderMode: RenderMode.Prerender
  },
  // 首页 - 预渲染
  {
    path: '',
    renderMode: RenderMode.Prerender
  },
  // 其他所有路由 - 服务端渲染
  {
    path: '**',
    renderMode: RenderMode.Server
  }
];
