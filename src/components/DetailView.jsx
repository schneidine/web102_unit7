import { useParams, Link } from 'react-router-dom'
import Sidebar from './Sidebar'
import { coffeeShops } from '../data/coffeeShops'
import './DetailView.css'

function DetailView() {
  const { id } = useParams()
  const shop = coffeeShops.find(s => s.id === parseInt(id))

  if (!shop) {
    return (
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <div className="not-found">
            <h2>Shop not found</h2>
            <Link to="/">Back to Dashboard</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <div className="detail-header">
          <Link to="/" className="back-button">
            ← Back to Dashboard
          </Link>
          <h1>{shop.name}</h1>
        </div>

        <div className="detail-container">
          <div className="detail-card">
            <section className="detail-section">
              <h2>Overview</h2>
              <div className="detail-grid">
                <div className="detail-item">
                  <label>Location</label>
                  <p>📍 {shop.location}</p>
                </div>
                <div className="detail-item">
                  <label>Owner</label>
                  <p>{shop.owner}</p>
                </div>
                <div className="detail-item">
                  <label>Rating</label>
                  <p className="rating">⭐ {shop.rating} / 5.0</p>
                </div>
                <div className="detail-item">
                  <label>Yearly Revenue</label>
                  <p className="revenue">
                    ${shop.yearlyRevenue.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="description-box">
                <label>About</label>
                <p>{shop.description}</p>
              </div>
            </section>

            <section className="detail-section">
              <h2>Monthly Revenue (6 Months)</h2>
              <div className="revenue-table">
                <table>
                  <thead>
                    <tr>
                      <th>Month</th>
                      <th>Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shop.monthlyVisitors.map((month, idx) => (
                      <tr key={idx}>
                        <td>{month.month}</td>
                        <td>${month.revenue.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="detail-section">
              <h2>Visit History</h2>
              <div className="visit-history">
                {shop.visitHistory.map((visit, idx) => (
                  <div key={idx} className="visit-item">
                    <div className="visit-date">{visit.date}</div>
                    <div className="visit-notes">{visit.notes}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailView
