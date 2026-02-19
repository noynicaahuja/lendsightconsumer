import Sidebar from './components/Sidebar'
import CDComparePage from './components/CDComparePage'

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <CDComparePage />
      </main>
    </div>
  )
}
