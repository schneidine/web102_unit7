import { Link } from 'react-router-dom'
import Sidebar from './Sidebar'
import RatingChart from './RatingChart'
import RevenueChart from './RevenueChart'
import { coffeeShops } from '../data/coffeeShops'
import './Dashboard.css'

function Dashboard() {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <header className="dashboard-header">
          <h1>☕ Coffee Shops Dashboard</h1>
          <p>Explore data from our coffee shop network</p>
        </header>

        <section className="charts-section">
          <RatingChart data={coffeeShops} />
          <RevenueChart data={coffeeShops} />
        </section>

        <section className="list-section">
          <h2>Coffee Shops</h2>
          <p className="section-description">
            Click on any shop to view detailed information
          </p>
          <div className="shop-grid">
            {coffeeShops.map(shop => (
              <Link key={shop.id} to={`/shop/${shop.id}`} className="shop-card">
                <div className="shop-card-header">
                  <h3>{shop.name}</h3>
                  <span className="rating-badge">⭐ {shop.rating}</span>
                </div>
                <p className="location">📍 {shop.location}</p>
                <p className="description">{shop.description}</p>
                <p className="owner">Owner: {shop.owner}</p>
                <p className="revenue">
                  Revenue: ${shop.yearlyRevenue.toLocaleString()}
                </p>
                <div className="card-footer">
                  <span className="view-details">View Details →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Dashboard
