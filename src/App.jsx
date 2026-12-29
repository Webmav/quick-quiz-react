import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { Analytics } from '@vercel/analytics/react'
import { createContext, useContext, useState } from 'react'
import { ToastContainer } from 'react-toastify';

import HomePage from './assets/pages/HomePage'
import MainLayout from './assets/layouts/MainLayout'
import QuizPage from './assets/pages/QuizPage'
import ScorePage from './assets/pages/ScorePage'


//////////////<<
const ApplicantContext = createContext(null)

export function useApplicant() {
  return useContext(ApplicantContext)
} 
//////////////^^

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path='/quiz-page' element={<QuizPage />} />
      <Route path='/score-page' element={<ScorePage />} />
    </Route>
  )
)

export default function App() {
  const [applicantId, setApplicantId] = useState()

  function settingApplicantId(applicantId) {
    setApplicantId(applicantId)
  }
  
  return (
    <>
      <ApplicantContext.Provider value={{ applicantId, settingApplicantId }}>
        <RouterProvider router={router} />
        <SpeedInsights />
        <Analytics />
      </ApplicantContext.Provider>
      <ToastContainer position="top-right" autoClose="2000" />
    </>
  )
}


//toast