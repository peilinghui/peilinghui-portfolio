import DemoLayout from '../../components/DemoLayout'

export default function SavePlanDemo() {
  return (
    <DemoLayout
      title="存够计划本"
      subtitle="微信扫码体验 · 储蓄目标规划与进度追踪"
      stack={['微信小程序', 'Taro', '云开发']}
    >
      <div className="miniapp-showcase">
        <div className="miniapp-showcase__qrcode">
          <img
            src="/projects/save-plan-qrcode.png"
            alt="存够计划本小程序二维码"
            width={220}
            height={220}
          />
        </div>
        <p className="miniapp-showcase__hint">微信扫一扫，打开小程序</p>
        <div className="miniapp-showcase__features">
          <article className="content-card">
            <h3>目标规划</h3>
            <p>设定储蓄目标与期限，清晰追踪「存够」进度。</p>
          </article>
          <article className="content-card">
            <h3>进度可视化</h3>
            <p>用图表直观展示累计金额与完成比例，激励持续存钱。</p>
          </article>
          <article className="content-card">
            <h3>轻量记录</h3>
            <p>快速记账、回顾历史，把存钱变成可坚持的日常习惯。</p>
          </article>
        </div>
      </div>
    </DemoLayout>
  )
}
