import { useState } from 'react'
import DemoLayout from '../../components/DemoLayout'

const tabs = ['推荐', '前端', 'AI', '产品']

const topics = [
  { user: 'Lin', domain: '前端', title: 'Vue3 组合式 API 最佳实践', likes: 128, comments: 34 },
  { user: 'Mia', domain: 'AI', title: '大模型 RAG 在企业搜索中的落地', likes: 96, comments: 21 },
  { user: 'Chen', domain: '产品', title: '如何设计低代码表单设计器', likes: 74, comments: 18 },
  { user: 'Pei', domain: '前端', title: 'ECharts 大屏性能优化经验', likes: 152, comments: 42 },
]

export default function SocialAppDemo() {
  const [tab, setTab] = useState('推荐')
  const [liked, setLiked] = useState<Record<string, boolean>>({})

  const list = tab === '推荐'
    ? topics
    : topics.filter((t) => t.domain === tab)

  return (
    <DemoLayout
      title="领域 APP"
      subtitle="社交话题 · 领域推荐 · 互动讨论演示"
      stack={['React Native', 'Dva', 'WebSocket']}
    >
      <div className="phone-frame">
        <div className="phone-frame__header">
          <span>领域</span>
          <strong>发现</strong>
        </div>

        <div className="phone-frame__tabs">
          {tabs.map((t) => (
            <button key={t} className={`tab-btn ${tab === t ? 'tab-btn--active' : ''}`} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>

        <div className="phone-frame__body feed-list">
          {list.map((topic) => (
            <article key={topic.title} className="feed-card">
              <div className="feed-card__meta">
                <span className="avatar">{topic.user[0]}</span>
                <div>
                  <strong>{topic.user}</strong>
                  <small>{topic.domain}</small>
                </div>
              </div>
              <h4>{topic.title}</h4>
              <div className="feed-card__actions">
                <button
                  className={`like-btn ${liked[topic.title] ? 'like-btn--active' : ''}`}
                  onClick={() => setLiked((prev) => ({ ...prev, [topic.title]: !prev[topic.title] }))}
                >
                  ♥ {topic.likes + (liked[topic.title] ? 1 : 0)}
                </button>
                <span>💬 {topic.comments}</span>
                <span>↗ 分享</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </DemoLayout>
  )
}
