import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <Sidebar />

      <main className="min-w-0 flex-1 p-5 sm:p-8">
        <Dashboard />
      </main>
    </div>
  )
}

export default App
