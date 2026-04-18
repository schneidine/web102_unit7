import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

function RatingChart({ data }) {
  const chartData = data.map(shop => ({
    name: shop.name,
    rating: shop.rating,
  }))

  return (
    <div className="chart-container">
      <h3>Average Rating by Shop</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
          <YAxis domain={[0, 5]} />
          <Tooltip formatter={(value) => value.toFixed(1)} />
          <Legend />
          <Bar
            dataKey="rating"
            fill="#8b6f47"
            name="Rating (out of 5)"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default RatingChart
