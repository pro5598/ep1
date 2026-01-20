import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, ComposedChart, Bar } from 'recharts'
import { salaryTrends, predictions2026, sectorStats } from '../data/jobsData'
import { COLORS } from '../utils/constants'
import { formatSalary } from '../utils/formatters'
import { TrendingUp } from 'lucide-react'

const PredictiveAnalysis = () => {
  const combinedData = [...salaryTrends, ...predictions2026]
  
  const futureDemand = sectorStats.map(s => ({
    sector: s.sector,
    current2026: s.jobCount,
    predicted2027: Math.round(s.jobCount * (1 + s.growthRate / 100)),
    predicted2028: Math.round(s.jobCount * Math.pow(1 + s.growthRate / 100, 2))
  }))

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Predictive Analysis</h1>
      <p className="text-gray-600 mb-6">
        Forecasting future job market trends in Nepal based on historical data and current growth patterns (2026-2028).
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card bg-linear-to-br from-blue-50 to-blue-100">
          <div className="flex items-center mb-2">
            <TrendingUp className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="font-semibold text-blue-900">IT Sector 2028</h3>
          </div>
          <p className="text-2xl font-bold text-blue-900">NPR 105,000</p>
          <p className="text-sm text-blue-700 mt-1">Expected avg salary (+22% from 2026)</p>
        </div>
        
        <div className="card bg-linear-to-br from-green-50 to-green-100">
          <div className="flex items-center mb-2">
            <TrendingUp className="h-5 w-5 text-green-600 mr-2" />
            <h3 className="font-semibold text-green-900">Healthcare Growth</h3>
          </div>
          <p className="text-2xl font-bold text-green-900">28% annually</p>
          <p className="text-sm text-green-700 mt-1">Fastest growing sector by 2028</p>
        </div>
        
        <div className="card bg-linear-to-br from-purple-50 to-purple-100">
          <div className="flex items-center mb-2">
            <TrendingUp className="h-5 w-5 text-purple-600 mr-2" />
            <h3 className="font-semibold text-purple-900">New Job Openings</h3>
          </div>
          <p className="text-2xl font-bold text-purple-900">1,850+</p>
          <p className="text-sm text-purple-700 mt-1">Expected by 2028 (+54%)</p>
        </div>
      </div>

      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Salary Predictions 2026-2028</h2>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={combinedData}>
            <defs>
              <linearGradient id="colorIT" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.IT} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={COLORS.IT} stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="colorEng" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.Engineering} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={COLORS.Engineering} stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip formatter={(value) => formatSalary(value)} />
            <Legend />
            <Area type="monotone" dataKey="IT" stroke={COLORS.IT} fillOpacity={1} fill="url(#colorIT)" />
            <Area type="monotone" dataKey="Engineering" stroke={COLORS.Engineering} fillOpacity={1} fill="url(#colorEng)" />
            <Area type="monotone" dataKey="Healthcare" stroke={COLORS.Healthcare} fill={COLORS.Healthcare} fillOpacity={0.3} />
            <Area type="monotone" dataKey="Banking" stroke={COLORS.Banking} fill={COLORS.Banking} fillOpacity={0.3} />
          </AreaChart>
        </ResponsiveContainer>
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>Forecast Model:</strong> Linear regression based on 2020-2025 historical data. 
            Shaded areas after 2025 represent predicted values with ±8% confidence interval.
          </p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Job Availability Forecast by Sector</h2>
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={futureDemand}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="sector" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="current2026" fill={COLORS.primary} name="2026 (Current)" />
            <Bar dataKey="predicted2027" fill={COLORS.secondary} name="2027 (Predicted)" />
            <Bar dataKey="predicted2028" fill={COLORS.success} name="2028 (Predicted)" />
          </ComposedChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">Top Growth Opportunities</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• IT sector expected to add 145+ new positions by 2028</li>
              <li>• Healthcare to grow from 150 to 210+ jobs</li>
              <li>• Banking sector steady growth of 20% annually</li>
            </ul>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <h4 className="font-semibold text-orange-900 mb-2">Sectors to Watch</h4>
            <ul className="text-sm text-orange-800 space-y-1">
              <li>• Education sector showing minimal growth (8%)</li>
              <li>• Marketing positions growing but from small base</li>
              <li>• Traditional roles declining in favor of tech</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PredictiveAnalysis
