import { Link } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>☕ Coffee Shops</h2>
      </div>
      <nav className="sidebar-nav">
        <Link to="/" className="nav-link">
          Dashboard
        </Link>
      </nav>
      <div className="sidebar-footer">
        <p>Data Dashboard Part 2</p>
      </div>
    </aside>
  )
}

export default Sidebar
