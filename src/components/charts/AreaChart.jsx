import {
  AreaChart as RAreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

const AreaChart = ({
  data,
  xKey,
  areas = [{ key: 'value', color: '#0ea5e9', name: 'Value' }],
  height = 320,
  tooltipFormatter,
}) => {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RAreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip formatter={tooltipFormatter} />
          <Legend />
          {areas.map((a) => (
            <Area key={a.key} type="monotone" dataKey={a.key} stroke={a.color} fill={a.color} fillOpacity={0.2} name={a.name || a.key} />
          ))}
        </RAreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default AreaChart
