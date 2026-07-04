import { useEffect, useRef, useState } from 'react'
import DemoLayout from '../../components/DemoLayout'

const docs = [
  { title: '2024 年公募基金年报摘要', type: 'PDF', scene: '年报季报' },
  { title: '舆情监测：新能源板块周报', type: 'Word', scene: '舆情资讯' },
  { title: '营销话术模板 · Q3 版本', type: 'PPT', scene: '营销' },
  { title: '基金经理访谈实录', type: '音频', scene: '舆情资讯' },
]

const scenes = ['全部', '舆情资讯', '年报季报', '营销']

export default function AiSearchDemo() {
  const [query, setQuery] = useState('基金信用风险')
  const [scene, setScene] = useState('全部')
  const [selected, setSelected] = useState(docs[0])
  const [answer, setAnswer] = useState('')
  const [streaming, setStreaming] = useState(false)
  const timerRef = useRef<number | null>(null)

  const filtered = docs.filter((d) => scene === '全部' || d.scene === scene)

  const fullAnswer =
    '根据检索到的文档，信用风险主要集中在高收益债与部分地产链敞口。建议关注 AA 及以下评级持仓占比，并结合季度舆情变化做动态预警。参考文档：2024 年公募基金年报摘要、舆情监测周报。'

  const askAi = () => {
    if (timerRef.current) window.clearInterval(timerRef.current)
    setAnswer('')
    setStreaming(true)
    let i = 0
    timerRef.current = window.setInterval(() => {
      i += 2
      setAnswer(fullAnswer.slice(0, i))
      if (i >= fullAnswer.length) {
        if (timerRef.current) window.clearInterval(timerRef.current)
        setStreaming(false)
      }
    }, 30)
  }

  useEffect(() => () => {
    if (timerRef.current) window.clearInterval(timerRef.current)
  }, [])

  return (
    <DemoLayout
      title="天问 AI 智能搜索"
      subtitle="文档检索 + 大模型流式问答演示"
      stack={['Vue 2', '流式传输', '多格式预览']}
    >
      <div className="demo-shell demo-shell--wide">
        <div className="ai-search">
          <div className="ai-search__toolbar">
            <input
              className="demo-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索企业文档..."
            />
            <button className="btn btn--primary" onClick={askAi}>AI 问答</button>
          </div>

          <div className="ai-search__scenes">
            {scenes.map((s) => (
              <button
                key={s}
                className={`chip ${scene === s ? 'chip--active' : ''}`}
                onClick={() => setScene(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="ai-search__body">
            <div className="panel">
              <h3>搜索结果</h3>
              <ul className="result-list">
                {filtered.map((doc) => (
                  <li key={doc.title}>
                    <button
                      className={`result-item ${selected.title === doc.title ? 'result-item--active' : ''}`}
                      onClick={() => setSelected(doc)}
                    >
                      <strong>{doc.title}</strong>
                      <span>{doc.type} · {doc.scene}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="panel">
              <h3>文档预览</h3>
              <div className="doc-preview">
                <p className="doc-preview__tag">{selected.type}</p>
                <h4>{selected.title}</h4>
                <p>这是 {selected.scene} 场景的示例文档内容。Demo 中模拟 PDF / Word / PPT 预览与摘要提取流程。</p>
              </div>
            </div>

            <div className="panel">
              <h3>AI 小助手 {streaming && <span className="live-dot">流式输出中</span>}</h3>
              <div className="chat-box">
                <p className="chat-q">问：请总结「{selected.title}」的核心观点</p>
                <p className="chat-a">{answer || '点击「AI 问答」开始流式回答...'}</p>
                {streaming && <button className="btn btn--ghost btn--sm" onClick={() => setStreaming(false)}>中断回答</button>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DemoLayout>
  )
}
