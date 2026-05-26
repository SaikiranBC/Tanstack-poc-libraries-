//Parent component for all pages
import { Outlet, createRootRoute } from '@tanstack/react-router'
import Layout from '../components/Layout'

export const Route = createRootRoute({ // creates root route (parents)
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
})