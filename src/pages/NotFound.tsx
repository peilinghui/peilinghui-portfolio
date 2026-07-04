import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>页面不存在，可能 Demo 地址有误。</p>
      <Link className="btn btn--primary" to="/">
        返回首页
      </Link>
    </div>
  )
}
