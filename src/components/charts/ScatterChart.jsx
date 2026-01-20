import {
  ScatterChart as RScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

const ScatterChart = ({
  data,
  xKey,
  yKey,
  color = '#0ea5e9',
  height = 320,
  name = 'Points',
}) => {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RScatterChart>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xKey} name={xKey} />
          <YAxis dataKey={yKey} name={yKey} />
          <Tooltip cursor={{ strokeDasharray: '3 3' }} />
          <Legend />
          <Scatter name={name} data={data} fill={color} />
        </RScatterChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ScatterChart
