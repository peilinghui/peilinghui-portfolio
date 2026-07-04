import { useState } from 'react'
import DemoLayout from '../../components/DemoLayout'

type FieldType = 'input' | 'select' | 'radio' | 'textarea'

type Field = {
  id: string
  type: FieldType
  label: string
  options?: string[]
}

const palette: { type: FieldType; label: string; options?: string[] }[] = [
  { type: 'input', label: '单行输入' },
  { type: 'textarea', label: '多行文本' },
  { type: 'select', label: '下拉选择', options: ['选项 A', '选项 B', '选项 C'] },
  { type: 'radio', label: '单选题', options: ['满意', '一般', '不满意'] },
]

let fieldCounter = 0

export default function FormDesignerDemo() {
  const [fields, setFields] = useState<Field[]>([
    { id: 'f1', type: 'input', label: '姓名' },
    { id: 'f2', type: 'radio', label: '满意度', options: ['满意', '一般', '不满意'] },
  ])
  const [template, setTemplate] = useState('调查问卷')

  const addField = (item: (typeof palette)[number]) => {
    fieldCounter += 1
    setFields((prev) => [...prev, {
      id: `f${fieldCounter}`,
      type: item.type,
      label: item.label,
      options: item.options,
    }])
  }

  const removeField = (id: string) => {
    setFields((prev) => prev.filter((f) => f.id !== id))
  }

  return (
    <DemoLayout
      title="畅写文档 · 表单设计器"
      subtitle="可视化拖拽式低代码表单搭建演示"
      stack={['Vue 3', 'Element Plus', 'ECharts']}
    >
      <div className="demo-shell demo-shell--wide">
        <div className="form-designer">
          <aside className="form-designer__palette panel">
            <h3>组件库</h3>
            {palette.map((item) => (
              <button key={item.type + item.label} className="palette-item" onClick={() => addField(item)}>
                + {item.label}
              </button>
            ))}
            <h3>模板</h3>
            {['调查问卷', '投票', '报名登记'].map((t) => (
              <button
                key={t}
                className={`chip ${template === t ? 'chip--active' : ''}`}
                onClick={() => setTemplate(t)}
              >
                {t}
              </button>
            ))}
          </aside>

          <section className="form-designer__canvas panel">
            <div className="form-designer__head">
              <h3>{template}</h3>
              <span>{fields.length} 个字段</span>
            </div>
            {fields.map((field) => (
              <div key={field.id} className="form-field-block">
                <div className="form-field-block__head">
                  <strong>{field.label}</strong>
                  <button className="link-btn" onClick={() => removeField(field.id)}>删除</button>
                </div>
                {field.type === 'input' && <input className="demo-input" placeholder={`请输入${field.label}`} readOnly />}
                {field.type === 'textarea' && <textarea className="demo-input" rows={3} placeholder="请输入内容" readOnly />}
                {field.type === 'select' && (
                  <select className="demo-input">
                    {field.options?.map((o) => <option key={o}>{o}</option>)}
                  </select>
                )}
                {field.type === 'radio' && (
                  <div className="radio-row">
                    {field.options?.map((o) => (
                      <label key={o}><input type="radio" name={field.id} /> {o}</label>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>

          <aside className="form-designer__stats panel">
            <h3>填写统计</h3>
            <div className="stat-bars">
              <div><span>满意</span><div className="bar"><i style={{ width: '62%' }} /></div><em>62%</em></div>
              <div><span>一般</span><div className="bar"><i style={{ width: '28%' }} /></div><em>28%</em></div>
              <div><span>不满意</span><div className="bar"><i style={{ width: '10%' }} /></div><em>10%</em></div>
            </div>
            <button className="btn btn--primary btn--block">发布并分享</button>
          </aside>
        </div>
      </div>
    </DemoLayout>
  )
}
