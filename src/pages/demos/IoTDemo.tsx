import { useState } from 'react'
import DemoLayout from '../../components/DemoLayout'

type Device = {
  id: string
  name: string
  icon: string
  online: boolean
  value?: number | boolean
  unit?: string
}

const initialDevices: Device[] = [
  { id: 'light', name: '客厅灯', icon: '💡', online: true, value: true },
  { id: 'ac', name: '空调', icon: '❄️', online: true, value: 24, unit: '°C' },
  { id: 'curtain', name: '窗帘', icon: '🪟', online: true, value: 60, unit: '%' },
  { id: 'door', name: '门磁', icon: '🚪', online: true, value: false },
  { id: 'humidifier', name: '香薰机', icon: '🌿', online: false, value: false },
  { id: 'cooker', name: '料理机', icon: '🍳', online: true, value: false },
]

export default function IoTDemo() {
  const [devices, setDevices] = useState(initialDevices)
  const [room, setRoom] = useState('客厅')

  const toggle = (id: string) => {
    setDevices((prev) => prev.map((d) => {
      if (d.id !== id) return d
      if (typeof d.value === 'boolean') return { ...d, value: !d.value }
      return d
    }))
  }

  const adjust = (id: string, delta: number) => {
    setDevices((prev) => prev.map((d) => {
      if (d.id !== id || typeof d.value !== 'number') return d
      return { ...d, value: Math.max(16, Math.min(30, d.value + delta)) }
    }))
  }

  return (
    <DemoLayout
      title="涂鸦智能 APP"
      subtitle="IoT 设备控制面板 · RN 混合开发演示"
      stack={['React Native', 'Hybrid', 'Redux']}
    >
      <div className="phone-frame">
        <div className="phone-frame__header">
          <span>智能家居</span>
          <strong>{room}</strong>
        </div>

        <div className="phone-frame__tabs">
          {['客厅', '卧室', '厨房'].map((r) => (
            <button key={r} className={`tab-btn ${room === r ? 'tab-btn--active' : ''}`} onClick={() => setRoom(r)}>
              {r}
            </button>
          ))}
        </div>

        <div className="phone-frame__body device-grid">
          {devices.map((device) => (
            <article key={device.id} className={`device-card ${device.online ? '' : 'device-card--offline'}`}>
              <div className="device-card__head">
                <span>{device.icon}</span>
                <strong>{device.name}</strong>
              </div>
              <p>{device.online ? '在线' : '离线'}</p>

              {typeof device.value === 'boolean' && (
                <button
                  className={`switch ${device.value ? 'switch--on' : ''}`}
                  onClick={() => toggle(device.id)}
                  disabled={!device.online}
                >
                  <i />
                </button>
              )}

              {typeof device.value === 'number' && (
                <div className="device-controls">
                  <button onClick={() => adjust(device.id, -1)} disabled={!device.online}>-</button>
                  <span>{device.value}{device.unit}</span>
                  <button onClick={() => adjust(device.id, 1)} disabled={!device.online}>+</button>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </DemoLayout>
  )
}
