import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts'
import { sectorStats, skillDemand } from '../data/jobsData'
import { COLORS } from '../utils/constants'
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'

const DiagnosticAnalysis = () => {
  const growthAnalysis = sectorStats.map(s => ({
    ...s,
    status: s.growthRate > 20 ? 'High' : s.growthRate > 12 ? 'Medium' : 'Low'
  }))

  const insights = [
    {
      title: 'IT Sector Leading Growth',
      description: 'IT sector shows 26.5% annual growth, driven by cybersecurity and data science demand',
      type: 'positive',
      icon: TrendingUp
    },
    {
      title: 'Education Sector Stagnant',
      description: 'Education sector growth at only 8% with lower average salaries',
      type: 'negative',
      icon: TrendingDown
    },
    {
      title: 'Healthcare Critical Shortage',
      description: 'Very high demand (9.5/10) but salary growth lagging behind other sectors',
      type: 'warning',
      icon: AlertCircle
    }
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Diagnostic Analysis</h1>
      <p className="text-gray-600 mb-6">
        Understanding why certain trends exist in Nepal's job market and identifying root causes of sector performance.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {insights.map((insight, idx) => {
          const Icon = insight.icon
          const colorMap = {
            positive: 'bg-green-50 border-green-200 text-green-700',
            negative: 'bg-red-50 border-red-200 text-red-700',
            warning: 'bg-orange-50 border-orange-200 text-orange-700'
          }
          return (
            <div key={idx} className={`card border-l-4 ${colorMap[insight.type]}`}>
              <div className="flex items-start">
                <Icon className="h-5 w-5 mr-2 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">{insight.title}</h3>
                  <p className="text-sm opacity-90">{insight.description}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Growth Rate vs Job Availability</h2>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="jobCount" name="Job Count" />
              <YAxis dataKey="growthRate" name="Growth Rate (%)" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Legend />
              <Scatter name="Sectors" data={sectorStats} fill={COLORS.primary}>
                {sectorStats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.sector] || COLORS.primary} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <p className="text-sm text-gray-600 mt-2">
            Bubble position shows relationship between market size and growth potential
          </p>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Salary vs Demand Analysis</h2>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="avgSalary" name="Avg Salary" />
              <YAxis dataKey="demandLevel" name="Demand Level" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Legend />
              <Scatter name="Sectors" data={sectorStats} fill={COLORS.secondary}>
                {sectorStats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.sector] || COLORS.secondary} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <p className="text-sm text-gray-600 mt-2">
            Healthcare shows high demand but lower pay - potential for salary correction
          </p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">In-Demand Skills Analysis</h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={skillDemand}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="skill" angle={-45} textAnchor="end" height={100} />
            <YAxis yAxisId="left" orientation="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="demand" fill={COLORS.primary} name="Demand Score" />
            <Bar yAxisId="right" dataKey="avgSalary" fill={COLORS.success} name="Avg Salary" />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-900">
            <strong>Key Finding:</strong> Cybersecurity and Data Analysis skills command highest salaries (NPR 95K-110K) 
            with 92-94% demand scores, indicating severe talent shortage in these areas.
          </p>
        </div>
      </div>
    </div>
  )
}

export default DiagnosticAnalysis
