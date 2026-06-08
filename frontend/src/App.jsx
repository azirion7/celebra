import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Home       from './pages/Home'
import Create     from './pages/Create'
import Experience from './pages/Experience'
import Contribute from './pages/Contribute'
import Succes     from './pages/Succes'

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#132040',
            color: '#F5EFE0',
            border: '1px solid rgba(212,165,53,0.3)',
            borderRadius: '12px',
            fontSize: '14px',
          },
        }}
      />
      <Routes>
        <Route path="/"                   element={<Home />} />
        <Route path="/creer"              element={<Create />} />
        <Route path="/p/:linkId"          element={<Experience />} />
        <Route path="/contribuer/:linkId" element={<Contribute />} />
        <Route path="/succes/:linkId"     element={<Succes />} />
      </Routes>
    </BrowserRouter>
  )
}