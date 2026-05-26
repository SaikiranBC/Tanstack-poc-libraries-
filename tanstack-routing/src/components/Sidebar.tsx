import { Link } from '@tanstack/react-router'

// avoids full page refresh


export default function Sidebar() {
  const navStyle = {
    display: 'block',
    marginBottom: '12px',
    color: '#0066cc',
    textDecoration: 'none',
    fontSize: '15px',
    padding: '8px 12px',
    borderRadius: '4px',
    transition: 'background-color 0.2s',
  }

  const activeStyle = {
    fontWeight: 'bold',
    color: '#ffffff',
    backgroundColor: '#ff6600',
  }

  return (
    <div
      style={{
        width: '220px',
        padding: '20px',
        background: '#f2f2f2',
        height: '100vh',
        borderRight: '1px solid #ccc',
      }}
    >
      <h2 style={{ marginBottom: '20px', fontSize: '18px', color: '#333' }}>Admin Panel</h2>

      <Link to="/dashboard" style={navStyle} activeProps={{ style: activeStyle }}>
        Dashboard
      </Link>

      <Link to="/analytics" style={navStyle} activeProps={{ style: activeStyle }}>
        Analytics
      </Link>

      <Link to="/users" style={navStyle} activeProps={{ style: activeStyle }}>
        Users
      </Link>

      <Link to="/teams" style={navStyle} activeProps={{ style: activeStyle }}>
        Teams
      </Link>

      <Link to="/projects" style={navStyle} activeProps={{ style: activeStyle }}>
        Projects
      </Link>

      <Link to="/reports" style={navStyle} activeProps={{ style: activeStyle }}>
        Reports
      </Link>

      <Link to="/settings" style={navStyle} activeProps={{ style: activeStyle }}>
        Settings
      </Link>


    </div>
  )
}