import { Outlet, createFileRoute, redirect, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/settings')({
  beforeLoad: ({ location }) => {
    if (location.pathname === '/settings' || location.pathname === '/settings/') {
      throw redirect({ to: '/settings/profile' })
    }
  },
  component: SettingsLayout,
})

function SettingsLayout() {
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
      <h2>Settings</h2>
      <div style={containerStyle}>
        <div style={menuStyle}>
          <Link to="/settings/profile" style={linkStyle} activeProps={{ style: activeStyle }}>Profile</Link>
          <Link to="/settings/security" style={linkStyle} activeProps={{ style: activeStyle }}>Security</Link>
          <Link to="/settings/notifications" style={linkStyle} activeProps={{ style: activeStyle }}>Notifications</Link>
          <Link to="/settings/account" style={linkStyle} activeProps={{ style: activeStyle }}>Account</Link>
          <Link to="/settings/billing" style={linkStyle} activeProps={{ style: activeStyle }}>Billing</Link>
          <Link to="/settings/team" style={linkStyle} activeProps={{ style: activeStyle }}>Team</Link>
          <Link to="/settings/integrations" style={linkStyle} activeProps={{ style: activeStyle }}>Integrations</Link>
          <Link to="/settings/preferences" style={linkStyle} activeProps={{ style: activeStyle }}>Preferences</Link>
          <Link to="/settings/privacy" style={linkStyle} activeProps={{ style: activeStyle }}>Privacy</Link>
          <Link to="/settings/advanced" style={linkStyle} activeProps={{ style: activeStyle }}>Advanced</Link>
        </div>
        <div style={{ flex: 1, padding: '10px' }}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
