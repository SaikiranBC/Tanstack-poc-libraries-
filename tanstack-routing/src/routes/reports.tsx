import { Outlet, createFileRoute, redirect, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/reports')({
  beforeLoad: ({ location }) => {
    if (location.pathname === '/reports' || location.pathname === '/reports/') {
      throw redirect({ to: '/reports/monthly' })
    }
  },
  component: ReportsLayout,
})

function ReportsLayout() {
  const containerStyle = {
    display: 'flex',
    gap: '20px',
  }

  const menuStyle = {
    width: '200px',
    borderRight: '1px solid #ccc',
    paddingRight: '15px',
  }

  const linkStyle = {
    display: 'block',
    marginBottom: '10px',
    color: '#0066cc',
    textDecoration: 'none',
  }

  const activeStyle = {
    fontWeight: 'bold',
    color: '#ff6600',
  }

  return (
    <div>
      <h2>Reports Centre</h2>
      <div style={containerStyle}>
        <div style={menuStyle}>
          <Link to="/reports/monthly" style={linkStyle} activeProps={{ style: activeStyle }}>Monthly Reports</Link>
          <Link to="/reports/yearly" style={linkStyle} activeProps={{ style: activeStyle }}>Yearly Reports</Link>
        </div>
        <div style={{ flex: 1, padding: '10px' }}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
