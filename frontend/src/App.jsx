import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'

function Placeholder({ title }) {
  return (
    <div className="px-6 py-24 text-center">
      <h1 className="text-4xl font-bold text-indigo-600">
        {title}
      </h1>
      <p className="mt-4 text-slate-600">
        This page is under development.
      </p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route element={<MainLayout />}>

          <Route index element={<Home />} />

          <Route
            path="/login"
            element={<Placeholder title="Login" />}
          />

          <Route
            path="/register"
            element={<Placeholder title="Registration" />}
          />

          <Route
            path="*"
            element={<Placeholder title="404 - Page Not Found" />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  )
}