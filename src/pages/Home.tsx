import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
  profile,
  skills,
  experience,
  projects,
  projectCategories,
  education,
  navItems,
} from '../data/profile'

const stats = [
  { num: '8', unit: '+', label: '年前端开发经验' },
  { num: '8', unit: '', label: '可交互项目 Demo' },
  { num: 'Vue', unit: ' / React', label: '双栈工程实践' },
  { num: 'AI', unit: '+', label: '搜索 · 可视化 · 3D 标注' },
]

const sectionLabels: Record<string, { zh: string; en: string }> = {
  projects: { zh: '项目作品', en: 'PROJECTS' },
  about: { zh: '关于我', en: 'ABOUT' },
  skills: { zh: '技能栈', en: 'SKILLS' },
  experience: { zh: '工作经历', en: 'EXPERIENCE' },
  education: { zh: '教育背景', en: 'EDUCATION' },
  contact: { zh: '联系方式', en: 'CONTACT' },
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1)
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="page">
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="header__inner">
          <a className="logo" href="#top" onClick={(e) => { e.preventDefault(); scrollTo('top') }}>
            {profile.name}
          </a>

          <nav className={`nav ${menuOpen ? 'nav--open' : ''}`}>
            {navItems.slice(2, 5).map((item) => (
              <button key={item.id} className="nav__link" onClick={() => scrollTo(item.id)}>
                {item.label}
              </button>
            ))}
          </nav>

          <button className="menu-btn" aria-label="菜单" onClick={() => setMenuOpen((v) => !v)}>
            <span /><span />
          </button>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="hero__content">
          <p className="hero__greeting">你好，我是</p>
          <h1 className="hero__title">{profile.name}</h1>
          <p className="hero__roles">{profile.title} · {profile.location}</p>
          <div className="hero__actions">
            <button className="btn btn--primary" onClick={() => scrollTo('projects')}>
              从项目 Demo 开始 →
            </button>
            <button className="btn btn--secondary" onClick={() => scrollTo('contact')}>
              联系我
            </button>
          </div>
        </div>
      </section>

      <section className="hero-strip">
        <p className="hero-strip__intro">{profile.tagline}</p>
        <p className="hero-strip__meta">
          {education[0].school}（{education[0].degree}） · {education[1].school}（{education[1].degree}） · 定居{profile.location}
        </p>
      </section>

      <section className="stats-bar" aria-label="亮点数据">
        <div className="stats-bar__grid">
          {stats.map((item) => (
            <div key={item.label} className="stat-item">
              <div className="stat-item__num">
                {item.num}
                {item.unit && <span className="stat-item__unit">{item.unit}</span>}
              </div>
              <p className="stat-item__label">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <main className="main-wrap">
        <section id="projects" className="section">
          <SectionLabel zh={sectionLabels.projects.zh} en={sectionLabels.projects.en} />
          <p className="section-tip">按端分类展示，均可点击进入交互 Demo。</p>
          {projectCategories.map((category) => {
            const items = projects.filter((p) => p.category === category.id)
            if (items.length === 0) return null
            return (
              <div key={category.id} className="project-category">
                <h3 className="project-category__title">
                  {category.label} · {category.en}
                </h3>
                <div className="projects-grid">
                  {items.map((project) => (
                    <Link key={project.slug} to={project.demoPath} className="project-card">
                      <div className="project-card__top">
                        <span className="feature-card__badge">
                          {project.period !== '—' ? project.period : 'Demo'}
                        </span>
                        <span className="feature-card__arrow">→</span>
                      </div>
                      <h3>{project.name}</h3>
                      <p>{project.desc}</p>
                      {project.qrcode && (
                        <div className="project-card__qrcode">
                          <img src={project.qrcode} alt={`${project.name} 小程序二维码`} />
                          <span>微信扫码体验</span>
                        </div>
                      )}
                      <div className="tags">
                        {project.stack.map((s) => (
                          <span key={s} className="tag">{s}</span>
                        ))}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </section>

        <SectionDivider />

        <section id="about" className="section">
          <SectionLabel zh={sectionLabels.about.zh} en={sectionLabels.about.en} />
          <div className="about-grid">
            {profile.about.map((text) => (
              <p key={text} className="content-card">{text}</p>
            ))}
          </div>
          <div className="about-quote">
            <p>在代码里，长出生产力 — 把复杂业务做成清晰好用的产品。</p>
          </div>
        </section>

        <SectionDivider />

        <section id="skills" className="section">
          <SectionLabel zh={sectionLabels.skills.zh} en={sectionLabels.skills.en} />
          <div className="skills-grid">
            {skills.map((group) => (
              <article key={group.category} className="content-card">
                <h3>{group.category}</h3>
                <div className="tags">
                  {group.items.map((item) => (
                    <span key={item} className="tag">{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <SectionDivider />

        <section id="experience" className="section">
          <SectionLabel zh={sectionLabels.experience.zh} en={sectionLabels.experience.en} />
          <div className="timeline">
            {experience.map((item) => (
              <article key={item.company} className="timeline__item content-card">
                <div className="timeline__meta">
                  <span className="timeline__period">{item.period}</span>
                  <span className="timeline__role">{item.role}</span>
                </div>
                <h3>{item.company}</h3>
                <ul>
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <SectionDivider />

        <section id="education" className="section">
          <SectionLabel zh={sectionLabels.education.zh} en={sectionLabels.education.en} />
          <div className="edu-grid">
            {education.map((item) => (
              <article key={item.school + item.period} className="content-card">
                <span className="edu-card__period">{item.period}</span>
                <h3>{item.school}</h3>
                <p>{item.major}</p>
                <span className="edu-card__degree">{item.degree}</span>
              </article>
            ))}
          </div>
        </section>

        <SectionDivider />

        <section id="contact" className="section">
          <SectionLabel zh={sectionLabels.contact.zh} en={sectionLabels.contact.en} />
          <div className="content-card contact-card">
            <p>欢迎交流合作，期待与您一起构建优秀的前端产品。</p>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              <span>{profile.hometown} · 定居{profile.location}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </div>
  )
}

function SectionLabel({ zh, en }: { zh: string; en: string }) {
  return (
    <div className="section-label">
      <span>{zh} · {en}</span>
    </div>
  )
}

function SectionDivider() {
  return (
    <div className="section-divider" aria-hidden="true">
      <span className="section-divider__dot" />
    </div>
  )
}
