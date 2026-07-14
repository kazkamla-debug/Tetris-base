import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Partners from './pages/Partners'
import Accounts from './pages/Accounts'
import UseCase from './pages/UseCase'
import SalesPlay from './pages/SalesPlay'
import Meeting from './pages/Meeting'
import Forecast from './pages/Forecast'
import WeeklyReview from './pages/WeeklyReview'
import Plan90 from './pages/Plan90'
import Concepts from './pages/Concepts'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="partners" element={<Partners />} />
          <Route path="accounts" element={<Accounts />} />
          <Route path="use-case" element={<UseCase />} />
          <Route path="sales-play" element={<SalesPlay />} />
          <Route path="meeting" element={<Meeting />} />
          <Route path="forecast" element={<Forecast />} />
          <Route path="weekly-review" element={<WeeklyReview />} />
          <Route path="plan-90" element={<Plan90 />} />
          <Route path="concepts" element={<Concepts />} />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
