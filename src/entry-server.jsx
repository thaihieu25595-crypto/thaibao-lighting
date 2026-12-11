// Dùng lúc build để dựng sẵn HTML cho từng trang (Google đọc được nội dung)
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { ALL_PATHS, SITE_URL, SITE_NAME, HOTLINE, ZALO_URL, FACEBOOK_URL, fmt, resolveRoute, getMeta } from './data.js'

export function render(path) {
  return renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>
  )
}
