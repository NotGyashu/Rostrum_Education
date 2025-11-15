import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import USAdmissions from './pages/UG/USAdmissions'
import Contact from './pages/Contact'

const router = createBrowserRouter([
  { 
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <USAdmissions />,
      },
      {
        path: '/us-admissions',
        element: <USAdmissions />,
      },
      {
        path: '/contact',
        element: <Contact />,
      },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
