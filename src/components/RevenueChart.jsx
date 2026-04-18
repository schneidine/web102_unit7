import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

function RevenueChart({ data }) {
  // Combine all monthly data
  const aggregatedData = {}
  
  data.forEach(shop => {
    shop.monthlyVisitors.forEach(month => {
      if (!aggregatedData[month.month]) {
        aggregatedData[month.month] = { month: month.month, totalRevenue: 0 }
      }
      aggregatedData[month.month].totalRevenue += month.revenue
    })
  })

  const chartData = Object.values(aggregatedData)

  return (
    <div className="chart-container">
      <h3>Total Industry Revenue Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
          <Legend />
          <Line
            type="monotone"
            dataKey="totalRevenue"
            stroke="#6f4e37"
            strokeWidth={2}
            dot={{ fill: '#6f4e37', r: 5 }}
            activeDot={{ r: 7 }}
            name="Total Revenue"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default RevenueChart
