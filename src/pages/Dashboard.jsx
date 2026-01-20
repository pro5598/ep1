import { Briefcase, TrendingUp, DollarSign, Users } from 'lucide-react'
import StatCard from '../components/cards/StatCard'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { sectorStats, regionalData } from '../data/jobsData'
import { COLORS } from '../utils/constants'
import { formatSalary } from '../utils/formatters'

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Nepal Jobs Market Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Jobs Available" 
          value="1,200+" 
          icon={Briefcase} 
          trend={15}
          color="blue"
        />
        <StatCard 
          title="Average Salary" 
          value="NPR 72,000" 
          icon={DollarSign} 
          trend={12}
          color="green"
        />
        <StatCard 
          title="Highest Growth Sector" 
          value="IT (26.5%)" 
          icon={TrendingUp} 
          trend={8}
          color="purple"
        />
        <StatCard 
          title="Active Employers" 
          value="850+" 
          icon={Users} 
          trend={10}
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Jobs by Sector</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sectorStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="sector" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="jobCount" fill={COLORS.primary} name="Job Count" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Jobs by Region</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={regionalData}
                dataKey="jobCount"
                nameKey="region"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {regionalData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={Object.values(COLORS)[index + 3]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Average Salary by Sector</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={sectorStats} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="sector" type="category" />
            <Tooltip formatter={(value) => formatSalary(value)} />
            <Legend />
            <Bar dataKey="avgSalary" fill={COLORS.success} name="Avg Salary (NPR)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Dashboard
