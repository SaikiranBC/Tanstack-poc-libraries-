import { createFileRoute, Link } from '@tanstack/react-router'

// TypeScript friendliness: explicit search parameter types
type UsersSearch = {
  filter?: string
  sortBy?: 'name' | 'id'
}

export const Route = createFileRoute('/users/')({
  // Search params: validate search query structure safely
  validateSearch: (search: Record<string, unknown>): UsersSearch => {
    return {
      filter: (search.filter as string) || undefined,
      sortBy: (search.sortBy as 'name' | 'id') || undefined,
    }
  },
  component: Users,
})

function Users() {
  // Read parsed search parameters
  const { filter, sortBy } = Route.useSearch()

  return (
    <div>
      <h3>All Users List</h3>
      <p>This page showcases <strong>Type-Safe Search Parameters</strong> inside TanStack Router.</p>
      
      {/* Visual display of current search parameter values */}
      <div style={{ margin: '15px 0', background: '#f9f9f9', padding: '12px', border: '1px solid #ddd', borderRadius: '4px' }}>
        <strong>Current State from Search Query Params:</strong>
        <div>Filter Query: <code>{filter || 'None (no query parameter)'}</code></div>
        <div>Sort Parameter: <code>{sortBy || 'Default (none)'}</code></div>
      </div>

      {/* Navigation links changing search query params */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
        <Link to="/users" search={{ filter: 'active' }} style={{ color: '#0066cc' }}>
          Filter Active
        </Link>
        <Link to="/users" search={{ sortBy: 'name' }} style={{ color: '#0066cc' }}>
          Sort by Name
        </Link>
        <Link to="/users" search={{}} style={{ color: '#0066cc' }}>
          Clear Filters
        </Link>
      </div>

      <h4>Demo User Selection (Dynamic Routing):</h4>
      <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
        <li style={{ marginBottom: '8px' }}>
          <Link to="/users/$userId" params={{ userId: '101' }} style={{ color: '#0066cc' }}>
            User 101 Details (Dynamic Parameter: 101)
          </Link>
        </li>
        <li style={{ marginBottom: '8px' }}>
          <Link to="/users/$userId" params={{ userId: '102' }} style={{ color: '#0066cc' }}>
            User 102 Details (Dynamic Parameter: 102)
          </Link>
        </li>
      </ul>
    </div>
  )
}