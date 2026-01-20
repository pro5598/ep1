import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Sidebar from './components/layout/Sidebar'
import Footer from './components/layout/Footer'
import Dashboard from './pages/Dashboard'
import DescriptiveAnalysis from './pages/DescriptiveAnalysis'
import DiagnosticAnalysis from './pages/DiagnosticAnalysis'
import PredictiveAnalysis from './pages/PredictiveAnalysis'
import PrescriptiveAnalysis from './pages/PrescriptiveAnalysis'
import DataExplorer from './pages/DataExplorer'
import ErrorBoundary from './components/common/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <div className="flex flex-1">
            <Sidebar />
            <main className="flex-1 p-6 overflow-y-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/descriptive" element={<DescriptiveAnalysis />} />
                <Route path="/diagnostic" element={<DiagnosticAnalysis />} />
                <Route path="/predictive" element={<PredictiveAnalysis />} />
                <Route path="/prescriptive" element={<PrescriptiveAnalysis />} />
                <Route path="/explorer" element={<DataExplorer />} />
              </Routes>
            </main>
          </div>
          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  )
}

export default App
