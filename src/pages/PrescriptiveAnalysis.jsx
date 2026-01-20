import { Lightbulb, GraduationCap, TrendingUp, Target, BookOpen } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { skillDemand, sectorStats } from '../data/jobsData'
import { COLORS } from '../utils/constants'

const PrescriptiveAnalysis = () => {
  const recommendations = [
    {
      category: 'For Students',
      icon: GraduationCap,
      color: 'blue',
      items: [
        'Focus on IT skills: Python, Java, React, and Data Science for highest ROI',
        'Consider Bachelor in Computer Science or IT - opens doors to 80K-120K salary range',
        'Cybersecurity certification can boost entry salary by 35-40%',
        'Healthcare (Nursing) offers job security with 28% annual growth despite lower initial pay'
      ]
    },
    {
      category: 'Career Switching',
      icon: TrendingUp,
      color: 'green',
      items: [
        'Mid-career professionals: Upskill in Data Analysis or Cloud Computing',
        'Engineering graduates: Add IT certifications to increase salary by 20-30%',
        'Banking professionals: Learn cybersecurity for IT Officer roles (NPR 85K avg)',
        'Teachers: Digital marketing skills can open higher-paying opportunities'
      ]
    },
    {
      category: 'High-Value Skills 2026',
      icon: Target,
      color: 'purple',
      items: [
        'Cybersecurity (94% demand, NPR 110K avg salary)',
        'Data Analysis & Python (92% demand, NPR 95K avg)',
        'React/Web Development (90% demand, NPR 82K avg)',
        'Cloud Computing & DevOps (emerging, high growth potential)'
      ]
    },
    {
      category: 'Education Path',
      icon: BookOpen,
      color: 'orange',
      items: [
        'Bachelor degree minimum for most IT/Engineering roles (NPR 65K+ entry)',
        'Master degree adds 40-50% salary premium in IT and Finance',
        '3-6 month bootcamps effective for web development career entry',
        'Certifications (AWS, Google, Cisco) valued as much as degrees in IT sector'
      ]
    }
  ]

  const careerPaths = [
    { path: 'IT (Software Dev)', yearsToMid: 2, entrySalary: 80000, midSalary: 120000, roi: 'Very High' },
    { path: 'IT (Cybersecurity)', yearsToMid: 3, entrySalary: 85000, midSalary: 130000, roi: 'Very High' },
    { path: 'Engineering (Civil)', yearsToMid: 3, entrySalary: 60000, midSalary: 85000, roi: 'Medium' },
    { path: 'Healthcare (Nursing)', yearsToMid: 4, entrySalary: 45000, midSalary: 70000, roi: 'Medium' },
    { path: 'Banking (IT Officer)', yearsToMid: 3, entrySalary: 70000, midSalary: 100000, roi: 'High' },
    { path: 'Marketing (Digital)', yearsToMid: 2, entrySalary: 50000, midSalary: 75000, roi: 'Medium' },
  ]

  const colorMap = {
    blue: 'bg-blue-50 border-blue-200',
    green: 'bg-green-50 border-green-200',
    purple: 'bg-purple-50 border-purple-200',
    orange: 'bg-orange-50 border-orange-200'
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Prescriptive Analysis</h1>
      <p className="text-gray-600 mb-6">
        Actionable recommendations for students and professionals to make informed career decisions in Nepal's job market.
      </p>

      <div className="card bg-linear-to-r from-primary-50 to-primary-100 border-l-4 border-primary-600 mb-6">
        <div className="flex items-start">
          <Lightbulb className="h-6 w-6 text-primary-700 mr-3 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-primary-900 mb-2">Key Recommendation for 2026</h3>
            <p className="text-primary-800">
              Students should prioritize IT-related fields (Software Development, Data Science, Cybersecurity) 
              which offer 26.5% annual growth, highest average salaries (NPR 85K+), and strong future demand. 
              A Bachelor's degree combined with practical skills training provides the best ROI.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {recommendations.map((rec, idx) => {
          const Icon = rec.icon
          return (
            <div key={idx} className={`card border-l-4 ${colorMap[rec.color]}`}>
              <div className="flex items-center mb-3">
                <Icon className="h-5 w-5 mr-2" />
                <h3 className="text-lg font-semibold">{rec.category}</h3>
              </div>
              <ul className="space-y-2">
                {rec.items.map((item, i) => (
                  <li key={i} className="text-sm flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Career Path Comparison</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={careerPaths}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="path" angle={-45} textAnchor="end" height={120} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="entrySalary" fill={COLORS.primary} name="Entry Salary (NPR)" />
            <Bar dataKey="midSalary" fill={COLORS.success} name="Mid-Level Salary (NPR)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Priority Skills Investment</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={skillDemand.slice(0, 6)} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="skill" type="category" width={120} />
            <Tooltip />
            <Legend />
            <Bar dataKey="demand" fill={COLORS.secondary} name="Demand Score (%)" />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 bg-green-50 rounded border border-green-200">
            <p className="text-xs font-semibold text-green-900 mb-1">HIGHEST PRIORITY</p>
            <p className="text-sm text-green-800">Python, Cybersecurity, Data Analysis</p>
          </div>
          <div className="p-3 bg-yellow-50 rounded border border-yellow-200">
            <p className="text-xs font-semibold text-yellow-900 mb-1">MEDIUM PRIORITY</p>
            <p className="text-sm text-yellow-800">Java, React, AutoCAD</p>
          </div>
          <div className="p-3 bg-blue-50 rounded border border-blue-200">
            <p className="text-xs font-semibold text-blue-900 mb-1">EMERGING</p>
            <p className="text-sm text-blue-800">AI/ML, Cloud (AWS/Azure), Blockchain</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrescriptiveAnalysis
