import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'

const AiSearchDemo = lazy(() => import('./pages/demos/AiSearchDemo'))
const DashboardDemo = lazy(() => import('./pages/demos/DashboardDemo'))
const FormDesignerDemo = lazy(() => import('./pages/demos/FormDesignerDemo'))
const AnnotationDemo = lazy(() => import('./pages/demos/AnnotationDemo'))
const MeetingRoomDemo = lazy(() => import('./pages/demos/MeetingRoomDemo'))
const SocialAppDemo = lazy(() => import('./pages/demos/SocialAppDemo'))
const IoTDemo = lazy(() => import('./pages/demos/IoTDemo'))
const SavePlanDemo = lazy(() => import('./pages/demos/SavePlanDemo'))
const NotFound = lazy(() => import('./pages/NotFound'))

function DemoFallback() {
  return (
    <div className="demo-loading">
      <span className="demo-loading__dot" />
      加载 Demo 中...
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<DemoFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demo/ai-search" element={<AiSearchDemo />} />
          <Route path="/demo/dashboard" element={<DashboardDemo />} />
          <Route path="/demo/form-designer" element={<FormDesignerDemo />} />
          <Route path="/demo/annotation" element={<AnnotationDemo />} />
          <Route path="/demo/meeting-room" element={<MeetingRoomDemo />} />
          <Route path="/demo/social-app" element={<SocialAppDemo />} />
          <Route path="/demo/iot" element={<IoTDemo />} />
          <Route path="/demo/save-plan" element={<SavePlanDemo />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}
