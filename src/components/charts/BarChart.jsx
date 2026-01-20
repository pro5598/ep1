import {
  BarChart as RBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

const BarChart = ({
  data,
  xKey,
  bars = [{ key: 'value', color: '#0ea5e9', name: 'Value' }],
  height = 320,
  layout = 'horizontal',
  tooltipFormatter,
}) => {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RBarChart data={data} layout={layout}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={layout === 'vertical' ? undefined : xKey} type={layout === 'vertical' ? 'number' : 'category'} />
          <YAxis dataKey={layout === 'vertical' ? xKey : undefined} type={layout === 'vertical' ? 'category' : 'number'} />
          <Tooltip formatter={tooltipFormatter} />
          <Legend />
          {bars.map((b) => (
            <Bar key={b.key} dataKey={b.key} fill={b.color} name={b.name || b.key} />
          ))}
        </RBarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default BarChart
