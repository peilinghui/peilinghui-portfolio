import ReactECharts from 'echarts-for-react'
import DemoLayout from '../../components/DemoLayout'

const pieOption = {
  backgroundColor: 'transparent',
  tooltip: { trigger: 'item' },
  legend: { bottom: 0, textStyle: { color: '#6b7280' } },
  series: [{
    type: 'pie',
    radius: ['42%', '68%'],
    itemStyle: { borderRadius: 6, borderColor: '#ffffff', borderWidth: 2 },
    label: { color: '#64748b' },
    data: [
      { value: 38, name: 'AAA' },
      { value: 27, name: 'AA+' },
      { value: 18, name: 'AA' },
      { value: 12, name: 'AA-' },
      { value: 5, name: 'BBB 及以下' },
    ],
  }],
  color: ['#22c55e', '#3b82f6', '#06b6d4', '#8b5cf6', '#f472b6'],
}

const barOption = {
  backgroundColor: 'transparent',
  tooltip: { trigger: 'axis' },
  grid: { left: 40, right: 16, top: 24, bottom: 28 },
  xAxis: {
    type: 'category',
    data: ['利率债', '信用债', '可转债', 'ABS', '同业存单'],
    axisLabel: { color: '#6b7280' },
    axisLine: { lineStyle: { color: '#e5e7eb' } },
  },
  yAxis: {
    type: 'value',
    axisLabel: { color: '#6b7280' },
    splitLine: { lineStyle: { color: '#f3f4f6' } },
  },
  series: [{
    type: 'bar',
    data: [12.4, 8.6, 5.2, 3.8, 2.1],
    itemStyle: {
      borderRadius: [6, 6, 0, 0],
      color: {
        type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
        colorStops: [
          { offset: 0, color: '#22c55e' },
          { offset: 1, color: '#3b82f6' },
        ],
      },
    },
  }],
}

const tableRows = [
  ['信用债 A', 'AA+', '2.8 亿', '中'],
  ['信用债 B', 'AA', '1.6 亿', '中高'],
  ['地产链 C', 'BBB', '0.9 亿', '高'],
  ['同业存单 D', 'AAA', '3.2 亿', '低'],
]

export default function DashboardDemo() {
  return (
    <DemoLayout
      title="大数据驾驶舱"
      subtitle="信用风险模块 · 图表与表格联动演示"
      stack={['Vue 3', 'ECharts', 'Pinia']}
    >
      <div className="demo-shell demo-shell--wide">
        <div className="dashboard-grid">
          <div className="panel panel--stat">
            <span>信用风险持仓</span>
            <strong>8.5 亿</strong>
            <small>较上季度 +6.2%</small>
          </div>
          <div className="panel panel--stat">
            <span>高风险占比</span>
            <strong>12.4%</strong>
            <small>预警阈值 15%</small>
          </div>
          <div className="panel panel--stat">
            <span>评级下调数量</span>
            <strong>3</strong>
            <small>本季度新增</small>
          </div>

          <div className="panel chart-panel">
            <h3>信用风险评级分布</h3>
            <ReactECharts option={pieOption} style={{ height: 280 }} />
          </div>

          <div className="panel chart-panel">
            <h3>分类持仓（亿元）</h3>
            <ReactECharts option={barOption} style={{ height: 280 }} />
          </div>

          <div className="panel table-panel">
            <h3>持仓明细</h3>
            <table className="demo-table">
              <thead>
                <tr>
                  <th>标的</th>
                  <th>评级</th>
                  <th>规模</th>
                  <th>风险</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => <td key={cell}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DemoLayout>
  )
}
