import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App initialPath={window.location.pathname} />
  </StrictMode>
)

// Trang đã được dựng sẵn HTML lúc build thì "nối" vào, còn không thì dựng mới
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
