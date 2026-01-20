import {
  LineChart as RLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

const LineChart = ({
  data,
  xKey,
  lines = [{ key: 'value', color: '#0ea5e9', name: 'Value' }],
  height = 320,
  tooltipFormatter,
}) => {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RLineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip formatter={tooltipFormatter} />
          <Legend />
          {lines.map((l) => (
            <Line key={l.key} type="monotone" dataKey={l.key} stroke={l.color} strokeWidth={2} dot={false} name={l.name || l.key} />
          ))}
        </RLineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LineChart
