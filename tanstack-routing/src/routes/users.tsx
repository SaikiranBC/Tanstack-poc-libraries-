import { Outlet, createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/users')({
  component: UsersLayout,
})

function UsersLayout() {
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
      <h2>Users Management</h2>
      <div style={containerStyle}>
        <div style={menuStyle}>
          <Link to="/users" style={linkStyle} activeProps={{ style: activeStyle }} activeOptions={{ exact: true }}>All Users</Link>
          <Link to="/users/$userId" params={{ userId: '101' }} style={linkStyle} activeProps={{ style: activeStyle }}>User Details (ID: 101)</Link>
        </div>
        <div style={{ flex: 1, padding: '10px' }}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
