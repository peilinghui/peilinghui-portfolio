import { useEffect, useRef, useState } from 'react'
import DemoLayout from '../../components/DemoLayout'

type Rect = { x: number; y: number; w: number; h: number; label: string }

const initialRects: Rect[] = [
  { x: 80, y: 120, w: 90, h: 50, label: '车辆' },
  { x: 220, y: 180, w: 40, h: 80, label: '行人' },
]

export default function AnnotationDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [tool, setTool] = useState<'rect' | 'polygon'>('rect')
  const [rects, setRects] = useState<Rect[]>(initialRects)
  const drawingRef = useRef<{ x: number; y: number } | null>(null)

  const renderCanvas = (items: Rect[], temp?: Rect | null) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#f8fafc'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.strokeStyle = '#e2e8f0'
    for (let i = 0; i < 6; i += 1) {
      ctx.beginPath()
      ctx.moveTo(0, 40 + i * 45)
      ctx.lineTo(canvas.width, 40 + i * 45)
      ctx.stroke()
    }

    const all = temp ? [...items, temp] : items
    all.forEach((r, idx) => {
      ctx.strokeStyle = idx === all.length - 1 && temp ? '#f59e0b' : '#0ea5e9'
      ctx.lineWidth = 2
      ctx.strokeRect(r.x, r.y, r.w, r.h)
      ctx.fillStyle = 'rgba(14, 165, 233, 0.1)'
      ctx.fillRect(r.x, r.y, r.w, r.h)
      ctx.fillStyle = '#334155'
      ctx.font = '12px sans-serif'
      ctx.fillText(r.label, r.x + 4, r.y - 6)
    })
  }

  useEffect(() => {
    renderCanvas(rects)
  }, [rects])

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const point = getPoint(e)
    if (!point) return
    drawingRef.current = point
  }

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const start = drawingRef.current
    const point = getPoint(e)
    if (!start || !point) return
    const temp = {
      x: Math.min(start.x, point.x),
      y: Math.min(start.y, point.y),
      w: Math.abs(point.x - start.x),
      h: Math.abs(point.y - start.y),
      label: tool === 'rect' ? '车辆' : '车道线',
    }
    renderCanvas(rects, temp)
  }

  const handleUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const start = drawingRef.current
    const point = getPoint(e)
    drawingRef.current = null
    if (!start || !point) return

    const next = {
      x: Math.min(start.x, point.x),
      y: Math.min(start.y, point.y),
      w: Math.abs(point.x - start.x),
      h: Math.abs(point.y - start.y),
      label: tool === 'rect' ? '车辆' : '车道线',
    }

    if (next.w > 8 && next.h > 8) {
      setRects((prev) => [...prev, next])
    } else {
      renderCanvas(rects)
    }
  }

  return (
    <DemoLayout
      title="易图通数智标注平台"
      subtitle="2D Canvas 标注工具 · 矩形框与预标注演示"
      stack={['React', 'Canvas', 'Three.js']}
    >
      <div className="demo-shell demo-shell--wide">
        <div className="annotation-demo">
          <div className="annotation-demo__toolbar panel">
            <button className={`chip ${tool === 'rect' ? 'chip--active' : ''}`} onClick={() => setTool('rect')}>矩形框</button>
            <button className={`chip ${tool === 'polygon' ? 'chip--active' : ''}`} onClick={() => setTool('polygon')}>折线/多边形</button>
            <button className="btn btn--ghost btn--sm" onClick={() => setRects([])}>清空</button>
            <button className="btn btn--primary btn--sm" onClick={() => setRects((prev) => [...prev, { x: 320, y: 90, w: 70, h: 45, label: '车辆' }])}>AI 预标注</button>
            <span className="annotation-demo__count">已标注 {rects.length} 个目标</span>
          </div>

          <div className="annotation-demo__stage panel">
            <canvas
              ref={canvasRef}
              width={720}
              height={360}
              className="annotation-canvas"
              onPointerDown={handleDown}
              onPointerMove={handleMove}
              onPointerUp={handleUp}
            />
          </div>

          <aside className="annotation-demo__side panel">
            <h3>标签组</h3>
            <div className="tags">
              {['车辆', '行人', '车道线', '红绿灯'].map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <h3>任务流程</h3>
            <ol className="flow-list">
              <li>标注员绘制目标框</li>
              <li>质检员审核准确率</li>
              <li>校正员修正后导出数据集</li>
            </ol>
          </aside>
        </div>
      </div>
    </DemoLayout>
  )
}
