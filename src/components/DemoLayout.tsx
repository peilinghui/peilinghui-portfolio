import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type DemoLayoutProps = {
  title: string
  subtitle: string
  stack: string[]
  children: ReactNode
}

export default function DemoLayout({ title, subtitle, stack, children }: DemoLayoutProps) {
  return (
    <div className="demo-page">
      <div className="bg-blob bg-blob--green" aria-hidden="true" />
      <div className="bg-blob bg-blob--blue" aria-hidden="true" />

      <header className="header demo-header-bar">
        <Link className="logo" to="/">peilinghui.dev</Link>
        <Link className="nav__link demo-back-link" to="/#projects">← 返回作品集</Link>
      </header>

      <div className="demo-header">
        <span className="hero__pill">Interactive Demo</span>
        <h1>{title}</h1>
        <p className="demo-header__sub">{subtitle}</p>
        <div className="tags">
          {stack.map((item) => (
            <span key={item} className="tag">{item}</span>
          ))}
        </div>
      </div>

      <main className="demo-main">{children}</main>
    </div>
  )
}
