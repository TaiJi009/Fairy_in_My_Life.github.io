import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { RagdollGuidePage } from './pages/RagdollGuidePage'

export default function App() {
  const baseUrl = import.meta.env.BASE_URL
  const basename =
    baseUrl === '/' ? undefined : baseUrl.replace(/\/$/, '')

  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/" element={<RagdollGuidePage />} />
      </Routes>
    </BrowserRouter>
  )
}
