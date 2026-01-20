import {
  RadarChart as RRadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

const RadarChart = ({
  data,
  angleKey,
  radarKey,
  color = '#0ea5e9',
  height = 360,
  name = 'Value',
}) => {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RRadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey={angleKey} />
          <PolarRadiusAxis />
          <Radar name={name} dataKey={radarKey} stroke={color} fill={color} fillOpacity={0.4} />
          <Tooltip />
          <Legend />
        </RRadarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default RadarChart
