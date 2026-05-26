import Sidebar from './Sidebar'
import Header from './Header'

type Props = {
  children: React.ReactNode
}

export default function Layout({ children }: Props) { 
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Header />

        <div style={{ padding: '20px' }}>
          {children}
        </div>
      </div>
    </div>
  )
}