import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ConfigProvider } from './config/ConfigContext.jsx';
import { SiteGate } from './auth/SiteGate.jsx';
import './styles/global.css';

// 配置页独立分包，前台首屏不加载后台代码与样式
const AdminPage = lazy(() => import('./admin/AdminPage.jsx'));

// /admin 为用户要求的隐藏配置路由；不是服务端鉴权，仅作为前端入口隐藏。
const pathname = window.location.pathname.replace(/\/+$/, '').toLowerCase();
const isAdmin = pathname.endsWith('/admin');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ConfigProvider>
      <SiteGate>
        {isAdmin ? (
          <Suspense
            fallback={
              <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: '#a8b6c6', fontSize: 12 }}>
                正在读取配置…
              </div>
            }
          >
            <AdminPage />
          </Suspense>
        ) : (
          <App />
        )}
      </SiteGate>
    </ConfigProvider>
  </StrictMode>,
);
