import { useState } from 'react'
import DemoLayout from '../../components/DemoLayout'

const rooms = [
  { name: 'A101 · 大会议室', cap: 20, slots: ['09:00', '10:30', '14:00', '16:00'] },
  { name: 'B203 · 视频会议室', cap: 8, slots: ['09:30', '11:00', '15:00'] },
  { name: 'C305 · 洽谈室', cap: 4, slots: ['10:00', '13:30', '17:00'] },
]

export default function MeetingRoomDemo() {
  const [date, setDate] = useState('2026-06-25')
  const [booked, setBooked] = useState<Record<string, boolean>>({
    'A101 · 大会议室-14:00': true,
  })

  const toggleBook = (room: string, slot: string) => {
    const key = `${room}-${slot}`
    setBooked((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <DemoLayout
      title="会议室预定小程序"
      subtitle="企业微信内部会议室预定演示"
      stack={['Taro', '企业微信', '云同步']}
    >
      <div className="phone-frame">
        <div className="phone-frame__header">
          <span>企业微信 · 会议室</span>
          <strong>预定管理</strong>
        </div>

        <div className="phone-frame__body">
          <label className="mini-label">选择日期</label>
          <input className="demo-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />

          {rooms.map((room) => (
            <article key={room.name} className="room-card">
              <div className="room-card__head">
                <h4>{room.name}</h4>
                <span>{room.cap} 人</span>
              </div>
              <div className="slot-grid">
                {room.slots.map((slot) => {
                  const key = `${room.name}-${slot}`
                  const active = booked[key]
                  return (
                    <button
                      key={slot}
                      className={`slot-btn ${active ? 'slot-btn--booked' : ''}`}
                      onClick={() => toggleBook(room.name, slot)}
                    >
                      {slot}
                      <small>{active ? '已预定' : '可预定'}</small>
                    </button>
                  )
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </DemoLayout>
  )
}
